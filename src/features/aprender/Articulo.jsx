import { useEffect, useRef, useState } from 'react';
import { guardar, uno, useDatos } from '../../data/store.js';
import { ESTADOS_LECTURA } from '../../data/catalogo.js';
import { cx, fechaCorta, hoy, ir, iso, masDias } from '../../lib/util.js';
import { articulo, cursos, lectura, revisados } from '../../content/index.js';
import { MATERIAS, NIVELES } from '../../content/formato.js';
import { Boton, Cabecera, Menu, Seccion, Vacio, useAvisos } from '../../ui/base.jsx';
import { Area } from '../../ui/formulario.jsx';
import { Icono } from '../../ui/Icono.jsx';
import { Favorito, Relaciones, useBorrado } from '../comun/fichas.jsx';
import { AyudaIA } from '../comun/AyudaIA.jsx';
import { articuloParaIA } from '../../ia/contexto.js';
import { Refs } from '../oportunidades/Explorar.jsx';
import { Bloque } from './Bloques.jsx';
import { Portada } from './Portada.jsx';

export const marcar = (id, d) => guardar('lectura', { id: `l:${id}`, articuloId: id, ...d });

function Nota({ id, ini }) {
  const [t, setT] = useState(ini || ''); const ref = useRef(t); const save = useRef(ini || ''); ref.current = t;
  const g = () => { if (ref.current !== save.current) { save.current = ref.current; marcar(id, { nota: ref.current }); } };
  useEffect(() => { const h = setTimeout(g, 800); return () => clearTimeout(h); }, [t]); // eslint-disable-line
  useEffect(() => () => g(), []); // eslint-disable-line
  return <div className="campo"><Area aria-label="Mis notas" value={t} on={setT} ph="¿Qué te llevas de aquí? Se guarda solo." min={2} onBlur={g} /></div>;
}

export function Articulo({ id }) {
  const s = useDatos(); const a = articulo(id, s); const barra = useRef(null); const { avisar } = useAvisos(); const quitar = useBorrado();
  useEffect(() => {
    const f = () => { if (!barra.current) return; const fin = document.querySelector('.fin')?.offsetTop || document.body.scrollHeight; barra.current.style.transform = `scaleX(${Math.min(1, scrollY / Math.max(1, fin - innerHeight * 0.7))})`; };
    addEventListener('scroll', f, { passive: true }); f(); return () => removeEventListener('scroll', f);
  }, [id]);
  if (!a) return <><Cabecera titulo="Artículo" atras="aprender" /><Vacio icono="libro" t="No encuentro este artículo" /></>;
  const M = MATERIAS[a.materia]; const L = lectura(s, id); const mente = M.espacio === 'mentalidad'; const atras = `materia/${a.materia}`;
  const C = cursos(s).find((c) => c.modulos.some((m) => m.articulos.includes(id)) && c.modulos.some((m) => m.articulos.some((x) => lectura(s, x)?.estado)));
  const fila = C ? C.modulos.flatMap((m) => m.articulos).map((x) => articulo(x, s)).filter(Boolean) : revisados(s).filter((x) => x.materia === a.materia); const sig = fila[fila.findIndex((x) => x.id === id) + 1];
  const viejo = a.propio && a.vence && iso(new Date(a.generado)) < masDias(hoy(), -180);
  const pon = (e) => { marcar(id, { estado: L?.estado === e ? null : e }); if (L?.estado !== e) avisar({ pendiente: 'Guardado para luego', leido: 'Marcado como leído', aprendido: 'Lo tienes: aprendido', aplicado: 'Aplicado. Eso es lo que cuenta' }[e]); };
  return (
    <article className={cx('art', mente && 'mente')} style={{ '--c': M.color }}>
      <div className="lee"><i ref={barra} /></div>
      <Cabecera titulo="" atras={atras} acciones={<><Favorito de={`articulo:${id}`} />{a.propio && <Menu ops={[{ i: 'papelera', l: 'Eliminar artículo', peligro: true, on: () => quitar(uno(s, 'articulo', id), { pregunta: 'Se borrará de tu biblioteca.', texto: 'Artículo eliminado', luego: () => ir('aprender') }) }]} />}</>} />
      <header className="art-h"><Portada a={a} grande /><button type="button" onClick={() => ir(atras)}>{M.nombre}</button><h1>{a.titulo}</h1><p>{a.entrada}</p><small>{a.min} min de lectura, nivel {NIVELES[a.nivel].toLowerCase()}</small></header>
      {a.revision === 'pendiente' && <div className="revisa"><p><b>Pendiente de revisar.</b> Lo ha escrito una IA el {fechaCorta(iso(new Date(a.generado)))}. Comprueba los datos antes de darlo por bueno.</p><Boton peq onClick={() => { guardar('articulo', { id, estado: 'revisado' }); avisar('Artículo revisado: ya está en la biblioteca'); }}>Está revisado</Boton></div>}
      {viejo && <div className="revisa"><p><b>Puede estar desactualizado.</b> Usa información actual y tiene más de seis meses.</p><Boton peq tono="sec" onClick={() => ir('redaccion')}>Generar otro</Boton></div>}
      <div className="cuerpo">{a.bloques.map((b, i) => <Bloque key={i} b={b} refs={a.refs} />)}</div>
      <div className="fin">
        <Seccion t="¿Dónde lo dejas?"><div className="estados">{Object.entries(ESTADOS_LECTURA).map(([k, l], i) => <button key={k} type="button" aria-pressed={L?.estado === k} onClick={() => pon(k)}><Icono n={['marca', 'libro', 'bombilla', 'diana'][i]} t={21} />{l}</button>)}</div></Seccion>
        <Seccion t="Mis notas"><Nota key={id} id={id} ini={L?.nota} /></Seccion>
        <Relaciones de={`articulo:${id}`} tipos={['negocio', 'investigacion', 'idea', 'campana']} />
        <AyudaIA titulo="Explícamelo de otra forma" texto="Más sencillo y con uno de tus negocios como ejemplo." tarea="adaptar" refId={`articulo:${id}`} contexto={() => articuloParaIA(s, a)} />
        <Refs refs={a.refs} />
        {sig && <button type="button" className="sigue" style={{ '--c': MATERIAS[sig.materia].color }} onClick={() => { if (!L?.estado || L.estado === 'pendiente') marcar(id, { estado: 'leido' }); ir(`articulo/${sig.id}`); }}><Portada a={sig} /><span><small>{C ? `Sigue en «${C.titulo}»` : 'Siguiente'}</small><b>{sig.titulo}</b></span><Icono n="sig" t={18} /></button>}
      </div>
    </article>
  );
}
