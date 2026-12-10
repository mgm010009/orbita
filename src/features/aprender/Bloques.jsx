// Pinta los bloques de un artículo. Cada tipo está descrito en FORMATO.md.
import { useEffect, useRef, useState } from 'react';
import { evaluate } from '../../lib/expr.js';
import { cx, ir, n0, pct, reducido } from '../../lib/util.js';
import { Cifra, Rico } from '../../ui/base.jsx';
import { Barras, Lineas, Reparto } from '../../ui/graficos.jsx';
import { Deslizador } from '../../ui/formulario.jsx';
import { Icono } from '../../ui/Icono.jsx';
import { SIM } from './Simulaciones.jsx';

const Fig = ({ t, refs, fuente, children, datos }) => <figure className="b-fig">{t && <figcaption>{t}</figcaption>}{children}{datos && <small className="b-src">{fuente !== undefined && refs?.[fuente] ? <a href={refs[fuente].url} target="_blank" rel="noopener noreferrer">Fuente: {refs[fuente].t}</a> : 'Valores de ejemplo'}</small>}</figure>;

// Recorre los nodos solo hasta que se toca uno. Solo avanza cuando está a la vista.
function useRecorrido(n, ms = 2600) {
  const [i, setI] = useState(0); const [auto, setAuto] = useState(true); const ref = useRef(null); const vis = useRef(false);
  useEffect(() => { const o = new IntersectionObserver(([e]) => { vis.current = e.isIntersecting; }, { threshold: 0.5 }); o.observe(ref.current); return () => o.disconnect(); }, []);
  useEffect(() => { if (!auto || reducido()) return undefined; const t = setInterval(() => vis.current && setI((x) => (x + 1) % n), ms); return () => clearInterval(t); }, [auto, n, ms]);
  return [ref, i, (x) => { setAuto(false); setI(x); }];
}
function Flujo({ l }) {
  const [ref, i, toca] = useRecorrido(l.length);
  return <div className="b-flujo" ref={ref}>{l.map(([t, d], k) => <button key={t} type="button" className={cx(k === i && 'on', k < i && 'ya')} aria-expanded={k === i} onClick={() => toca(k)}><i>{k + 1}</i><span><b>{t}</b><p>{d}</p></span></button>)}</div>;
}
function Ciclo({ l }) {
  const [ref, i, toca] = useRecorrido(l.length, 3000); const n = l.length; const ang = (k) => ((k * 360) / n - 90) * (Math.PI / 180);
  return <div className="b-ciclo" ref={ref}><div><svg viewBox="0 0 300 230" aria-hidden="true"><ellipse cx="150" cy="115" rx="104" ry="80" className="cic-o" /><ellipse cx="150" cy="115" rx="104" ry="80" className="cic-l" pathLength="100" strokeDasharray="14 86" style={{ strokeDashoffset: -((i * 100) / n + 68) }} /></svg>{l.map(([t], k) => <button key={t} type="button" aria-pressed={k === i} onClick={() => toca(k)} style={{ left: `${50 + (Math.cos(ang(k)) * 104) / 3}%`, top: `${50 + (Math.sin(ang(k)) * 80) / 2.3}%` }}>{t}</button>)}</div><p key={i}>{l[i][1]}</p></div>;
}
function Embudo({ l }) {
  const [i, setI] = useState(0); const max = l[0][1]; const an = (v) => Math.max(5, 100 * Math.sqrt(v / max)); const peor = l.slice(1).reduce((m, e, k) => (e[1] / l[k][1] < l[m][1] / l[m - 1][1] ? k + 1 : m), 1);
  return <div className="b-emb">{l.map(([t, v, d], k) => <div key={t}>{k > 0 && <span className={cx('emb-p', k === peor && 'peor')}>pasa el {pct((v / l[k - 1][1]) * 100)}{k === peor && ', la mayor caída'}</span>}<button type="button" aria-expanded={i === k} className={cx(i === k && 'on')} onClick={() => setI(k)} style={{ '--w': `${an(v)}%` }}><b>{t}</b><em>{n0(v)}</em></button>{i === k && <p>{d}</p>}</div>)}</div>;
}
function Capas({ l }) {
  const [i, setI] = useState(0);
  return <div className="b-capas">{l.map(([t, d], k) => <button key={t} type="button" aria-expanded={k === i} className={cx(k === i && 'on')} onClick={() => setI(k)} style={{ '--w': `${58 + (42 * k) / Math.max(1, l.length - 1)}%` }}><b>{t}</b>{k === i && <p>{d}</p>}</button>)}</div>;
}
function Matriz({ o }) {
  const [i, setI] = useState(0); const p = o.puntos[i];
  return <div className="b-mat"><span className="mat-y">{o.y[1]}</span><div className="mat-c">{o.puntos.map((q, k) => <button key={q.t} type="button" aria-pressed={k === i} onClick={() => setI(k)} className={cx(q.x > 62 ? 'iz' : q.x < 38 ? 'de' : 'ce')} style={{ left: `${6 + q.x * 0.88}%`, bottom: `${7 + q.y * 0.86}%` }}><i /><span>{q.t}</span></button>)}</div><span className="mat-y">{o.y[0]}</span><div className="mat-x"><span>{o.x[0]}</span><span>{o.x[1]}</span></div><p key={i}><b>{p.t}.</b> {p.d}</p></div>;
}
function Calc({ o }) {
  const [v, setV] = useState(() => Object.fromEntries(o.vars.map((x) => [x.id, x.valor])));
  const sal = o.salidas.map((s) => ({ ...s, v: evaluate(s.formula, v) })); const mismas = sal.length > 1 && sal.every((s) => s.unidad === sal[0].unidad && s.v !== null && s.v >= 0) && !sal.some((s) => s.destacado);
  return <div className="b-calc"><h4>{o.titulo}</h4>{o.vars.map((x) => <Deslizador key={x.id} l={x.nombre} v={v[x.id]} min={x.min} max={x.max} paso={x.paso} u={x.unidad} on={(n) => setV((a) => ({ ...a, [x.id]: Math.min(x.max, n) }))} />)}<div className="calc-s">{mismas ? <Barras datos={sal.map((s) => ({ l: s.nombre, v: s.v, color: 'var(--c)' }))} u={sal[0].unidad} /> : sal.map((s) => <div key={s.nombre} className={cx(s.destacado && 'gr')}><span>{s.nombre}</span><b>{s.v === null ? '—' : <Cifra v={s.v} u={s.unidad} />}</b></div>)}</div>{o.nota && <p>{o.nota}</p>}</div>;
}
function Quiz({ a: [q, ops, ok, why] }) {
  const [r, setR] = useState(null);
  return <div className="b-quiz"><small>Compruébalo</small><h4>{q}</h4>{ops.map((o, k) => <button key={o} type="button" disabled={r !== null} className={cx(r !== null && k === ok && 'ok', r === k && k !== ok && 'no')} onClick={() => setR(k)}><i>{r !== null && k === ok ? <Icono n="ok" t={14} g={2.6} /> : r === k ? <Icono n="cerrar" t={13} g={2.6} /> : 'ABCD'[k]}</i>{o}</button>)}{r !== null && <p role="status"><b>{r === ok ? 'Eso es. ' : 'No exactamente. '}</b><Rico t={why} /></p>}</div>;
}

export function Bloque({ b, refs }) {
  const [tipo, ...a] = b;
  switch (tipo) {
    case 'p': return <p className="b-p"><Rico t={a[0]} /></p>;
    case 'h': return <h2 className="b-h">{a[0]}</h2>;
    case 'clave': return <p className="b-clave"><Rico t={a[0]} /></p>;
    case 'ejemplo': return <aside className="b-ej"><h4>{a[0]}</h4><p><Rico t={a[1]} /></p></aside>;
    case 'lista': return <ul className="puntos b-l">{a[0].map((x) => <li key={x}><Rico t={x} /></li>)}</ul>;
    case 'pasos': return <ol className="via b-v">{a[0].map(([t, d]) => <li key={t}><b>{t}</b><p><Rico t={d} /></p></li>)}</ol>;
    case 'mito': return <div className="b-mito"><div><Icono n="cerrar" t={16} g={2.4} /><p><s>{a[0]}</s></p></div><div><Icono n="ok" t={17} g={2.4} /><p><Rico t={a[1]} /></p></div></div>;
    case 'comparar': return <div className="b-comp">{[a[0].a, a[0].b].map((s) => <div key={s.t}><h4>{s.t}</h4><ul>{s.items.map((x) => <li key={x}><Rico t={x} /></li>)}</ul></div>)}</div>;
    case 'flujo': return <Fig><Flujo l={a[0]} /></Fig>;
    case 'ciclo': return <Fig><Ciclo l={a[0]} /></Fig>;
    case 'capas': return <Fig><Capas l={a[0]} /></Fig>;
    case 'embudo': return <Fig datos><Embudo l={a[0]} /></Fig>;
    case 'matriz': return <Fig><Matriz o={a[0]} /></Fig>;
    case 'barras': return <Fig t={a[0].titulo} datos refs={refs} fuente={a[0].fuente}><Barras datos={a[0].datos.map(([l, v]) => ({ l, v, color: 'var(--c)' }))} u={a[0].unidad} /></Fig>;
    case 'linea': return <Fig t={a[0].titulo} datos refs={refs} fuente={a[0].fuente}><Lineas titulo={a[0].titulo} x={a[0].x} series={a[0].series} u={a[0].unidad} alto={184} /></Fig>;
    case 'reparto': return <Fig t={a[0].titulo} datos refs={refs} fuente={a[0].fuente}><Reparto partes={a[0].partes.map(([l, v]) => ({ l, v }))} u={a[0].unidad} /></Fig>;
    case 'calc': return <Calc o={a[0]} />;
    case 'sim': { const S = SIM[a[0]]; return S ? <div className="b-calc"><S /></div> : null; }
    case 'quiz': return <Quiz a={a} />;
    case 'pregunta': return <button type="button" className="b-preg" onClick={() => ir(`diario/${encodeURIComponent(a[0])}`)}><p>{a[0]}</p><span><Icono n="pluma" t={17} />Responder en el diario</span></button>;
    case 'aplica': return <div className="b-apl"><h2>Llévalo a tu negocio</h2><ol>{a[0].map((x) => <li key={x}><Rico t={x} /></li>)}</ol></div>;
    default: return null;
  }
}
