import test from 'node:test';
import assert from 'node:assert/strict';
import { apuntes, cuentas, derivadas, desplegar, porMes, reparto, totalesPub, valorMetrica, variacion } from '../src/data/calculos.js';
import { METRICAS } from '../src/data/catalogo.js';
import { SIMULADORES, simular, valoresEscenario, porDefecto } from '../src/data/simuladores.js';
import { compile, evaluate } from '../src/lib/expr.js';

const HOY = '2026-12-10';

test('los movimientos que se repiten se despliegan hasta hoy y respetan su fin', () => {
  const m = { clase: 'gasto', importe: 10, fecha: '2026-08-31', repite: 'mensual' };
  assert.deepEqual(desplegar([m], HOY).map((x) => x.fecha), ['2026-08-31', '2026-09-30', '2026-10-31', '2026-11-30']);
  assert.equal(desplegar([{ ...m, fin: '2026-09-30' }], HOY).length, 2);
  assert.equal(desplegar([{ ...m, fecha: '2027-01-01' }], HOY).length, 0);
  assert.equal(desplegar([{ ...m, fecha: '2024-02-29', repite: 'anual' }], HOY).length, 3);
});

test('beneficio y caja son cosas distintas', () => {
  const l = [
    { clase: 'ingreso', importe: 1000, fecha: '2026-11-05', pagado: null },
    { clase: 'ingreso', importe: 200, fecha: '2026-10-20', pagado: '2026-11-02' },
    { clase: 'gasto', importe: 300, fecha: '2026-11-10', pagado: '2026-11-10' },
    { clase: 'aporte', importe: 500, fecha: '2026-11-01', pagado: '2026-11-01' },
  ];
  const nov = cuentas(l, { desde: '2026-11-01', hasta: '2026-11-30' });
  assert.equal(nov.ingresos, 1000); assert.equal(nov.beneficio, 700); assert.equal(nov.caja, 400); assert.equal(nov.porCobrar, 1000); assert.equal(nov.margen, 70);
  assert.equal(porMes(l, ['2026-10', '2026-11'])[0].beneficio, 200);
});

test('el gasto de las campañas entra en los costes una sola vez', () => {
  const regs = [{ id: 'a', fecha: '2026-11-03', negocioId: 'n', canalId: 'c', v: { gasto: 50, clics: 10 } }, { id: 'b', fecha: '2026-11-04', v: { clics: 3 } }];
  const l = apuntes([{ clase: 'gasto', categoria: 'herramientas', importe: 20, fecha: '2026-11-01', pagado: '2026-11-01' }], regs, HOY);
  assert.equal(cuentas(l).costes, 70);
  assert.deepEqual(reparto(l, 'gasto'), [['publicidad', 50], ['herramientas', 20]]);
});

test('las razones de publicidad solo aparecen si hay datos', () => {
  const t = totalesPub([{ v: { gasto: 100, clics: 200, clientes: 4 } }, { v: { gasto: 50, clientes: 1, ingresos: 300 } }]);
  const d = derivadas(t);
  assert.equal(d.cpa.v, 30); assert.equal(d.roas.v, 2); assert.equal(d.cpc.v, 0.75); assert.equal(d.conv.v, 2.5);
  assert.equal(d.ctr, undefined); assert.equal(derivadas({ gasto: 10 }).cpa, undefined);
});

test('cada métrica se agrega a su manera', () => {
  const D = (metrica, fecha, valor, creado = 0) => ({ metrica, fecha, valor, creado });
  const d = [D('visitas', '2026-11-01', 100), D('visitas', '2026-11-08', 300), D('pedidos', '2026-11-08', 8), D('suscriptores', '2026-11-01', 50), D('suscriptores', '2026-11-08', 45), D('retencion', '2026-11-01', 20), D('retencion', '2026-11-08', 40)];
  const val = (id) => valorMetrica(d, { id, ...METRICAS[id] });
  assert.equal(val('visitas'), 400); assert.equal(val('suscriptores'), 45); assert.equal(val('retencion'), 30); assert.equal(val('convTienda'), 2); assert.equal(val('valorMedio'), null);
  assert.equal(variacion(150, 100), 50); assert.equal(variacion(5, 0), null);
});

test('tienda online: cuentas a mano', () => {
  const r = simular('ecommerce', { visitas: 1000, conv: 2, precio: 50, coste: 20, envio: 5, dev: 10, pub: 100, com: 2, fijos: 50, inicial: 1000 });
  // 20 pedidos, 18 buenos: 900 − 360 − 110 − 100 − 20 − 50 = 260
  assert.ok(Math.abs(r.beneficioMes - 260) < 1e-6); assert.equal(r.recupera, 4);
  assert.ok(Math.abs(r.total - (260 * 12 - 1000)) < 1e-6); assert.equal(r.kpis[2][1], Math.ceil(150 / 20.5));
});

test('SaaS: CAC, LTV y cancelaciones', () => {
  const r = simular('saas', { nuevos: 100, crece: 0, conv: 10, baja: 10, precio: 20, com: 0, cpr: 1, infraU: 0, infra: 0, inicial: 0 });
  assert.ok(Math.abs(r.kpis[1][1] - 10) < 1e-9); assert.ok(Math.abs(r.kpis[2][1] - 200) < 1e-9);
  assert.ok(Math.abs(r.kpis[0][1] - 100 * (1 - 0.9 ** 12)) < 1e-6);
});

test('en todos los simuladores: conservador ≤ intermedio ≤ optimista y sin valores rotos en los extremos', () => {
  for (const id of Object.keys(SIMULADORES)) {
    const [c, m, o] = ['c', 'm', 'o'].map((e) => simular(id, {}, e, 25).total);
    assert.ok(c < m && m < o, id);
    assert.deepEqual(valoresEscenario(id, porDefecto(id), 'm', 25), porDefecto(id));
    for (const k of ['min', 'max']) {
      const v = Object.fromEntries(SIMULADORES[id].vars.map((x) => [x.id, x[k]]));
      for (const e of ['c', 'o']) assert.ok(Number.isFinite(simular(id, v, e, 50).total), `${id} ${k}`);
    }
  }
});

test('fórmulas: prioridad, funciones y seguridad', () => {
  assert.equal(evaluate('2+3*4^2/2', {}), 26); assert.equal(evaluate('-a^2+if(a>2,1,0)', { a: 3 }), -8); assert.equal(evaluate('10-4-3', {}), 3);
  assert.equal(evaluate('a/b', { a: 1, b: 0 }), null);
  for (const mala of ['alert(1)', 'a.b', 'constructor(1)', '2+', '(1', '1 2', '"x"']) assert.throws(() => compile(mala), mala);
});
