// Simulaciones a medida para los conceptos que no se entienden bien con una calculadora normal.
import { useState } from 'react';
import { SERIES } from '../../data/catalogo.js';
import { fmt, n0 } from '../../lib/util.js';
import { Cifra } from '../../ui/base.jsx';
import { Lineas, Leyenda } from '../../ui/graficos.jsx';
import { Deslizador } from '../../ui/formulario.jsx';
import { Icono } from '../../ui/Icono.jsx';

const useV = (ini) => { const [v, set] = useState(ini); return [v, (k) => (x) => set((a) => ({ ...a, [k]: x }))]; };
const D = (p) => <Deslizador {...p} />;
const Sal = ({ l, children, gr }) => <div className={gr ? 'gr' : ''}><span>{l}</span><b>{children}</b></div>;

function OfertaDemanda() {
  const [v, s] = useV({ d: 50, o: 50 });
  // Demanda: P = 34 + d·0,32 − 0,34·Q. Oferta: P = 26 − o·0,32 + 0,34·Q
  const a = 34 + v.d * 0.32; const b = 26 - v.o * 0.32; const k = 0.34; const eq = (x, y) => { const q = (x - y) / (2 * k); return [q, y + k * q]; };
  const [Q, P] = eq(a, b); const [q0, p0] = eq(50, 10); const X = (q) => 34 + q * 2.45; const Y = (p) => 196 - p * 2.75; const L = (f) => `M${X(0)} ${Y(f(0))}L${X(110)} ${Y(f(110))}`;
  return <>
    <h4>Mueve a compradores y vendedores</h4><Leyenda items={[['Demanda', SERIES[0]], ['Oferta', SERIES[1]]]} />
    <svg viewBox="0 0 310 214" className="sim-svg" role="img" aria-label={`Precio de equilibrio ${fmt(Math.round(P), '€')}, se venden ${Math.round(Q)} unidades`}>
      <clipPath id="od"><rect x="34" y="8" width="272" height="188" /></clipPath><path d="M34 8V196H306" className="sim-e" />
      <g clipPath="url(#od)"><path d={L((q) => 50 - k * q)} className="sim-f" /><path d={L((q) => 10 + k * q)} className="sim-f" /><path d={L((q) => a - k * q)} stroke={SERIES[0]} className="sim-l" /><path d={L((q) => b + k * q)} stroke={SERIES[1]} className="sim-l" /></g>
      <path d={`M34 ${Y(P)}H${X(Q)}V196`} className="sim-g" /><circle cx={X(q0)} cy={Y(p0)} r="4" className="sim-0" /><circle cx={X(Q)} cy={Y(P)} r="7" fill="#fff" stroke="var(--s2)" strokeWidth="3" />
      <text x="28" y={Y(P) + 4} textAnchor="end" className="sim-v">{Math.round(P)} €</text><text x={X(Q)} y="210" textAnchor="middle" className="sim-v">{Math.round(Q)} uds.</text>
    </svg>
    <D l="Ganas de comprar" v={v.d} min={10} max={90} paso={1} u="n" on={s('d')} /><D l="Vendedores en el mercado" v={v.o} min={10} max={90} paso={1} u="n" on={s('o')} />
    <div className="calc-s"><Sal l="Precio de equilibrio"><Cifra v={Math.round(P)} u="€" /></Sal><Sal l="Unidades vendidas"><Cifra v={Math.round(Q)} /></Sal></div>
    <p>{Math.abs(P - p0) < 1 ? 'Estás en el punto de partida.' : P > p0 ? 'Hay más ganas de comprar que producto: el precio sube.' : 'Sobra oferta para la demanda que hay: el precio baja.'}</p>
  </>;
}

function Equilibrio() {
  const [v, s] = useV({ p: 25, c: 10, f: 900 }); const m = v.p - v.c; const be = m > 0 ? Math.ceil(v.f / m) : null; const max = Math.min(2000, Math.max(40, Math.ceil((be || 100) * 1.8))); const x = Array.from({ length: 9 }, (_, i) => Math.round((max * i) / 8));
  return <><h4>¿Cuántas ventas para no perder?</h4><Lineas titulo="Ingresos y costes según unidades vendidas" x={x.map(n0)} series={[{ nombre: 'Ingresos', puntos: x.map((u) => u * v.p) }, { nombre: 'Costes totales', puntos: x.map((u) => v.f + u * v.c) }]} u="€" alto={176} /><D l="Precio" v={v.p} min={5} max={100} paso={1} u="€" on={s('p')} /><D l="Coste de cada unidad" v={v.c} min={1} max={60} paso={1} u="€" on={s('c')} /><D l="Costes fijos al mes" v={v.f} min={100} max={5000} paso={100} u="€" on={s('f')} /><div className="calc-s"><Sal gr l="Punto de equilibrio">{be ? `${n0(be)} unidades` : 'No existe'}</Sal><Sal l="Te deja cada venta">{fmt(m, '€')}</Sal></div><p>{be ? `Hasta la venta ${n0(be)} trabajas para pagar los costes fijos. Desde ahí, cada una suma ${fmt(m, '€')}.` : 'Cada venta cuesta tanto o más de lo que cobras: vender más solo aumenta la pérdida.'}</p></>;
}

function Cac() {
  const [v, s] = useV({ g: 400, c: 10, m: 30 }); const cac = v.g / v.c; const t = Math.max(cac, v.m);
  return <><h4>Reparte lo gastado entre quienes llegan</h4><div className="gente" aria-hidden="true">{Array.from({ length: Math.min(40, v.c) }, (_, i) => <i key={i} style={{ animationDelay: `${i * 18}ms` }}><Icono n="persona" t={17} /></i>)}</div><div className="duelo"><span>Cuesta<i><s style={{ width: `${(cac / t) * 100}%`, background: SERIES[1] }} /></i><b>{fmt(cac, '€')}</b></span><span>Deja<i><s style={{ width: `${(v.m / t) * 100}%`, background: SERIES[0] }} /></i><b>{fmt(v.m, '€')}</b></span></div><D l="Gastado en captar" v={v.g} min={20} max={3000} paso={20} u="€" on={s('g')} /><D l="Clientes nuevos" v={v.c} min={1} max={40} paso={1} u="n" on={(x) => s('c')(Math.max(1, Math.round(x)))} /><D l="Margen de su primera compra" v={v.m} min={5} max={150} paso={5} u="€" on={s('m')} /><p>{cac <= v.m ? `Recuperas el gasto en la primera compra y sobran ${fmt(v.m - cac, '€')} por cliente.` : `Pierdes ${fmt(cac - v.m, '€')} por cliente en la primera compra. Solo compensa si vuelve a comprar.`}</p></>;
}

function Retencion() {
  const [v, s] = useV({ n: 40, b: 12 }); const x = Array.from({ length: 13 }, (_, i) => i * 2); const fila = (b) => { let c = 0; const l = [0]; for (let i = 0; i < 24; i++) { c = c * (1 - b / 100) + v.n; l.push(c); } return x.map((i) => Math.round(l[i])); };
  return <><h4>El techo que no se ve</h4><Lineas titulo="Clientes activos en 24 meses" x={x.map(String)} series={[{ nombre: 'Con tu pérdida actual', puntos: fila(v.b) }, { nombre: 'Con la mitad', puntos: fila(v.b / 2) }]} alto={176} /><D l="Clientes nuevos al mes" v={v.n} min={5} max={200} paso={5} u="n" on={s('n')} /><D l="Se van cada mes" v={v.b} min={2} max={40} paso={1} u="%" on={(q) => s('b')(Math.max(1, q))} /><div className="calc-s"><Sal gr l="Tu techo de clientes">{n0(v.n / (v.b / 100))}</Sal><Sal l="Con la mitad de bajas">{n0(v.n / (v.b / 200))}</Sal></div><p>Llega un mes en que se van tantos como entran y dejas de crecer, aunque captes igual. Perder la mitad dobla ese techo.</p></>;
}

function Constancia() {
  const [v, s] = useV({ m: 30, h: 6, c: 4 }); const x = Array.from({ length: 13 }, (_, i) => i * 4); const dia = x.map((w) => Math.round((w * 7 * v.m) / 60)); const arr = x.map((w) => Math.floor(w / v.c) * v.h);
  return <><h4>Un poco cada día o un arreón de vez en cuando</h4><Lineas titulo="Horas acumuladas en un año" x={x.map(String)} series={[{ nombre: 'Cada día', puntos: dia }, { nombre: 'A arreones', puntos: arr }]} u="h" alto={176} /><D l="Minutos al día" v={v.m} min={5} max={120} paso={5} u="min" on={s('m')} /><D l="Horas en cada arreón" v={v.h} min={1} max={14} paso={1} u="h" on={s('h')} /><D l="Un arreón cada… semanas" v={v.c} min={1} max={8} paso={1} u="n" on={(q) => s('c')(Math.max(1, Math.round(q)))} /><div className="calc-s"><Sal l="Cada día, en un año">{fmt(dia.at(-1), 'h')}</Sal><Sal l="A arreones">{fmt(arr.at(-1), 'h')}</Sal></div><p>El eje va en semanas. Solo suma horas: no cuenta lo que se olvida entre un arreón y otro, ni los días que fallarás.</p></>;
}

function Escala() {
  const [v, s] = useV({ f: 2000, c: 6, u: 200 }); const x = [25, 50, 100, 200, 400, 800, 1600]; const cu = (u) => v.f / u + v.c;
  return <><h4>El coste de cada unidad al producir más</h4><Lineas titulo="Coste por unidad" x={x.map(n0)} series={[{ nombre: 'Coste por unidad', puntos: x.map(cu) }, { nombre: 'Solo lo variable', puntos: x.map(() => v.c) }]} u="€" alto={176} /><D l="Unidades al mes" v={v.u} min={10} max={1600} paso={10} u="n" on={s('u')} /><D l="Costes fijos al mes" v={v.f} min={200} max={10000} paso={100} u="€" on={s('f')} /><D l="Coste variable por unidad" v={v.c} min={1} max={40} paso={1} u="€" on={s('c')} /><div className="calc-s"><Sal gr l="Cada unidad te cuesta">{fmt(cu(v.u), '€')}</Sal><Sal l="Si haces el doble">{fmt(cu(v.u * 2), '€')}</Sal></div><p>Lo fijo se reparte entre más unidades, así que al principio baja rápido. Después casi no se nota: nunca bajará de {fmt(v.c, '€')}.</p></>;
}
export const SIM = { 'oferta-demanda': OfertaDemanda, equilibrio: Equilibrio, cac: Cac, retencion: Retencion, constancia: Constancia, escala: Escala };
