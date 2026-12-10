// Cálculos puros (con pruebas en tests/calculos.test.js).
import { METRICAS } from './catalogo.js';

const suma = (l, f) => l.reduce((t, x) => t + (f(x) || 0), 0);
const p2 = (n) => String(n).padStart(2, '0');
const sumaMeses = (s, n) => {
  const [y, m, d] = s.split('-').map(Number);
  const t = y * 12 + m - 1 + n; const yy = Math.floor(t / 12); const mm = t % 12;
  return `${yy}-${p2(mm + 1)}-${p2(Math.min(d, new Date(yy, mm + 1, 0).getDate()))}`;
};
export const dentro = (f, r) => (!r?.desde || f >= r.desde) && (!r?.hasta || f <= r.hasta);

// ---------- Dinero ----------
// Un movimiento puede repetirse cada mes o cada año: se despliega hasta hoy (o hasta su fin).
export function desplegar(movs, hoy) {
  const out = [];
  for (const m of movs) {
    const paso = { mensual: 1, anual: 12 }[m.repite];
    if (!paso) { out.push(m); continue; }
    const fin = m.fin && m.fin < hoy ? m.fin : hoy;
    for (let i = 0, f = m.fecha; f <= fin && i < 600; i++, f = sumaMeses(m.fecha, i * paso)) out.push({ ...m, fecha: f, pagado: f, n: i });
  }
  return out;
}
// El gasto anotado en campañas cuenta como coste de publicidad del negocio, sin escribirlo dos veces.
export const gastoDeCampanas = (registros) => registros.filter((r) => r.v?.gasto > 0)
  .map((r) => ({ id: `r-${r.id}`, clase: 'gasto', categoria: 'publicidad', importe: r.v.gasto, fecha: r.fecha, pagado: r.fecha, negocioId: r.negocioId, deCampana: true, canalId: r.canalId }));

export const apuntes = (movs, registros, hoy) => [...desplegar(movs, hoy), ...gastoDeCampanas(registros)];

// ingresos y costes: cuando se generan. caja: cuando el dinero entra o sale de verdad
// (incluye aportaciones y retiradas propias, que no son ni ingreso ni coste).
export function cuentas(lista, r) {
  const en = lista.filter((m) => dentro(m.fecha, r));
  const ingresos = suma(en.filter((m) => m.clase === 'ingreso'), (m) => m.importe);
  const costes = suma(en.filter((m) => m.clase === 'gasto'), (m) => m.importe);
  const signo = { ingreso: 1, aporte: 1, gasto: -1, retirada: -1 };
  const caja = suma(lista.filter((m) => m.pagado && dentro(m.pagado, r)), (m) => signo[m.clase] * m.importe);
  const porCobrar = suma(en.filter((m) => m.clase === 'ingreso' && !m.pagado), (m) => m.importe);
  const porPagar = suma(en.filter((m) => m.clase === 'gasto' && !m.pagado), (m) => m.importe);
  return { ingresos, costes, beneficio: ingresos - costes, margen: ingresos > 0 ? ((ingresos - costes) / ingresos) * 100 : null, caja, porCobrar, porPagar };
}
export const porMes = (lista, meses) => meses.map((m) => ({ mes: m, ...cuentas(lista, { desde: `${m}-01`, hasta: `${m}-31` }) }));
export function reparto(lista, clase, r) {
  const t = {};
  for (const m of lista) if (m.clase === clase && dentro(m.fecha, r)) t[m.categoria || 'otros'] = (t[m.categoria || 'otros'] || 0) + m.importe;
  return Object.entries(t).sort((a, b) => b[1] - a[1]);
}

// ---------- Marketing ----------
const div = (a, b, k = 1) => (a > 0 && b > 0 ? (a / b) * k : null);
export function totalesPub(registros) {
  const t = {};
  for (const r of registros) for (const [k, v] of Object.entries(r.v || {})) if (Number.isFinite(v)) t[k] = (t[k] || 0) + v;
  return t;
}
// Solo devuelve las razones para las que hay datos.
export function derivadas(t) {
  const trafico = t.clics || t.visitas;
  const d = {
    cpa: { nombre: 'Coste por cliente', u: '€', v: div(t.gasto, t.clientes), menosMejor: true },
    roas: { nombre: 'Retorno publicitario', u: 'x', v: div(t.ingresos, t.gasto), ayuda: 'Euros vendidos por cada euro gastado' },
    cpl: { nombre: 'Coste por lead', u: '€', v: div(t.gasto, t.leads), menosMejor: true },
    cpc: { nombre: 'Coste por clic', u: '€', v: div(t.gasto, t.clics), menosMejor: true },
    ctr: { nombre: 'Clics por impresión', u: '%', v: div(t.clics, t.impresiones, 100) },
    conv: { nombre: 'Visitas que compran', u: '%', v: div(t.clientes, trafico, 100) },
    leadCliente: { nombre: 'Leads que compran', u: '%', v: div(t.clientes, t.leads, 100) },
    apertura: { nombre: 'Correos abiertos', u: '%', v: div(t.aperturas, t.enviados, 100) },
  };
  return Object.fromEntries(Object.entries(d).filter(([, x]) => x.v !== null));
}

// ---------- Estadísticas del negocio ----------
export const metricasDe = (negocio) => {
  const propias = Object.fromEntries((negocio.propias || []).map((m) => [m.id, m]));
  return (negocio.metricas || []).map((id) => ({ id, ...(METRICAS[id] || propias[id]) })).filter((m) => m.nombre);
};
const deMetrica = (datos, id, r) => datos.filter((d) => d.metrica === id && dentro(d.fecha, r)).sort((a, b) => (a.fecha === b.fecha ? a.creado - b.creado : a.fecha < b.fecha ? -1 : 1));
export function valorMetrica(datos, m, r) {
  if (m.formula) {
    const [a, b, k] = m.formula;
    const A = valorMetrica(datos, { id: a, modo: 'suma' }, r); const B = valorMetrica(datos, { id: b, modo: 'suma' }, r);
    return A !== null && B > 0 ? (A / B) * k : null;
  }
  const l = deMetrica(datos, m.id, r);
  if (!l.length) return null;
  if (m.modo === 'ultimo') return l.at(-1).valor;
  const t = suma(l, (x) => x.valor);
  return m.modo === 'media' ? t / l.length : t;
}
export const serieMetrica = (datos, m, meses) => meses.map((mes) => valorMetrica(datos, m, { desde: `${mes}-01`, hasta: `${mes}-31` }));
export const variacion = (ahora, antes) => (ahora === null || antes === null || antes === 0 ? null : ((ahora - antes) / Math.abs(antes)) * 100);

// ---------- Tiempo ----------
export const minutos = (sesiones, r) => suma(sesiones.filter((s) => dentro(s.fecha, r)), (s) => s.minutos);
