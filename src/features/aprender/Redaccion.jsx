import { useEffect, useRef, useState } from 'react';
import { guardar, lista, useDatos } from '../../data/store.js';
import { hace, ir, norm } from '../../lib/util.js';
import { articulo, articulos, cursos, revisados } from '../../content/index.js';
import { MATERIAS, NIVELES } from '../../content/formato.js';
import { hayIA, pedir } from '../../ia/cliente.js';
import { aceptarArticulo, aceptarCurso, peticionArticulo, peticionCurso } from '../../ia/prompts.js';
import { Boton, Cabecera, Seccion, Segmentos, useAvisos } from '../../ui/base.jsx';
import { Area, Campo } from '../../ui/formulario.jsx';
import { Icono } from '../../ui/Icono.jsx';
import { copiar } from '../comun/AyudaIA.jsx';

const ETAPAS = ['Preparando el encargo', 'Escribiendo el artículo', 'Dibujando los esquemas', 'Repasando'];
// Mesa de redacción: crear artículos y minicursos, con la IA conectada o con cualquier otra copiando y pegando.
export function Redaccion({ sub }) {
  const s = useDatos(); const [que, setQue] = useState('articulo'); const [v, setV] = useState({ tema: sub || '', materia: 'fundamentos', nivel: '1', actual: false }); const [est, setEst] = useState({}); const [pega, setPega] = useState(''); const [verPega, setVerPega] = useState(false); const ctl = useRef(null); const { avisar, confirmar } = useAvisos(); const con = hayIA(); const pon = (k, x) => setV((a) => ({ ...a, [k]: x }));
  useEffect(() => () => ctl.current?.abort(), []);
  const todos = articulos(s); const usados = new Set([...todos, ...cursos(s)].map((a) => a.id)); const pend = lista(s, 'articulo').filter((a) => a.estado === 'pendiente').sort((a, b) => b.creado - a.creado); const hechos = lista(s, 'articulo').filter((a) => a.estado === 'revisado').sort((a, b) => b.creado - a.creado);
  const palabras = norm(v.tema).split(/\W+/).filter((p) => p.length > 4); const parecido = palabras.length > 0 && revisados(s).find((a) => palabras.every((p) => norm(a.titulo).includes(p)));
  const peticion = () => (que === 'articulo' ? peticionArticulo({ ...v, nivel: Number(v.nivel) }, todos.filter((a) => a.materia === v.materia).map((a) => a.titulo)) : peticionCurso(v.tema, revisados(s).filter((a) => MATERIAS[a.materia].espacio === 'aprender')));
  const entra = (t, r) => {
    if (que === 'articulo') { const { x, quitados, quitadas } = aceptarArticulo(t, { usados, fuentes: r?.fuentes, materia: v.materia, nivel: Number(v.nivel) }); guardar('articulo', { id: x.id, titulo: x.titulo, contenido: x, estado: 'pendiente', via: r ? r.modelo : 'manual', vence: v.actual || x.refs.length > 0 }); avisar(quitadas ? 'Guardado. He quitado fuentes que no pude comprobar' : quitados ? 'Guardado, sin algún bloque que venía mal' : 'Artículo guardado, pendiente de revisar'); ir(`articulo/${x.id}`); } else { const c = aceptarCurso(t, (id) => Boolean(articulo(id, s)), usados); guardar('curso', { id: c.id, titulo: c.titulo, contenido: c }); avisar('Minicurso creado'); ir(`curso/${c.id}`); }
  };
  const lanzar = async () => {
    if (!v.tema.trim()) { setEst({ mal: 'Escribe primero el tema.' }); return; }
    if (parecido && que === 'articulo' && !await confirmar({ titulo: 'Ya hay uno parecido', texto: `En la biblioteca está «${parecido.titulo}». ¿Quieres generar otro igualmente?`, si: 'Generar' })) return;
    ctl.current = new AbortController(); setEst({ va: true, n: 0 });
    try { const p = peticion(); const r = await pedir(`${que}:${norm(v.tema)}`, { ...p, senal: ctl.current.signal, alEscribir: (t) => setEst({ va: true, n: t.length }) }); entra(r.texto, r); setEst({}); } catch (e) { setEst(e.cancelado ? {} : { mal: e.message }); }
  };
  const etapa = !est.n ? 0 : est.n < 2500 ? 1 : est.n < 5500 ? 2 : 3;
  return (
    <>
      <Cabecera titulo="Mesa de redacción" sub="Amplía tu biblioteca con IA" atras="aprender" />
      {est.va ? <div className="tar redacta" aria-live="polite"><div className="hoja" aria-hidden="true">{Array.from({ length: 7 }, (_, i) => <i key={i} style={{ width: `${[60, 92, 84, 100, 70, 88, 46][i]}%` }} className={est.n > i * 900 ? 'on' : ''} />)}</div><h3>{ETAPAS[etapa]}…</h3><p className="flojo">{v.actual ? 'Con búsquedas puede tardar un par de minutos.' : 'Suele tardar menos de un minuto.'} No cierres esta pantalla.</p><Boton tono="sec" peq onClick={() => ctl.current?.abort()}>Cancelar</Boton></div> : <>
        <Segmentos ops={[['articulo', 'Artículo'], ['curso', 'Minicurso']]} v={que} on={setQue} />
        <div className="form sep">
          <Campo c={{ k: 'tema', l: que === 'articulo' ? '¿Sobre qué quieres aprender?' : '¿Qué quieres dominar?', t: 'area', ph: que === 'articulo' ? 'Cómo calcular el precio de una suscripción' : 'Lanzar una app con poco presupuesto' }} v={v} pon={pon} />
          {que === 'articulo' && <><Campo c={{ k: 'materia', l: 'Materia', t: 'lista', req: true, ops: Object.entries(MATERIAS).filter(([k]) => k !== 'historias').map(([k, m]) => [k, m.largo]) }} v={v} pon={pon} /><Campo c={{ k: 'nivel', l: 'Nivel', t: 'opciones', req: true, ops: Object.entries(NIVELES) }} v={v} pon={pon} /><Campo c={{ k: 'actual', l: 'Necesita información actual', t: 'si', ayuda: 'Busca en internet y guarda las fuentes con su fecha' }} v={v} pon={pon} /></>}
          {que === 'curso' && <p className="flojo">Ordena artículos de tu biblioteca en módulos con ejercicios y te dice qué temas faltan por escribir.</p>}
        </div>
        {parecido && que === 'articulo' && <button type="button" className="fila hueco sep" onClick={() => ir(`articulo/${parecido.id}`)}><span className="ic"><Icono n="libro" t={18} /></span><div><b>{parecido.titulo}</b><small>Ya está en tu biblioteca</small></div><Icono n="sig" t={16} /></button>}
        {est.mal && <p className="error sep" role="alert">{est.mal}</p>}
        {con ? <Boton ancho icono="chispa" className="sep" onClick={lanzar}>Generar</Boton> : <div className="tar sep"><h3>Sin IA conectada también funciona</h3><ol className="puntos num"><li>Copia el encargo.</li><li>Pégalo en el asistente que uses.</li><li>Trae aquí su respuesta completa.</li></ol><Boton ancho icono="copiar" className="sep" onClick={() => { if (!v.tema.trim()) { setEst({ mal: 'Escribe primero el tema.' }); return; } const p = peticion(); setEst({}); setVerPega(true); copiar(`${p.sistema}\n\n${p.mensaje}`, avisar); }}>Copiar encargo</Boton><button type="button" className="mas" onClick={() => ir('ajustes')}>Prefiero conectar la IA</button></div>}
        {(verPega || !con) && <div className="campo sep"><label className="c-l" htmlFor="pg">Respuesta del asistente</label><Area id="pg" value={pega} on={setPega} ph="Pega aquí el texto que empieza por {" min={2} /><Boton tono="sec" disabled={!pega.trim()} onClick={() => { try { entra(pega); setPega(''); } catch (e) { setEst({ mal: e.message }); window.scrollTo({ top: 200, behavior: 'smooth' }); } }}>Añadir a la biblioteca</Boton></div>}
      </>}
      {pend.length > 0 && <Seccion t="Pendientes de revisar"><div className="lista">{pend.map((a) => <button key={a.id} type="button" className="fila" onClick={() => ir(`articulo/${a.id}`)}><span className="ic" style={{ '--c': 'var(--ojo)' }}><Icono n="pluma" t={18} /></span><div><b>{a.titulo}</b><small>{MATERIAS[a.contenido.materia].nombre}, {hace(a.creado)}</small></div><Icono n="sig" t={16} /></button>)}</div></Seccion>}
      {hechos.length > 0 && <Seccion t="Revisados"><div className="lista">{hechos.map((a) => <button key={a.id} type="button" className="fila" onClick={() => ir(`articulo/${a.id}`)}><span className="ic" style={{ '--c': 'var(--bien)' }}><Icono n="ok" t={18} /></span><div><b>{a.titulo}</b><small>{MATERIAS[a.contenido.materia].nombre}</small></div><Icono n="sig" t={16} /></button>)}</div></Seccion>}
    </>
  );
}
