// Practicar: tests de varias preguntas y casos con decisiones encadenadas.
import { useState } from 'react';
import { guardar, uno, useDatos } from '../../data/store.js';
import { cx, ir } from '../../lib/util.js';
import { CASOS, TESTS } from '../../content/index.js';
import { MATERIAS, NIVELES } from '../../content/formato.js';
import { Anillo, Boton, Cabecera, Progreso, Rico, Tira, Vacio } from '../../ui/base.jsx';
import { Icono } from '../../ui/Icono.jsx';

const nota = (s, id) => uno(s, 'practica', `p:${id}`);
const registrar = (s, id, puntos, max) => { const p = nota(s, id); guardar('practica', { id: `p:${id}`, ultimo: puntos, max, mejor: Math.max(p?.mejor ?? 0, puntos), veces: (p?.veces || 0) + 1 }); };

export function ListaPractica() {
  const s = useDatos(); const mats = Object.entries(MATERIAS).filter(([k]) => TESTS.some((t) => t.materia === k) || CASOS.some((c) => c.materia === k)); const [m, setM] = useState('todo');
  const ver = (l) => l.filter((x) => m === 'todo' || x.materia === m); const hechos = [...TESTS, ...CASOS].filter((x) => nota(s, x.id)).length;
  const Tarjeta = ({ x, tipo }) => { const p = nota(s, x.id); const M = MATERIAS[x.materia]; return <button type="button" className="prac" style={{ '--c': M.color }} onClick={() => ir(`${tipo}/${x.id}`)}><span className="prac-i"><Icono n={tipo === 'test' ? 'ok' : 'maletin'} t={20} /></span><div><b>{x.titulo}</b><small>{M.nombre}, {NIVELES[x.nivel].toLowerCase()}{tipo === 'test' ? `, ${x.preguntas.length} preguntas` : `, ${x.pasos.length} decisiones`}</small></div>{p ? <Anillo v={p.mejor / p.max} t={40} g={3.5} color={p.mejor / p.max >= 0.7 ? 'var(--bien)' : 'var(--ojo)'}>{Math.round((p.mejor / p.max) * 100)}</Anillo> : <Icono n="sig" t={16} />}</button>; };
  return (
    <>
      <div className="prac-h"><div><b>{hechos} de {TESTS.length + CASOS.length}</b><small>completados</small></div><Progreso v={hechos / (TESTS.length + CASOS.length)} /></div>
      <Tira className="sep" ops={[['todo', 'Todo'], ...mats.map(([k, x]) => [k, x.nombre, { color: x.color }])]} v={m} on={setM} />
      <h2 className="prac-t">Casos: tú decides</h2><p className="flojo">Una situación de negocio con datos. Cada decisión tiene consecuencias.</p>
      <div className="pila sep">{ver(CASOS).map((x) => <Tarjeta key={x.id} x={x} tipo="caso" />)}</div>
      <h2 className="prac-t">Tests</h2><p className="flojo">Preguntas para aplicar y calcular, con la explicación de cada respuesta.</p>
      <div className="pila sep">{ver(TESTS).map((x) => <Tarjeta key={x.id} x={x} tipo="test" />)}</div>
    </>
  );
}

export function Test({ id }) {
  const s = useDatos(); const t = TESTS.find((x) => x.id === id); const [k, setK] = useState(0); const [r, setR] = useState([]); const [fin, setFin] = useState(false);
  if (!t) return <><Cabecera titulo="Test" atras="aprender/practicar" /><Vacio t="No encuentro este test" /></>;
  const M = MATERIAS[t.materia]; const [q, ops, ok, why] = t.preguntas[k] || []; const resp = r[k]; const bien = r.filter((x, i) => x === t.preguntas[i][2]).length;
  const sig = () => { if (k + 1 < t.preguntas.length) setK(k + 1); else { setFin(true); registrar(s, t.id, bien, t.preguntas.length); } window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const otra = () => { setK(0); setR([]); setFin(false); };
  return (
    <div style={{ '--c': M.color }}>
      <Cabecera titulo={t.titulo} sub={`${M.nombre}, ${NIVELES[t.nivel].toLowerCase()}`} atras="aprender/practicar" />
      {fin ? <div className="prac-fin"><Anillo v={bien / t.preguntas.length} t={120} g={8} color={bien / t.preguntas.length >= 0.7 ? 'var(--bien)' : 'var(--ojo)'}><span className="prac-n">{bien}<small>/{t.preguntas.length}</small></span></Anillo><h2>{bien === t.preguntas.length ? 'Perfecto' : bien / t.preguntas.length >= 0.7 ? 'Lo dominas' : bien / t.preguntas.length >= 0.4 ? 'Vas bien, repasa lo fallado' : 'Merece otra vuelta'}</h2>
        <div className="prac-rev">{t.preguntas.map(([pq, po, pok], i) => <div key={i} className={cx(r[i] === pok ? 'ok' : 'no')}><Icono n={r[i] === pok ? 'ok' : 'cerrar'} t={15} g={2.6} /><span><b>{pq}</b>{r[i] !== pok && <small>Correcta: {po[pok]}</small>}</span></div>)}</div>
        <div className="bts"><Boton tono="sec" onClick={otra}>Repetir</Boton><Boton onClick={() => ir('aprender/practicar')}>Volver</Boton></div></div>
        : <>
          <div className="prac-pro"><Progreso v={(k + (resp !== undefined ? 1 : 0)) / t.preguntas.length} color={M.color} /><small>{k + 1} de {t.preguntas.length}</small></div>
          <div key={k} className="b-quiz prac-q"><h4><Rico t={q} /></h4>{ops.map((o, i) => <button key={i} type="button" disabled={resp !== undefined} className={cx(resp !== undefined && i === ok && 'ok', resp === i && i !== ok && 'no')} onClick={() => setR(Object.assign([...r], { [k]: i }))}><i>{resp !== undefined && i === ok ? <Icono n="ok" t={14} g={2.6} /> : resp === i ? <Icono n="cerrar" t={13} g={2.6} /> : 'ABCD'[i]}</i>{o}</button>)}{resp !== undefined && <p role="status"><b>{resp === ok ? 'Eso es. ' : 'No exactamente. '}</b><Rico t={why} /></p>}</div>
          {resp !== undefined && <Boton ancho className="sep" icono="sig" onClick={sig}>{k + 1 < t.preguntas.length ? 'Siguiente' : 'Ver resultado'}</Boton>}
        </>}
    </div>
  );
}

export function Caso({ id }) {
  const s = useDatos(); const c = CASOS.find((x) => x.id === id); const [el, setEl] = useState([]);
  if (!c) return <><Cabecera titulo="Caso" atras="aprender/practicar" /><Vacio t="No encuentro este caso" /></>;
  const M = MATERIAS[c.materia]; const max = c.pasos.length * 2; const pts = el.reduce((a, o, i) => a + c.pasos[i].ops[o].p, 0); const fin = el.length === c.pasos.length;
  const elegir = (i, o) => { const n = [...el.slice(0, i), o]; setEl(n); if (n.length === c.pasos.length) registrar(s, c.id, n.reduce((a, x, j) => a + c.pasos[j].ops[x].p, 0), max); };
  return (
    <div style={{ '--c': M.color }}>
      <Cabecera titulo={c.titulo} sub={`Caso de ${M.nombre.toLowerCase()}, ${NIVELES[c.nivel].toLowerCase()}`} atras="aprender/practicar" />
      <div className="caso-ctx"><p className="texto"><Rico t={c.contexto} /></p>{c.datos?.length > 0 && <div className="caso-d">{c.datos.map(([l, v]) => <span key={l}><small>{l}</small><b>{v}</b></span>)}</div>}</div>
      <ol className="caso-p">{c.pasos.slice(0, el.length + 1).map((p, i) => { const e = el[i]; return <li key={i} className="caso-paso"><span className="caso-num">Decisión {i + 1} de {c.pasos.length}</span><p><Rico t={p.t} /></p><div className="caso-o">{p.ops.map((o, j) => <button key={j} type="button" disabled={e !== undefined} className={cx(e === j && `p${o.p}`, e !== undefined && e !== j && 'off')} onClick={() => elegir(i, j)}>{o.l}</button>)}</div>{e !== undefined && <div className={cx('caso-e', `p${p.ops[e].p}`)}><b>{['Mala decisión', 'Aceptable, con un coste', 'Buena decisión'][p.ops[e].p]}</b><p><Rico t={p.ops[e].e} /></p>{p.ops[e].p < 2 && <small>La mejor: {p.ops.find((o) => o.p === 2).l}</small>}</div>}</li>; })}</ol>
      {fin && <div className="prac-fin"><Anillo v={pts / max} t={110} g={8} color={pts / max >= 0.7 ? 'var(--bien)' : 'var(--ojo)'}><span className="prac-n">{pts}<small>/{max}</small></span></Anillo><div className="cierre on"><p><Rico t={c.cierre} /></p></div><div className="bts"><Boton tono="sec" onClick={() => { setEl([]); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Repetir</Boton><Boton onClick={() => ir('aprender/practicar')}>Volver</Boton></div></div>}
    </div>
  );
}
