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
// Avance de una parte: completa cuenta 1; empezada, las pantallas vistas sobre el total.
export const avanceParte = (s, a) => { const l = lectura(s, a); if (HECHO.includes(l?.estado)) return 1; return l?.pantalla && l.total ? Math.min(0.95, l.pantalla / (l.total - 1)) : 0; };
const media = (s, l) => (l.length ? l.reduce((t, a) => t + avanceParte(s, a), 0) / l.length : 0);
export const progresoCurso = (s, c) => media(s, todos(c));
const minutos = (s, c) => todos(c).reduce((t, a) => t + (articulo(a, s)?.min || 0), 0);

export function ListaCursos() {
  const s = useDatos();
  return <div className="cursos">{cursos(s).map((c, i) => { const p = progresoCurso(s, c); return <button key={c.id} type="button" style={{ '--c': c.color || '#7c83ff', animationDelay: `${i * 35}ms` }} onClick={() => ir(`curso/${c.id}`)}><span className="cur-v" aria-hidden="true">{c.modulos.map((m, k) => <i key={k} className={cx(media(s, m.articulos) >= 1 && 'on')} style={{ height: 16 + m.articulos.length * 9, '--k': media(s, m.articulos) }} />)}</span><div><b>{c.titulo}</b><p>{c.resumen}</p><small>{NIVELES[c.nivel]}, {c.modulos.length} módulos, {todos(c).length} partes, {minutos(s, c)} min</small>{p > 0 && <span className="cmod-p"><Progreso v={p} color={c.color} /><em>{Math.round(p * 100)} %</em></span>}</div></button>; })}</div>;
}

function Ejercicio({ id, texto }) {
  const s = useDatos(); const k = `e:${id}`; const g = uno(s, 'ejercicio', k); const [t, setT] = useState(g?.texto || ''); const ref = useRef(t); const ult = useRef(t); ref.current = t; const save = () => { if (ref.current !== ult.current) { ult.current = ref.current; guardar('ejercicio', { id: k, texto: ref.current }); } };
  useEffect(() => { const h = setTimeout(save, 800); return () => clearTimeout(h); }, [t]); // eslint-disable-line
  useEffect(() => () => save(), []); // eslint-disable-line
  return <div className={cx('ejer', t.trim() && 'ok')}><h4><Icono n={t.trim() ? 'ok' : 'pluma'} t={17} />Ejercicio</h4><p>{texto}</p><div className="campo"><Area aria-label="Tu respuesta" value={t} on={setT} ph="Tu respuesta" onBlur={save} /></div></div>;
}
export function Curso({ id }) {
  const s = useDatos(); const c = cursos(s).find((x) => x.id === id); const quitar = useBorrado(); const [abierto, setAbierto] = useState(null);
  if (!c) return <><Cabecera titulo="Minicurso" atras="aprender/cursos" /><Vacio icono="curso" t="No encuentro este minicurso" /></>;
  const p = progresoCurso(s, c); const pos = uno(s, 'cursoPos', `cp:${id}`)?.articuloId;
  // Continúa exactamente donde lo dejaste; si esa parte ya está hecha, en la siguiente pendiente.
  const sig = (pos && todos(c).includes(pos) && !hecho(s, pos) ? pos : null) || todos(c).find((a) => !hecho(s, a) && articulo(a, s));
  const modSig = c.modulos.findIndex((m) => m.articulos.includes(sig)); const ab = abierto ?? (modSig < 0 ? 0 : modSig);
  const enSig = sig && lectura(s, sig); const aSig = sig && articulo(sig, s);
  return (
    <div style={{ '--c': c.color || '#7c83ff' }}>
      <Cabecera titulo="" atras="aprender/cursos" acciones={<><Favorito de={`curso:${id}`} />{c.propio && <Menu ops={[{ i: 'papelera', l: 'Eliminar minicurso', peligro: true, on: () => quitar(uno(s, 'curso', id), { pregunta: 'Los artículos seguirán en tu biblioteca.', texto: 'Minicurso eliminado', luego: () => ir('aprender/cursos') }) }]} />}</>} />
      <div className="cur-h"><Anillo v={p} t={78} g={6} color="var(--c)">{Math.round(p * 100)} %</Anillo><div><h1>{c.titulo}</h1><small>{c.modulos.length} módulos, {todos(c).length} partes, nivel {NIVELES[c.nivel].toLowerCase()}</small></div></div>
      <p className="texto">{c.resumen}</p>
      {aSig && <button type="button" className="cur-sig" onClick={() => ir(`articulo/${sig}/${id}`)}><span className="cur-sig-i"><Icono n="seguir" t={22} /></span><div><small>{p > 0 ? 'Continuar' : 'Empezar'}: módulo {modSig + 1}, parte {c.modulos[modSig].articulos.indexOf(sig) + 1}</small><b>{aSig.titulo}</b>{enSig?.pantalla > 0 && <span className="cur-sig-p"><Progreso v={avanceParte(s, sig)} color="var(--c)" /><em>Pantalla {enSig.pantalla + 1} de {enSig.total}</em></span>}</div></button>}
      <div className="cmods">{c.modulos.map((m, i) => {
        const mp = media(s, m.articulos); const on = ab === i;
        return (
          <section key={m.titulo} className={cx('cmod', on && 'on', mp >= 1 && 'hecho')}>
            <button type="button" className="cmod-h" aria-expanded={on} onClick={() => setAbierto(on ? -1 : i)}><span className="cmod-n">{mp >= 1 ? <Icono n="ok" t={16} g={2.8} /> : i + 1}</span><div><b>{m.titulo}</b><span className="cmod-p"><Progreso v={mp} color="var(--c)" /><em>{Math.round(mp * 100)} %</em></span></div><Icono n="abajo" t={17} /></button>
            {on && <div className="cmod-c">
              <ol className="camino">{m.articulos.map((a) => articulo(a, s)).filter(Boolean).map((a, k) => { const v = avanceParte(s, a.id); return <li key={a.id} className={cx(v >= 1 && 'ok', a.id === sig && 'ahora')}><button type="button" onClick={() => ir(`articulo/${a.id}/${id}`)}><i>{v >= 1 ? <Icono n="ok" t={14} g={2.6} /> : k + 1}</i><span><b>{a.titulo}</b><small>Parte {k + 1}, {a.min} min{v > 0 && v < 1 ? `, ${Math.round(v * 100)} % hecho` : ''}{a.revision === 'pendiente' && ', sin revisar'}</small></span></button></li>; })}</ol>
              {m.ejercicio && <Ejercicio id={`${id}:${i}`} texto={m.ejercicio} />}
              {m.practica?.map((pq) => { const t = TESTS.find((x) => x.id === pq); const x = t || CASOS.find((y) => y.id === pq); const r = x && uno(s, 'practica', `p:${pq}`); return x && <button key={pq} type="button" className="cur-prac" onClick={() => ir(`${t ? 'test' : 'caso'}/${pq}`)}><Icono n={t ? 'ok' : 'maletin'} t={18} /><span><small>{t ? 'Test del módulo' : 'Caso práctico'}</small><b>{x.titulo}</b></span>{r ? <em>{Math.round((r.mejor / r.max) * 100)} %</em> : <Icono n="sig" t={15} />}</button>; })}
            </div>}
          </section>
        );
      })}</div>
      {c.faltan?.length > 0 && <Seccion t="Temas que faltan por escribir"><div className="sug">{c.faltan.map((f) => <button key={f} type="button" onClick={() => ir(`redaccion/${encodeURIComponent(f)}`)}>{f}</button>)}</div></Seccion>}
      <Seccion t="Para llevarte"><div className={cx('cierre', p >= 1 && 'on')}><p>{c.conclusion}</p></div></Seccion>
    </div>
  );
}
