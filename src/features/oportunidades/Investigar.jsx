import { useEffect, useRef, useState } from 'react';
import { datos, guardar, leerArchivo, uno, useDatos } from '../../data/store.js';
import { PASOS_INVESTIGACION, SECTORES } from '../../data/catalogo.js';
import { cx, entregar, hace, ir } from '../../lib/util.js';
import { Boton, Cabecera, Menu, Panel, Progreso, Seccion, Vacio, useAvisos } from '../../ui/base.jsx';
import { Area, Campo } from '../../ui/formulario.jsx';
import { Icono } from '../../ui/Icono.jsx';
import { Favorito, Ficha, Relaciones, useBorrado } from '../comun/fichas.jsx';
import { AyudaIA } from '../comun/AyudaIA.jsx';
import { exportarInvestigacion } from '../comun/exportar.js';
import { investigacionParaIA } from '../../ia/contexto.js';
import { avance } from './Oportunidades.jsx';

// Se guarda solo: al parar de escribir y al salir del campo.
function Paso({ i, p, n, abierto, abrir }) {
  const [t, setT] = useState(i[p.k] || ''); const ref = useRef({}); ref.current = { i, t };
  const save = () => { const { i: x, t: y } = ref.current; if (uno(datos(), 'investigacion', x.id) && (x[p.k] || '') !== y) guardar('investigacion', { id: x.id, [p.k]: y }); };
  useEffect(() => { const h = setTimeout(save, 900); return () => clearTimeout(h); }, [t]); // eslint-disable-line
  useEffect(() => () => save(), []); // eslint-disable-line
  const ok = Boolean(t.trim());
  return (
    <li className={cx('paso', ok && 'ok', abierto && 'on')}>
      <button type="button" aria-expanded={abierto} onClick={() => abrir(abierto ? null : p.k)}><i>{ok ? <Icono n="ok" t={15} g={2.6} /> : n}</i><span><b>{p.l}</b>{!abierto && ok && <small>{t}</small>}</span><Icono n="abajo" t={17} /></button>
      {abierto && <div className="campo"><Area aria-label={p.l} value={t} on={setT} ph={p.ph} min={3} onBlur={save} /></div>}
    </li>
  );
}

export function Adjuntos({ l = [] }) {
  const [ver, setVer] = useState(null); const { avisar } = useAvisos();
  const abrir = async (a) => { try { const f = await leerArchivo(a.id); if (!f) throw new Error(); if (f.mime.startsWith('image/')) setVer(f); else { const b = await (await fetch(f.data)).blob(); await entregar(f.nombre, b, f.mime); } } catch { avisar('No se ha podido abrir el archivo', { mal: true }); } };
  return <>{l.length > 0 && <div className="rels">{l.map((a) => <span key={a.id}><button type="button" onClick={() => abrir(a)}><Icono n={a.mime?.startsWith('image/') ? 'foto' : 'archivo'} t={16} /><span>{a.nombre}</span></button></span>)}</div>}<Panel abierto={Boolean(ver)} cerrar={() => setVer(null)} titulo={ver?.nombre || ''}>{ver && <img className="foto" src={ver.data} alt={ver.nombre} />}</Panel></>;
}

export function Investigacion({ id }) {
  const s = useDatos(); const i = uno(s, 'investigacion', id); const [ab, setAb] = useState(() => PASOS_INVESTIGACION.find((p) => !i?.[p.k]?.trim())?.k || null); const [ed, setEd] = useState(false); const [neg, setNeg] = useState(false); const [mat, setMat] = useState(false); const [ocu, setOcu] = useState(false); const quitar = useBorrado(); const { avisar } = useAvisos();
  if (!i) return <><Cabecera titulo="Investigación" atras="oportunidades/investigar" /><Vacio t="Esta investigación ya no existe" /></>;
  const n = i.negocioId && uno(s, 'negocio', i.negocioId); const pct = avance(i); const pon = (k, v) => guardar('investigacion', { id, [k]: v });
  return (
    <>
      <Cabecera titulo={i.titulo} sub={[SECTORES[i.sector], `editada ${hace(i.editado)}`].filter(Boolean).join(', ')} atras="oportunidades/investigar" acciones={<><Favorito de={`investigacion:${id}`} /><Menu ops={[{ i: 'editar', l: 'Editar título e idea', on: () => setEd(true) }, { i: 'compartir', l: 'Exportar investigación', on: () => exportarInvestigacion(s, i) }, { i: 'papelera', l: 'Eliminar', peligro: true, on: () => quitar(i, { pregunta: 'Se borrarán la investigación y sus respuestas.', texto: 'Investigación eliminada', luego: () => ir('oportunidades/investigar') }) }]} /></>} />
      <Progreso v={pct} />
      {i.idea && <p className="texto sep">{i.idea}</p>}
      <ol className="pasos-i sep">{PASOS_INVESTIGACION.map((p, k) => <Paso key={p.k} i={i} p={p} n={k + 1} abierto={ab === p.k} abrir={setAb} />)}</ol>
      <div className="paso1"><small>{n ? 'Ya está en marcha' : pct >= 0.6 ? 'Tienes base para decidir' : 'Cuando lo veas claro'}</small><p>{n ? `Esta investigación dio lugar a «${n.nombre}».` : 'Conviértela en un negocio y se copiarán el público, el modelo y las notas.'}</p><Boton ancho icono="orbita" onClick={() => (n ? ir(`negocio/${n.id}`) : setNeg(true))}>{n ? 'Abrir el negocio' : 'Convertir en negocio'}</Boton></div>
      <AyudaIA titulo="Investigar con IA" texto="Busca competidores, precios y señales de demanda, con fuentes." tarea="investigar" refId={`investigacion:${id}`} contexto={() => investigacionParaIA(i)} />
      {pct >= 0.4 && <AyudaIA titulo="Resumir lo que llevo" texto="Una página con lo esencial y lo que falta por saber." tarea="resumen" refId={`resumen:${id}`} contexto={() => investigacionParaIA(i)} />}
      <Seccion t="Material" accion={<button type="button" className="mas" onClick={() => setMat(true)}>Añadir o quitar</button>}>
        {i.enlaces?.length > 0 && <div className="rels">{i.enlaces.map((u) => <span key={u}><a href={u} target="_blank" rel="noopener noreferrer"><Icono n="fuera" t={15} /><span>{u.replace(/^https?:\/\/(www\.)?/, '')}</span></a></span>)}</div>}<Adjuntos l={i.adjuntos} />
        {i.notas && <p className="texto sep">{i.notas}</p>}{!i.enlaces?.length && !i.adjuntos?.length && !i.notas && <p className="flojo">Enlaces, fotos, documentos y notas sueltas.</p>}
      </Seccion>
      <Relaciones de={`investigacion:${id}`} tipos={['articulo', 'modelo', 'idea', 'negocio', 'simulacion', 'recurso']} />
      <Panel abierto={mat} cerrar={() => setMat(false)} titulo="Material" pie={<Boton disabled={ocu} onClick={() => setMat(false)}>{ocu ? 'Cargando…' : 'Listo'}</Boton>}><div className="form">{[{ k: 'enlaces', l: 'Enlaces', t: 'enlaces' }, { k: 'adjuntos', l: 'Fotos y documentos', t: 'adjuntos' }, { k: 'notas', l: 'Notas', t: 'area' }].map((c) => <Campo key={c.k} c={c} v={{ enlaces: i.enlaces || [], adjuntos: i.adjuntos || [], notas: i.notas || '' }} pon={pon} setOcupado={setOcu} />)}</div></Panel>
      <Ficha tipo="investigacion" abierto={ed} cerrar={() => setEd(false)} item={i} />
      <Ficha tipo="negocio" abierto={neg} cerrar={() => setNeg(false)} base={{ nombre: i.titulo.slice(0, 60), descripcion: i.idea, estado: 'investigacion', publico: i.publico, modelo: i.monetizacion, propuesta: i.problema, notas: i.conclusiones, categoria: { comercio: 'ecommerce', tecnologia: 'saas', contenido: 'youtube', marcas: 'ropa', fisicos: 'fisico', servicios: 'servicios' }[i.sector] || 'otro' }} luego={(x) => { guardar('investigacion', { id, negocioId: x.id }); guardar('vinculo', { a: `investigacion:${id}`, b: `negocio:${x.id}` }); if (i.ideaId && uno(s, 'idea', i.ideaId)) guardar('idea', { id: i.ideaId, estado: 'negocio', creadoId: x.id }); avisar('Ya está en tu cartera'); ir(`negocio/${x.id}`); }} />
    </>
  );
}
