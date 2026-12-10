import { useState } from 'react';
import { guardar, lista, uno, useDatos } from '../../data/store.js';
import { CLASES_IDEA, ESTADOS_IDEA, SECTORES } from '../../data/catalogo.js';
import { cx, hace, ir } from '../../lib/util.js';
import { BotonIcono, Panel, Tira, Vacio, useAvisos } from '../../ui/base.jsx';
import { Icono } from '../../ui/Icono.jsx';
import { Enlaces, Ficha, Relaciones, useBorrado } from '../comun/fichas.jsx';
import { AyudaIA } from '../comun/AyudaIA.jsx';

// Anotar una idea en una línea, sin abrir ningún formulario.
export function Rapida({ base, ph = 'Apunta una idea…' }) {
  const [t, setT] = useState(''); const { avisar } = useAvisos();
  const ok = (e) => { e.preventDefault(); if (!t.trim()) return; guardar('idea', { titulo: t.trim().slice(0, 160), estado: 'nueva', ...base }); setT(''); avisar('Idea guardada'); };
  return <form className="rapida" onSubmit={ok}><Icono n="bombilla" t={20} /><input aria-label="Nueva idea" value={t} onChange={(e) => setT(e.target.value)} placeholder={ph} enterKeyHint="done" maxLength={160} /><button type="submit" aria-label="Guardar idea" disabled={!t.trim()}><Icono n="mas" t={20} g={2.2} /></button></form>;
}
export function TarjetaIdea({ i, abrir }) {
  const et = i.negocioId ? CLASES_IDEA[i.clase] : SECTORES[i.sector];
  return <div className={cx('idea', i.estado)}><button type="button" onClick={() => abrir(i.id)}><b>{i.titulo}</b>{i.descripcion && <p>{i.descripcion}</p>}<small>{[et, i.estado !== 'nueva' && i.estado !== 'interesante' && ESTADOS_IDEA[i.estado], hace(i.creado)].filter(Boolean).join(', ')}</small></button>{['nueva', 'interesante'].includes(i.estado) && <button type="button" className="idea-e" aria-label="Marcar como interesante" aria-pressed={i.estado === 'interesante'} onClick={() => guardar('idea', { ...i, estado: i.estado === 'interesante' ? 'nueva' : 'interesante' })}><Icono n="estrella" t={20} lleno={i.estado === 'interesante'} /></button>}</div>;
}

export function DetalleIdea({ id, cerrar }) {
  const s = useDatos(); const x0 = id && uno(s, 'idea', id); const [ult, setUlt] = useState(null); if (x0 && x0 !== ult) setUlt(x0); const x = x0 || ult; const [ed, setEd] = useState(false); const [neg, setNeg] = useState(false); const quitar = useBorrado(); const { avisar } = useAvisos();
  if (!x) return null;
  const n = x.negocioId && uno(s, 'negocio', x.negocioId); const inv = x.investigacionId && uno(s, 'investigacion', x.investigacionId); const creado = x.creadoId && uno(s, 'negocio', x.creadoId);
  const investigar = () => { const v = guardar('investigacion', { titulo: x.titulo, idea: x.descripcion || '', sector: x.sector || '', enlaces: x.enlaces || [], ideaId: x.id }); guardar('idea', { ...x, estado: 'investigada', investigacionId: v.id }); guardar('vinculo', { a: `idea:${x.id}`, b: `investigacion:${v.id}` }); cerrar(); ir(`investigacion/${v.id}`); };
  return (
    <>
      <Panel abierto={Boolean(x0) && !ed && !neg} cerrar={cerrar} titulo={x.titulo}>
        <div className="pila">
          {x.descripcion && <p className="texto">{x.descripcion}</p>}<Enlaces l={x.enlaces} />
          <p className="flojo">{[ESTADOS_IDEA[x.estado], n && `Para ${n.nombre}`, CLASES_IDEA[x.clase] || SECTORES[x.sector], hace(x.creado)].filter(Boolean).join(', ')}</p>
          <div className="menu hueco">
            {inv ? <button type="button" onClick={() => ir(`investigacion/${inv.id}`)}><Icono n="lupa" t={20} />Ver la investigación</button> : <button type="button" onClick={investigar}><Icono n="lupa" t={20} />Pasar a investigación</button>}
            {creado ? <button type="button" onClick={() => ir(`negocio/${creado.id}`)}><Icono n="orbita" t={20} />Ver el negocio</button> : !n && <button type="button" onClick={() => setNeg(true)}><Icono n="orbita" t={20} />Convertir en negocio</button>}
            <button type="button" onClick={() => setEd(true)}><Icono n="editar" t={20} />Editar</button>
            {x.estado === 'descartada' ? <button type="button" onClick={() => { guardar('idea', { ...x, estado: 'nueva' }); avisar('Idea recuperada'); }}><Icono n="recuperar" t={20} />Recuperar</button> : <button type="button" onClick={() => { guardar('idea', { ...x, estado: 'descartada' }); cerrar(); avisar('Descartada. Sigue en el historial de ideas'); }}><Icono n="archivar" t={20} />Descartar sin perderla</button>}
            <button type="button" className="pel" onClick={() => { cerrar(); quitar(x, { texto: 'Idea eliminada' }); }}><Icono n="papelera" t={20} />Eliminar</button>
          </div>
          <AyudaIA titulo="Desarrollar con IA" texto="Ángulos, riesgos y la prueba más barata." tarea="idea" refId={`idea:${x.id}`} contexto={() => `Idea: ${x.titulo}\n${x.descripcion || ''}\n${n ? `Es para su negocio «${n.nombre}»: ${n.descripcion || ''}` : ''}`} />
          <Relaciones de={`idea:${x.id}`} tipos={['negocio', 'campana', 'articulo', 'investigacion', 'modelo']} />
        </div>
      </Panel>
      <Ficha tipo="idea" abierto={ed} cerrar={() => setEd(false)} item={x} />
      <Ficha tipo="negocio" abierto={neg} cerrar={() => setNeg(false)} base={{ nombre: x.titulo.slice(0, 60), descripcion: x.descripcion, estado: 'idea', ideaId: x.id }} luego={(v) => { guardar('idea', { ...x, estado: 'negocio', creadoId: v.id }); guardar('vinculo', { a: `idea:${x.id}`, b: `negocio:${v.id}` }); cerrar(); ir(`negocio/${v.id}`); }} />
    </>
  );
}

export function Ideas({ n, s }) {
  const [ver, setVer] = useState(null); const [f, setF] = useState('todas'); const [form, setForm] = useState(false);
  const todas = lista(s, 'idea').filter((i) => i.negocioId === n.id).sort((a, b) => Number(b.estado === 'interesante') - Number(a.estado === 'interesante') || b.creado - a.creado);
  const vivas = todas.filter((i) => i.estado !== 'descartada'); const clases = Object.entries(CLASES_IDEA).filter(([k]) => vivas.some((i) => i.clase === k)); const desc = todas.length - vivas.length;
  const l = f === 'descartadas' ? todas.filter((i) => i.estado === 'descartada') : f === 'todas' ? vivas : vivas.filter((i) => i.clase === f);
  return (
    <>
      <div className="fila-r"><Rapida base={{ negocioId: n.id }} ph={`Idea para ${n.nombre}…`} /><BotonIcono n="editar" l="Idea con detalles" onClick={() => setForm(true)} /></div>
      {(clases.length > 0 || desc > 0) && <Tira className="sep" ops={[['todas', 'Todas'], ...clases, ...(desc ? [['descartadas', 'Descartadas']] : [])]} v={f} on={setF} />}
      <div className="pila sep">{l.map((i) => <TarjetaIdea key={i.id} i={i} abrir={setVer} />)}{!l.length && <Vacio icono="bombilla" t="Sin ideas guardadas">Nuevas funciones, campañas, públicos, productos… Escríbelas arriba en cuanto aparezcan.</Vacio>}</div>
      <DetalleIdea id={ver} cerrar={() => setVer(null)} />
      <Ficha tipo="idea" abierto={form} cerrar={() => setForm(false)} base={{ negocioId: n.id }} />
    </>
  );
}
