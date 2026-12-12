// Lector por pantallas: una idea por pantalla, botón «Siguiente», progreso guardado y ejercicio final.
import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { guardar, lista, uno, useDatos } from '../../data/store.js';
import { ESTADOS_LECTURA } from '../../data/catalogo.js';
import { cx, fechaCorta, hoy, ir, iso, masDias, reducido, volver } from '../../lib/util.js';
import { articulo, cursos, lectura } from '../../content/index.js';
import { MATERIAS, NIVELES, VISUALES } from '../../content/formato.js';
import { Boton, BotonIcono, Menu, Rico, Seccion, Vacio, useAvisos } from '../../ui/base.jsx';
import { Area } from '../../ui/formulario.jsx';
import { Icono } from '../../ui/Icono.jsx';
import { Favorito, Relaciones, useBorrado } from '../comun/fichas.jsx';
import { AyudaIA } from '../comun/AyudaIA.jsx';
import { articuloParaIA } from '../../ia/contexto.js';
import { Refs } from '../oportunidades/Explorar.jsx';
import { Bloque } from './Bloques.jsx';
import { Portada } from './Portada.jsx';

export const marcar = (id, d) => guardar('lectura', { id: `l:${id}`, articuloId: id, ...d });
const TEXTO = new Set(['p', 'h', 'clave', 'ejemplo', 'lista', 'mito', 'pasos']);

// Reparte los bloques en pantallas cortas: cada visual, quiz o ejemplo va solo, con su título si lo tiene;
// los textos se agrupan de dos en dos. El ejercicio final ('aplica' y preguntas) va en la última.
export function pantallas(a) {
  const out = []; let cur = []; let pend = null; const cerrar = () => { if (cur.length) out.push(cur); cur = []; };
  const cuerpo = a.bloques.filter((b) => !['aplica', 'pregunta'].includes(b[0]));
  for (const b of cuerpo) {
    if (b[0] === 'h') { cerrar(); pend = b; continue; }
    const solo = VISUALES.includes(b[0]) || b[0] === 'quiz';
    if (solo) { cerrar(); out.push(pend ? [pend, b] : [b]); pend = null; continue; }
    if (pend) { cerrar(); cur.push(pend); pend = null; }
    const peso = cur.reduce((t, x) => t + JSON.stringify(x).length, 0);
    if (cur.length >= 2 || (cur.length && peso + JSON.stringify(b).length > 620)) cerrar();
    cur.push(b);
  }
  if (pend) cur.push(pend);
  cerrar();
  return out;
}
const ejercicioDe = (a) => ({ pasos: a.bloques.filter((b) => b[0] === 'aplica').flatMap((b) => b[1]), preguntas: a.bloques.filter((b) => b[0] === 'pregunta').map((b) => b[1]) });

// Resumen breve sin IA: la idea clave y las frases que el autor marcó en negrita.
export function resumir(a) {
  const plano = (t) => String(t).replace(/\*\*/g, '');
  const claves = a.bloques.filter((b) => b[0] === 'clave').map((b) => plano(b[1]));
  const negritas = a.bloques.filter((b) => ['p', 'ejemplo', 'lista'].includes(b[0])).flatMap((b) => [].concat(b[0] === 'ejemplo' ? b[2] : b[1])).flatMap((t) => [...String(t).matchAll(/\*\*([^*]{22,140})\*\*/g)].map((m) => m[1]).filter((x) => x.split(' ').length >= 4));
  const mito = a.bloques.find((b) => b[0] === 'mito'); const visto = new Set(); const puntos = [];
  for (const t of [...claves, ...negritas, ...(mito ? [plano(mito[2])] : [])]) { const k = t.toLowerCase().slice(0, 40); if (!visto.has(k) && puntos.length < 5) { visto.add(k); puntos.push(t.replace(/^./, (c) => c.toUpperCase()).replace(/[.:]?$/, '.')); } }
  if (puntos.length < 2) puntos.unshift(a.entrada);
  const accion = ejercicioDe(a).pasos[0];
  return { puntos, accion: accion && plano(accion) };
}

function Ejercicio({ a }) {
  const s = useDatos(); const k = `e:a:${a.id}`; const g = uno(s, 'ejercicio', k); const { pasos, preguntas } = ejercicioDe(a);
  const [t, setT] = useState(g?.texto || ''); const [hechos, setHechos] = useState(g?.hechos || []); const ult = useRef(t);
  useEffect(() => { const h = setTimeout(() => { if (t !== ult.current) { ult.current = t; guardar('ejercicio', { id: k, texto: t, hechos }); } }, 700); return () => clearTimeout(h); }, [t]); // eslint-disable-line
  const marca = (i) => { const n = hechos.includes(i) ? hechos.filter((x) => x !== i) : [...hechos, i]; setHechos(n); guardar('ejercicio', { id: k, texto: t, hechos: n }); };
  return (
    <div className="ejf">
      <small className="ejf-e">Ejercicio práctico</small>
      <h2>Llévalo a tu caso</h2>
      {pasos.length > 0 && <ol className="ejf-l">{pasos.map((p, i) => <li key={i}><button type="button" aria-pressed={hechos.includes(i)} onClick={() => marca(i)}><i>{hechos.includes(i) && <Icono n="ok" t={13} g={3} />}</i><span><Rico t={p} /></span></button></li>)}</ol>}
      {preguntas.map((p) => <p key={p} className="ejf-p">{p}</p>)}
      <div className="campo"><label className="c-l" htmlFor="ejf">{pasos.length ? 'Tu respuesta o tu plan' : 'Escribe cómo lo aplicarías'}</label><Area id="ejf" value={t} on={setT} ph="Concreto: qué harás, con qué números y cuándo. Se guarda solo." min={4} /></div>
      {pasos.length > 0 && <p className="flojo">{hechos.length} de {pasos.length} pasos hechos</p>}
    </div>
  );
}

function Nota({ id, ini }) {
  const [t, setT] = useState(ini || ''); const ref = useRef(t); const save = useRef(ini || ''); ref.current = t;
  const g = () => { if (ref.current !== save.current) { save.current = ref.current; marcar(id, { nota: ref.current }); } };
  useEffect(() => { const h = setTimeout(g, 800); return () => clearTimeout(h); }, [t]); // eslint-disable-line
  useEffect(() => () => g(), []); // eslint-disable-line
  return <div className="campo"><Area aria-label="Mis notas" value={t} on={setT} ph="¿Qué te llevas de aquí? Se guarda solo." min={2} onBlur={g} /></div>;
}

export function Articulo({ id, sub }) {
  const s = useDatos(); const a = articulo(id, s);
  if (!a) return <div className="pag"><Vacio icono="libro" t="No encuentro este artículo" accion={<Boton tono="sec" onClick={() => ir('aprender')}>Ir a la biblioteca</Boton>} /></div>;
  return <Lector key={id} a={a} s={s} curso={sub} />;
}

function Lector({ a, s, curso }) {
  const id = a.id; const M = MATERIAS[a.materia]; const L = lectura(s, id); const { avisar } = useAvisos(); const quitar = useBorrado();
  const P = useMemo(() => pantallas(a), [a]); const total = P.length + 3; // portada + pantallas + ejercicio + fin
  const [i, setI] = useState(() => (L?.pantalla > 0 && L.pantalla < total - 1 ? L.pantalla : 0)); const [dir, setDir] = useState(1); const toque = useRef(null);
  const C = curso && cursos(s).find((c) => c.id === curso);
  const fila = C ? C.modulos.flatMap((m) => m.articulos).map((x) => articulo(x, s)).filter(Boolean) : null; const sig = fila?.[fila.findIndex((x) => x.id === id) + 1];
  const atras = C ? `curso/${C.id}` : `materia/${a.materia}`;
  const resumen = lista(s, 'resumen').find((r) => r.articuloId === id); const viejo = a.propio && a.vence && iso(new Date(a.generado)) < masDias(hoy(), -180);
  useEffect(() => { if (L?.pantalla > 0 && L.pantalla < total - 1) avisar('Sigues donde lo dejaste'); }, []); // eslint-disable-line
  // Guarda la pantalla exacta; al llegar al final, lo marca como leído.
  useEffect(() => {
    const fin = i >= total - 1; const d = { pantalla: fin ? 0 : i, total, visto: Date.now() };
    if (fin && (!L?.estado || L.estado === 'pendiente')) d.estado = 'leido';
    marcar(id, d); if (C) guardar('cursoPos', { id: `cp:${C.id}`, articuloId: id });
    window.scrollTo(0, 0);
  }, [i]); // eslint-disable-line
  const ir2 = (n) => { const x = Math.max(0, Math.min(total - 1, n)); setDir(x > i ? 1 : -1); setI(x); navigator.vibrate?.(3); };
  const pct = Math.round((i / (total - 1)) * 100);
  const gestos = { onTouchStart: (e) => { toque.current = [e.touches[0].clientX, e.touches[0].clientY]; }, onTouchEnd: (e) => { if (!toque.current) return; const dx = e.changedTouches[0].clientX - toque.current[0]; const dy = e.changedTouches[0].clientY - toque.current[1]; toque.current = null; if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.6 && !e.target.closest('input,.desl,.tira,.graf,.carril')) ir2(i + (dx < 0 ? 1 : -1)); } };
  const guardarResumen = () => { const r = resumir(a); guardar('resumen', { ...(resumen && { id: resumen.id }), articuloId: id, titulo: a.titulo, materia: a.materia, ...r }); avisar(resumen ? 'Resumen actualizado' : 'Resumen guardado en tu biblioteca'); };
  const pon = (e) => { marcar(id, { estado: L?.estado === e ? null : e }); if (L?.estado !== e) avisar({ pendiente: 'Guardado para luego', leido: 'Marcado como leído', aprendido: 'Lo tienes: aprendido', aplicado: 'Aplicado. Eso es lo que cuenta' }[e]); };

  let pantalla;
  if (i === 0) pantalla = <header className="art-h lec-port"><Portada a={a} grande /><span className="lec-m">{M.nombre}</span><h1>{a.titulo}</h1><p>{a.entrada}</p><small>{P.length + 1} pantallas, unos {a.min} min, nivel {NIVELES[a.nivel].toLowerCase()}</small>
    {a.revision === 'pendiente' && <div className="revisa"><p><b>Pendiente de revisar.</b> Lo ha escrito una IA el {fechaCorta(iso(new Date(a.generado)))}.</p><Boton peq onClick={() => { guardar('articulo', { id, estado: 'revisado' }); avisar('Artículo revisado'); }}>Está revisado</Boton></div>}
    {viejo && <div className="revisa"><p><b>Puede estar desactualizado.</b> Tiene más de seis meses.</p></div>}</header>;
  else if (i <= P.length) pantalla = <div className="cuerpo">{P[i - 1].map((b, k) => <Bloque key={k} b={b} refs={a.refs} />)}</div>;
  else if (i === P.length + 1) pantalla = <Ejercicio a={a} />;
  else pantalla = (
    <div className="fin">
      <div className="lec-ok"><span><Icono n="ok" t={30} g={2.6} /></span><h2>Completado</h2><p>{a.titulo}</p></div>
      <button type="button" className="tar lec-res" onClick={guardarResumen}><Icono n="marca" t={20} /><div><b>{resumen ? 'Actualizar el resumen' : 'Guardar un resumen breve'}</b><small>Lo esencial en pocas líneas, en tu biblioteca</small></div></button>
      {resumen && <div className="resu"><ul>{resumen.puntos.map((p) => <li key={p}>{p}</li>)}</ul>{resumen.accion && <p><b>Para aplicar:</b> {resumen.accion}</p>}</div>}
      {sig && <Boton ancho icono="sig" onClick={() => ir(`articulo/${sig.id}/${C.id}`)}>Siguiente lección: {sig.titulo.length > 34 ? `${sig.titulo.slice(0, 32)}…` : sig.titulo}</Boton>}
      {C && !sig && <Boton ancho icono="curso" onClick={() => ir(`curso/${C.id}`)}>Volver al curso</Boton>}
      <Seccion t="¿Dónde lo dejas?"><div className="estados">{Object.entries(ESTADOS_LECTURA).map(([k, l], j) => <button key={k} type="button" aria-pressed={L?.estado === k} onClick={() => pon(k)}><Icono n={['marca', 'libro', 'bombilla', 'diana'][j]} t={21} />{l}</button>)}</div></Seccion>
      <Seccion t="Mis notas"><Nota id={id} ini={L?.nota} /></Seccion>
      <AyudaIA titulo="Explícamelo de otra forma" texto="Más sencillo y con uno de tus negocios como ejemplo." tarea="adaptar" refId={`articulo:${id}`} contexto={() => articuloParaIA(s, a)} />
      <Relaciones de={`articulo:${id}`} tipos={['negocio', 'investigacion', 'idea', 'campana']} />
      <Refs refs={a.refs} />
      <Boton tono="ter" icono="recuperar" onClick={() => ir2(0)}>Volver a empezar</Boton>
    </div>
  );
  const ultima = i === total - 1;
  return (
    <article className={cx('art', 'lec', ['mentalidad', 'lecturas'].includes(M.espacio) && 'mente')} style={{ '--c': M.color }} {...gestos}>
      <div className="lec-top">
        <BotonIcono n="cerrar" l="Salir" onClick={() => volver(atras)} />
        <div className="lec-pro" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Progreso"><i style={{ transform: `scaleX(${i / (total - 1)})` }} /></div>
        <b>{pct} %</b>
        {a.propio ? <Menu ops={[{ i: 'papelera', l: 'Eliminar artículo', peligro: true, on: () => quitar(uno(s, 'articulo', id), { pregunta: 'Se borrará de tu biblioteca.', texto: 'Artículo eliminado', luego: () => ir('aprender') }) }]} /> : <Favorito de={`articulo:${id}`} />}
      </div>
      {C && <p className="lec-cur">{C.titulo}</p>}
      <div key={i} className={cx('lec-p', !reducido() && (dir > 0 ? 'va' : 'viene'))}>{pantalla}</div>
      {!ultima && createPortal(<div className="lec-bar" style={{ '--c': M.color }}>{i > 0 && <BotonIcono n="atras" l="Pantalla anterior" onClick={() => ir2(i - 1)} />}<Boton className="lec-sig" icono={i === 0 ? 'seguir' : 'sig'} onClick={() => ir2(i + 1)}>{i === 0 ? (L?.pantalla ? 'Continuar' : 'Empezar') : i === P.length + 1 ? 'Terminar' : 'Siguiente'}</Boton></div>, document.body)}
    </article>
  );
}
