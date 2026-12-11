import { useEffect, useRef, useState } from 'react';
import { guardar, uno, useDatos } from '../../data/store.js';
import { cx, ir } from '../../lib/util.js';
import { CASOS, TESTS, articulo, cursos, lectura } from '../../content/index.js';
import { MATERIAS, NIVELES } from '../../content/formato.js';
import { Anillo, Boton, Cabecera, Menu, Progreso, Seccion, Vacio } from '../../ui/base.jsx';
import { Area } from '../../ui/formulario.jsx';
import { Icono } from '../../ui/Icono.jsx';
import { Favorito, useBorrado } from '../comun/fichas.jsx';

const HECHO = ['leido', 'aprendido', 'aplicado']; const hecho = (s, a) => HECHO.includes(lectura(s, a)?.estado); const todos = (c) => c.modulos.flatMap((m) => m.articulos);
export const progresoCurso = (s, c) => { const t = todos(c); return t.length ? t.filter((a) => hecho(s, a)).length / t.length : 0; };
const minutos = (s, c) => todos(c).reduce((t, a) => t + (articulo(a, s)?.min || 0), 0);

export function ListaCursos() {
  const s = useDatos();
  return <div className="cursos">{cursos(s).map((c, i) => { const p = progresoCurso(s, c); return <button key={c.id} type="button" style={{ '--c': c.color || '#7c83ff', animationDelay: `${i * 35}ms` }} onClick={() => ir(`curso/${c.id}`)}><span className="cur-v" aria-hidden="true">{c.modulos.map((m, k) => <i key={k} style={{ height: 16 + m.articulos.length * 9 }} className={cx(m.articulos.every((a) => hecho(s, a)) && 'on')} />)}</span><div><b>{c.titulo}</b><p>{c.resumen}</p><small>{NIVELES[c.nivel]}, {todos(c).length} artículos, {minutos(s, c)} min</small>{p > 0 && <Progreso v={p} color={c.color} />}</div></button>; })}</div>;
}

function Ejercicio({ id, texto }) {
  const s = useDatos(); const k = `e:${id}`; const g = uno(s, 'ejercicio', k); const [t, setT] = useState(g?.texto || ''); const ref = useRef(t); const ult = useRef(t); ref.current = t; const save = () => { if (ref.current !== ult.current) { ult.current = ref.current; guardar('ejercicio', { id: k, texto: ref.current }); } };
  useEffect(() => { const h = setTimeout(save, 800); return () => clearTimeout(h); }, [t]); // eslint-disable-line
  useEffect(() => () => save(), []); // eslint-disable-line
  return <div className={cx('ejer', t.trim() && 'ok')}><h4><Icono n={t.trim() ? 'ok' : 'pluma'} t={17} />Ejercicio</h4><p>{texto}</p><div className="campo"><Area aria-label="Tu respuesta" value={t} on={setT} ph="Tu respuesta" onBlur={save} /></div></div>;
}
export function Curso({ id }) {
  const s = useDatos(); const c = cursos(s).find((x) => x.id === id); const quitar = useBorrado();
  if (!c) return <><Cabecera titulo="Minicurso" atras="aprender/cursos" /><Vacio icono="curso" t="No encuentro este minicurso" /></>;
  const p = progresoCurso(s, c); const sig = todos(c).find((a) => !hecho(s, a) && articulo(a, s)); let n = 0;
  return (
    <div style={{ '--c': c.color || '#7c83ff' }}>
      <Cabecera titulo="" atras="aprender/cursos" acciones={<><Favorito de={`curso:${id}`} />{c.propio && <Menu ops={[{ i: 'papelera', l: 'Eliminar minicurso', peligro: true, on: () => quitar(uno(s, 'curso', id), { pregunta: 'Los artículos seguirán en tu biblioteca.', texto: 'Minicurso eliminado', luego: () => ir('aprender/cursos') }) }]} />}</>} />
      <div className="cur-h"><Anillo v={p} t={78} g={6} color="var(--c)">{Math.round(p * 100)} %</Anillo><div><h1>{c.titulo}</h1><small>{p >= 1 ? 'Completado' : p > 0 ? 'En marcha' : 'Sin empezar'}, nivel {NIVELES[c.nivel].toLowerCase()}, {minutos(s, c)} min</small></div></div>
      <p className="texto">{c.resumen}</p>
      {sig && <Boton ancho icono="seguir" className="sep" onClick={() => ir(`articulo/${sig}`)}>{p > 0 ? 'Continuar' : 'Empezar'}</Boton>}
      {c.modulos.map((m, i) => <Seccion key={m.titulo} t={`${i + 1}. ${m.titulo}`}><ol className="camino">{m.articulos.map((a) => articulo(a, s)).filter(Boolean).map((a) => { n++; return <li key={a.id} className={cx(hecho(s, a.id) && 'ok', a.id === sig && 'ahora')}><button type="button" onClick={() => ir(`articulo/${a.id}`)}><i>{hecho(s, a.id) ? <Icono n="ok" t={14} g={2.6} /> : n}</i><span><b>{a.titulo}</b><small>{MATERIAS[a.materia].nombre}, {a.min} min{a.revision === 'pendiente' && ', sin revisar'}</small></span></button></li>; })}</ol>{m.ejercicio && <Ejercicio id={`${id}:${i}`} texto={m.ejercicio} />}{m.practica?.map((p) => { const t = TESTS.find((x) => x.id === p); const c = CASOS.find((x) => x.id === p); const x = t || c; const r = x && uno(s, 'practica', `p:${p}`); return x && <button key={p} type="button" className="cur-prac" onClick={() => ir(`${t ? 'test' : 'caso'}/${p}`)}><Icono n={t ? 'ok' : 'maletin'} t={18} /><span><small>{t ? 'Test' : 'Caso práctico'}</small><b>{x.titulo}</b></span>{r ? <em>{Math.round((r.mejor / r.max) * 100)} %</em> : <Icono n="sig" t={15} />}</button>; })}</Seccion>)}
      {c.faltan?.length > 0 && <Seccion t="Temas que faltan por escribir"><div className="sug">{c.faltan.map((f) => <button key={f} type="button" onClick={() => ir(`redaccion/${encodeURIComponent(f)}`)}>{f}</button>)}</div></Seccion>}
      <Seccion t="Para llevarte"><div className={cx('cierre', p >= 1 && 'on')}><p>{c.conclusion}</p></div></Seccion>
    </div>
  );
}
