// Gráficos propios en SVG, pensados para 320-430 px. Se tocan o se recorren con el dedo.
import { useId, useState } from 'react';
import { SERIES } from '../data/catalogo.js';
import { cx, fmt, suma, useAncho } from '../lib/util.js';

const bonito = (max, n = 3) => {
  if (!(max > 0)) return 1;
  const b = max / n; const p = 10 ** Math.floor(Math.log10(b));
  return [1, 2, 2.5, 5, 10].map((k) => k * p).find((k) => k * n >= max) || 10 * p;
};
function escala(vals, n = 3) {
  const max = Math.max(0, ...vals); const min = Math.min(0, ...vals);
  const paso = bonito(Math.max(max, -min), min < 0 && max > 0 ? 2 : n);
  const top = Math.ceil(max / paso - 1e-9) * paso || (min < 0 ? 0 : paso); const bot = Math.floor(min / paso + 1e-9) * paso;
  const marcas = []; for (let v = bot; v <= top + paso / 1e6; v += paso) marcas.push(Math.abs(v) < paso / 1e6 ? 0 : v);
  return { top, bot, marcas };
}
const eje = (v, u) => fmt(v, u === '€' ? '€' : u === '%' ? '%' : 'n', true).replace(/\s(mil|M)\s€/, ' $1 €');

export const Leyenda = ({ items }) => <div className="ley">{items.map(([l, c]) => <span key={l}><i style={{ background: c }} />{l}</span>)}</div>;

// series: [{ nombre, color, puntos: [num|null] }]
export function Lineas({ x, series, u = 'n', alto = 168, area = series.length === 1, titulo, leyenda = series.length > 1 }) {
  const [ref, w] = useAncho(); const id = useId(); const [sel, setSel] = useState(null);
  const todos = series.flatMap((s) => s.puntos).filter((v) => v !== null);
  const { top, bot, marcas } = escala(todos); const L = 8 + Math.max(...marcas.map((m) => eje(m, u).length)) * 5.9; const R = 12; const T = 10; const B = 22;
  const W = Math.max(10, w - L - R); const H = alto - T - B; const n = x.length;
  const px = (i) => L + (n < 2 ? W / 2 : (i / (n - 1)) * W); const py = (v) => T + (1 - (v - bot) / (top - bot)) * H;
  const tramo = (pts) => { let d = ''; let abierto = false; pts.forEach((v, i) => { if (v === null) { abierto = false; return; } d += `${abierto ? 'L' : 'M'}${px(i).toFixed(1)} ${py(v).toFixed(1)}`; abierto = true; }); return d; };
  const cada = Math.ceil(n / Math.max(2, Math.floor(W / 46)));
  const mover = (e) => { const r = e.currentTarget.getBoundingClientRect(); setSel(Math.min(n - 1, Math.max(0, Math.round(((e.clientX - r.left - L) / W) * (n - 1))))); };
  const s = sel !== null && sel < n ? sel : null;
  return (
    <figure className="graf" ref={ref} aria-label={titulo}>
      {leyenda && <Leyenda items={series.map((q, i) => [q.nombre, q.color || SERIES[i]])} />}
      {w > 0 && (
        <svg width={w} height={alto} onPointerDown={mover} onPointerMove={(e) => (e.pointerType === 'mouse' || e.buttons) && mover(e)} onPointerLeave={() => setSel(null)} role="img" aria-label={`${titulo || 'Gráfico'}. ${series.map((q) => `${q.nombre}: ${q.puntos.map((v, i) => `${x[i]} ${fmt(v, u)}`).join(', ')}`).join('. ')}`}>
          <defs>{series.map((q, i) => <linearGradient key={i} id={`${id}${i}`} x1="0" y1="0" x2="0" y2="1"><stop stopColor={q.color || SERIES[i]} stopOpacity=".3" /><stop offset="1" stopColor={q.color || SERIES[i]} stopOpacity="0" /></linearGradient>)}</defs>
          {marcas.map((m) => <g key={m}><line x1={L} x2={w - R} y1={py(m)} y2={py(m)} className={m === 0 ? 'g0' : 'g1'} /><text x={L - 7} y={py(m) + 3.5} textAnchor="end">{eje(m, u)}</text></g>)}
          {x.map((l, i) => ((n - 1 - i) % cada === 0 ? <text key={i} x={px(i)} y={alto - 5} textAnchor={i === n - 1 && n > 1 ? 'end' : i === 0 && n > 1 ? 'start' : 'middle'}>{l}</text> : null))}
          {series.map((q, i) => {
            const c = q.color || SERIES[i]; const con = q.puntos.map((v, j) => [v, j]).filter(([v]) => v !== null); const ult = con.at(-1);
            return <g key={q.nombre}>
              {area && con.length > 1 && con.length === n && <path d={`${tramo(q.puntos)}L${px(n - 1)} ${py(0)}L${px(0)} ${py(0)}Z`} fill={`url(#${id}${i})`} className="g-area" />}
              <path d={tramo(q.puntos)} stroke={c} strokeWidth="2.2" fill="none" strokeLinejoin="round" strokeLinecap="round" pathLength="1" className="g-linea" />
              {con.filter(([, j]) => (q.puntos[j - 1] ?? null) === null && (q.puntos[j + 1] ?? null) === null).map(([v, j]) => <circle key={j} cx={px(j)} cy={py(v)} r="3.5" fill={c} />)}
              {ult && s === null && <circle cx={px(ult[1])} cy={py(ult[0])} r="4.5" fill={c} stroke="var(--s1)" strokeWidth="2" className="g-punto" />}
            </g>;
          })}
          {s !== null && <g><line x1={px(s)} x2={px(s)} y1={T} y2={T + H} className="g-cruz" />{series.map((q, i) => q.puntos[s] !== null && <circle key={i} cx={px(s)} cy={py(q.puntos[s])} r="5" fill={q.color || SERIES[i]} stroke="var(--s1)" strokeWidth="2" />)}</g>}
        </svg>
      )}
      {s !== null && <div className="g-tip" style={{ left: Math.min(Math.max(px(s), 74), w - 74) }}><b>{x[s]}</b>{series.map((q, i) => <span key={q.nombre}><i style={{ background: q.color || SERIES[i] }} />{series.length > 1 && q.nombre} <em>{fmt(q.puntos[s], u)}</em></span>)}</div>}
    </figure>
  );
}

// Columnas por mes; pares (ingresos y costes) o una sola serie.
export function Columnas({ x, series, u = '€', alto = 160, titulo }) {
  const [ref, w] = useAncho(); const [sel, setSel] = useState(null);
  const { top, bot, marcas } = escala(series.flatMap((s) => s.puntos.map((v) => v || 0))); const L = 8 + Math.max(...marcas.map((m) => eje(m, u).length)) * 5.9; const T = 8; const B = 22;
  const W = Math.max(10, w - L - 4); const H = alto - T - B; const ban = W / x.length; const an = Math.min(series.length > 1 ? 13 : 22, (ban * 0.72) / series.length - 2); const py = (v) => T + (1 - (v - bot) / (top - bot)) * H;
  const barra = (bx, v) => { const y0 = py(0); const y1 = py(v); const r = Math.min(4, Math.abs(y0 - y1), an / 2); const s = v >= 0 ? 1 : -1; return `M${bx} ${y0}V${y1 + s * r}Q${bx} ${y1} ${bx + r} ${y1}H${bx + an - r}Q${bx + an} ${y1} ${bx + an} ${y1 + s * r}V${y0}Z`; };
  return (
    <figure className="graf" ref={ref}>
      {series.length > 1 && <Leyenda items={series.map((q, i) => [q.nombre, q.color || SERIES[i]])} />}
      {w > 0 && <svg width={w} height={alto} role="img" aria-label={`${titulo || ''} ${series.map((q) => `${q.nombre}: ${q.puntos.map((v, i) => `${x[i]} ${fmt(v, u)}`).join(', ')}`).join('. ')}`} onPointerLeave={() => setSel(null)}>
        {marcas.map((m) => <g key={m}><line x1={L} x2={w - 4} y1={py(m)} y2={py(m)} className={m === 0 ? 'g0' : 'g1'} /><text x={L - 7} y={py(m) + 3.5} textAnchor="end">{eje(m, u)}</text></g>)}
        {x.map((l, i) => {
          const tot = series.length * (an + 2) - 2; const x0 = L + i * ban + (ban - tot) / 2;
          return <g key={i} onPointerDown={() => setSel(sel === i ? null : i)} onPointerEnter={(e) => e.pointerType === 'mouse' && setSel(i)} className={cx('g-col', sel !== null && sel !== i && 'off')}>
            <rect x={L + i * ban} y={0} width={ban} height={alto} fill="transparent" />
            {series.map((q, j) => q.puntos[i] ? <path key={j} d={barra(x0 + j * (an + 2), q.puntos[i])} fill={q.color || SERIES[j]} className="g-barra" style={{ '--d': `${i * 28}ms`, transformOrigin: `0 ${py(0)}px` }} /> : null)}
            <text x={L + i * ban + ban / 2} y={alto - 5} textAnchor="middle">{l}</text>
          </g>;
        })}
      </svg>}
      {sel !== null && sel < x.length && <div className="g-tip" style={{ left: Math.min(Math.max(L + (sel + 0.5) * ban, 74), w - 74) }}><b>{x[sel]}</b>{series.map((q, i) => <span key={q.nombre}><i style={{ background: q.color || SERIES[i] }} />{series.length > 1 && q.nombre} <em>{fmt(q.puntos[sel], u)}</em></span>)}</div>}
    </figure>
  );
}

// Barras horizontales con nombre y valor: comparar canales, negocios, gastos…
export function Barras({ datos, u = 'n', color, mejor, alTocar }) {
  const max = Math.max(...datos.map((d) => Math.abs(d.v || 0)), 1e-9);
  return <div className="barras">{datos.map((d, i) => {
    const C = alTocar ? 'button' : 'div';
    return <C key={d.id ?? d.l} type={alTocar && 'button'} onClick={alTocar && (() => alTocar(d))} className={cx(d.id && d.id === mejor && 'mejor')}>
      <span>{d.l}{d.id && d.id === mejor && <em>Mejor</em>}</span><b>{fmt(d.v, u)}</b>
      <i><s style={{ width: d.v ? `max(3px, ${(Math.abs(d.v) / max) * 100}%)` : 0, background: d.color || color || SERIES[0], animationDelay: `${i * 45}ms` }} /></i>
      {d.sub && <small>{d.sub}</small>}
    </C>;
  })}</div>;
}

// Una barra partida: de qué se compone un total.
export function Reparto({ partes, u = '€' }) {
  const tot = suma(partes, (p) => p.v); const [sel, setSel] = useState(null);
  return <div className="rep"><div className="rep-b">{partes.map((p, i) => <button key={p.l} type="button" aria-label={`${p.l}: ${fmt(p.v, u)}`} onClick={() => setSel(sel === i ? null : i)} className={cx(sel !== null && sel !== i && 'off')} style={{ flexGrow: p.v, background: p.color || SERIES[i % 6] }} />)}</div>
    <ul>{partes.map((p, i) => <li key={p.l} className={cx(sel !== null && sel !== i && 'off')}><i style={{ background: p.color || SERIES[i % 6] }} /><span>{p.l}</span><b>{fmt(p.v, u)}</b><em>{Math.round((p.v / tot) * 100)} %</em></li>)}</ul></div>;
}

export function Chispa({ puntos, color = SERIES[0], w = 74, h = 28 }) {
  const id = useId(); const l = puntos.filter((v) => v !== null); if (l.length < 2) return null;
  const max = Math.max(...l); const min = Math.min(...l); const r = max - min || 1;
  const p = puntos.map((v, i) => (v === null ? null : [4 + (i / (puntos.length - 1)) * (w - 8), 4 + (1 - (v - min) / r) * (h - 8)])).filter(Boolean);
  const d = p.map(([a, b], i) => `${i ? 'L' : 'M'}${a.toFixed(1)} ${b.toFixed(1)}`).join('');
  return <svg width={w} height={h} className="chispa" aria-hidden="true"><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop stopColor={color} stopOpacity=".35" /><stop offset="1" stopColor={color} stopOpacity="0" /></linearGradient></defs><path d={`${d}L${p.at(-1)[0]} ${h}L${p[0][0]} ${h}Z`} fill={`url(#${id})`} /><path d={d} stroke={color} strokeWidth="1.8" fill="none" strokeLinejoin="round" strokeLinecap="round" /><circle cx={p.at(-1)[0]} cy={p.at(-1)[1]} r="2.8" fill={color} /></svg>;
}
export const Cambio = ({ v, menosMejor, texto = 'que antes' }) => (v === null || v === undefined ? null : <span className={cx('cambio', Math.abs(v) < 0.5 ? '' : (v > 0) !== Boolean(menosMejor) ? 'bien' : 'mal')}>{Math.abs(v) < 0.5 ? 'Igual' : `${v > 0 ? '▲' : '▼'} ${fmt(Math.abs(v), '%')}`} {texto && Math.abs(v) >= 0.5 && <small>{v > 0 ? 'más' : 'menos'} {texto}</small>}</span>);
