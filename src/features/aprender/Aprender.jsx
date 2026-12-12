import { useMemo, useState } from 'react';
import { lista, uno, useDatos } from '../../data/store.js';
import { ESTADOS_LECTURA, TIPOS_RECURSO } from '../../data/catalogo.js';
import { cambiar, dominio, enlace, hace, ir, norm } from '../../lib/util.js';
import { articulos, cursos, lectura, revisados } from '../../content/index.js';
import { MATERIAS, NIVELES } from '../../content/formato.js';
import { Boton, BotonIcono, Cabecera, Mas, Panel, Progreso, Seccion, Segmentos, Tira, Vacio } from '../../ui/base.jsx';
import { Icono } from '../../ui/Icono.jsx';
import { Favorito, Ficha, Relaciones, esFavorito, resolver, useBorrado } from '../comun/fichas.jsx';
import { Adjuntos } from '../oportunidades/Investigar.jsx';
import { ListaCursos, progresoCurso } from './Cursos.jsx';
import { ListaPractica } from './Practica.jsx';
import { Portada } from './Portada.jsx';

const TABS = [['descubrir', 'Descubrir'], ['practicar', 'Practicar'], ['cursos', 'Cursos'], ['biblioteca', 'Biblioteca']];
export const HECHO = ['leido', 'aprendido', 'aplicado'];
export const MAT_A = Object.entries(MATERIAS).filter(([, m]) => m.espacio === 'aprender');

export function Aprender({ sub }) {
  const tab = TABS.some(([k]) => k === sub) ? sub : 'descubrir'; const V = { descubrir: Descubrir, practicar: ListaPractica, cursos: ListaCursos, biblioteca: Biblioteca }[tab];
  return <><Cabecera titulo="Aprendizaje" acciones={<BotonIcono n="pluma" l="Crear artículos" onClick={() => ir('redaccion')} />} /><Segmentos ops={TABS} v={tab} on={(k) => cambiar(`aprender/${k}`)} /><div key={tab} className="vista"><V /></div></>;
}

export const FilaArticulo = ({ a, s, n }) => { const e = lectura(s, a.id)?.estado; return <button type="button" className="fart" style={{ '--c': MATERIAS[a.materia].color }} onClick={() => ir(`articulo/${a.id}`)}><Portada a={a} /><div><b>{n && `${n}. `}{a.titulo}</b><small>{a.min} min, {NIVELES[a.nivel].toLowerCase()}{a.revision === 'pendiente' && ', sin revisar'}</small></div>{e && <span className={`est ${e}`}><Icono n={e === 'pendiente' ? 'marca' : 'ok'} t={15} g={2.2} /><em>{ESTADOS_LECTURA[e]}</em></span>}</button>; };

const DUR = { 0: 'Cualquier duración', 3: 'Hasta 3 min', 4: 'Hasta 4 min', 9: 'Más de 4 min' };
function Descubrir() {
  const s = useDatos(); const [q, setQ] = useState(''); const [f, setF] = useState({ m: '', n: 0, d: 0, e: '' }); const [ab, setAb] = useState(false); const todos = useMemo(() => revisados(s).filter((a) => MATERIAS[a.materia].espacio === 'aprender'), [s]);
  const filtra = q.trim() || f.m || f.n || f.d || f.e; const nf = [f.m, f.n, f.d, f.e].filter(Boolean).length;
  const l = filtra ? todos.filter((a) => norm(`${a.titulo} ${a.entrada} ${MATERIAS[a.materia].largo}`).includes(norm(q.trim())) && (!f.m || a.materia === f.m) && (!f.n || a.nivel === f.n) && (!f.d || (f.d === 9 ? a.min > 4 : a.min <= f.d)) && (!f.e || (f.e === 'fav' ? esFavorito(s, `articulo:${a.id}`) : f.e === 'nuevo' ? !HECHO.includes(lectura(s, a.id)?.estado) : lectura(s, a.id)?.estado === f.e))) : [];
  const dia = Math.floor(Date.now() / 864e5); const libres = todos.filter((a) => !HECHO.includes(lectura(s, a.id)?.estado)); const dest = libres[(dia * 13) % Math.max(1, libres.length)];
  const enCurso = cursos(s).map((c) => ({ c, p: progresoCurso(s, c) })).filter((x) => x.p > 0 && x.p < 1)[0]; const guard = todos.filter((a) => lectura(s, a.id)?.estado === 'pendiente').slice(0, 6); const pend = articulos(s).filter((a) => a.revision === 'pendiente').length;
  return (
    <>
      <div className="fila-r"><label className="busca"><Icono n="buscar" t={18} /><input type="search" aria-label="Buscar artículos" placeholder={`Buscar en ${todos.length} artículos`} value={q} onChange={(e) => setQ(e.target.value)} /></label><button type="button" className="bi" aria-label="Filtros" aria-pressed={nf > 0} onClick={() => setAb(true)}><Icono n="filtro" t={20} /></button></div>
      {filtra ? <><p className="flojo sep">{l.length === 1 ? '1 artículo' : `${l.length} artículos`}{nf > 0 && <button type="button" className="mas" onClick={() => setF({ m: '', n: 0, d: 0, e: '' })}>Quitar filtros</button>}</p><div className="farts">{l.slice(0, 60).map((a) => <FilaArticulo key={a.id} a={a} s={s} />)}</div>{!l.length && <Vacio icono="libro" t="Nada con esos filtros" accion={<Boton tono="sec" onClick={() => ir('redaccion')}>Crear un artículo sobre esto</Boton>}>Prueba otra palabra.</Vacio>}</> : <>
        {pend > 0 && <button type="button" className="fila hueco sep" onClick={() => ir('redaccion')}><span className="ic"><Icono n="pluma" t={18} /></span><div><b>{pend === 1 ? '1 artículo por revisar' : `${pend} artículos por revisar`}</b><small>Generados con IA</small></div><Icono n="sig" t={16} /></button>}
        {dest && <button type="button" className="dest sep" style={{ '--c': MATERIAS[dest.materia].color }} onClick={() => ir(`articulo/${dest.id}`)}><Portada a={dest} /><div><small>{MATERIAS[dest.materia].nombre}, {dest.min} min</small><b>{dest.titulo}</b><p>{dest.entrada}</p></div></button>}
        {enCurso && <button type="button" className="tar cur-mini sep" onClick={() => ir(`curso/${enCurso.c.id}`)}><span className="ic"><Icono n="curso" t={20} /></span><div><h3>{enCurso.c.titulo}</h3><Progreso v={enCurso.p} /></div><em>{Math.round(enCurso.p * 100)} %</em></button>}
        {guard.length > 0 && <Seccion t="Pendientes" accion={<Mas onClick={() => setF({ ...f, e: 'pendiente' })} />}><div className="carril">{guard.map((a) => <button key={a.id} type="button" className="pieza" style={{ '--c': MATERIAS[a.materia].color }} onClick={() => ir(`articulo/${a.id}`)}><Portada a={a} /><b>{a.titulo}</b></button>)}</div></Seccion>}
        <Seccion t="Materias"><div className="estante">{MAT_A.map(([k, m]) => { const t = todos.filter((a) => a.materia === k); const h = t.filter((a) => HECHO.includes(lectura(s, a.id)?.estado)).length; return <button key={k} type="button" style={{ '--c': m.color }} onClick={() => ir(`materia/${k}`)}><b>{m.nombre}</b><small>{h ? `${h} de ${t.length}` : `${t.length} artículos`}</small>{t[0] && <Portada a={t[(dia + t.length) % t.length]} grande />}<Progreso v={t.length ? h / t.length : 0} color={m.color} /></button>; })}</div></Seccion>
      </>}
      <Panel abierto={ab} cerrar={() => setAb(false)} titulo="Filtrar" pie={<><Boton tono="sec" onClick={() => setF({ m: '', n: 0, d: 0, e: '' })}>Quitar todos</Boton><Boton onClick={() => setAb(false)}>Ver resultados</Boton></>}><div className="form">{[['Estado', 'e', [['nuevo', 'Sin leer'], ...Object.entries(ESTADOS_LECTURA), ['fav', 'Favoritos']], ''], ['Dificultad', 'n', Object.entries(NIVELES).map(([k, v]) => [Number(k), v]), 0], ['Duración', 'd', Object.entries(DUR).slice(1).map(([k, v]) => [Number(k), v]), 0], ['Materia', 'm', MAT_A.map(([k, m]) => [k, m.nombre]), '']].map(([t, k, ops, no]) => <div key={k} className="campo"><span className="c-l">{t}</span><div className="c-ops">{ops.map(([o, n]) => <button key={o} type="button" aria-pressed={f[k] === o} onClick={() => setF({ ...f, [k]: f[k] === o ? no : o })}>{n}</button>)}</div></div>)}</div></Panel>
    </>
  );
}

export function Materia({ id }) {
  const s = useDatos(); const m = MATERIAS[id]; const [niv, setNiv] = useState(0);
  if (!m) return <><Cabecera titulo="Materia" atras="aprender" /><Vacio t="No encuentro esta materia" /></>;
  const l = revisados(s).filter((a) => a.materia === id); const h = l.filter((a) => HECHO.includes(lectura(s, a.id)?.estado)).length; const ver = l.filter((a) => !niv || a.nivel === niv); const nv = [...new Set(l.map((a) => a.nivel))].sort();
  return <div style={{ '--c': m.color }}><Cabecera titulo={m.largo} atras={['mentalidad', 'lecturas'].includes(m.espacio) ? 'mentalidad' : 'aprender'} /><div className="mat-p"><Progreso v={l.length ? h / l.length : 0} color={m.color} /><small>{h} de {l.length} leídos</small></div>{nv.length > 1 && <Tira ops={[[0, 'Todos'], ...nv.map((n) => [n, NIVELES[n]])]} v={niv} on={setNiv} />}<div className="farts sep">{ver.map((a) => <FilaArticulo key={a.id} a={a} s={s} />)}</div></div>;
}

const ICO = { enlace: 'enlace', video: 'play', libro: 'libro', curso: 'curso', documento: 'archivo', nota: 'pluma' };
function Biblioteca() {
  const s = useDatos(); const [f, setF] = useState('todo'); const [form, setForm] = useState(null); const [ver, setVer] = useState(null); const quitar = useBorrado();
  const rec = [...lista(s, 'recurso')].sort((a, b) => b.creado - a.creado); const favs = lista(s, 'favorito').map((x) => resolver(s, x.ref)).filter((x) => x && x.tipo !== 'recurso'); const notas = lista(s, 'lectura').filter((x) => x.nota?.trim()); const resus = [...lista(s, 'resumen')].sort((a, b) => b.editado - a.editado);
  const ops = [['todo', 'Recursos', { n: rec.length }], ...Object.entries(TIPOS_RECURSO).map(([k, n]) => [k, n, { n: rec.filter((r) => r.clase === k).length }]).filter(([, , x]) => x.n), ['resumenes', 'Resúmenes', { n: resus.length }], ['favs', 'Favoritos', { n: favs.length }], ['notas', 'Mis notas', { n: notas.length }]];
  const l = f === 'todo' ? rec : rec.filter((r) => r.clase === f); const [ult, setUlt] = useState(null); const v0 = ver && uno(s, 'recurso', ver); if (v0 && v0 !== ult) setUlt(v0); const x = v0 || ult;
  return (
    <>
      <Tira ops={ops} v={f} on={setF} />
      <div className="sep">
        {f === 'resumenes' ? (resus.length ? <div className="pila">{resus.map((r) => <button key={r.id} type="button" className="tar resu-c" style={{ '--c': MATERIAS[r.materia]?.color }} onClick={() => ir(`articulo/${r.articuloId}`)}><small>{MATERIAS[r.materia]?.nombre}</small><h3>{r.titulo}</h3><ul>{r.puntos.map((p) => <li key={p}>{p}</li>)}</ul>{r.accion && <p><b>Para aplicar:</b> {r.accion}</p>}</button>)}</div> : <Vacio icono="marca" t="Sin resúmenes">Al terminar una lección, toca «Guardar un resumen breve» y lo tendrás aquí para repasarlo en un minuto.</Vacio>) : f === 'favs' ? (favs.length ? <div className="lista">{favs.map((r) => <button key={r.ref} type="button" className="fila" onClick={() => ir(r.ruta)}><span className="ic"><Icono n={r.i} t={18} /></span><div><b>{r.t}</b><small>{r.l}</small></div><Icono n="sig" t={16} /></button>)}</div> : <Vacio icono="estrella" t="Sin favoritos">Toca la estrella en artículos, modelos, investigaciones o simulaciones.</Vacio>)
          : f === 'notas' ? (notas.length ? <div className="pila">{notas.map((n) => { const a = resolver(s, `articulo:${n.articuloId}`); return a && <button key={n.id} type="button" className="tar nota" onClick={() => ir(a.ruta)}><h3>{a.t}</h3><p className="texto">{n.nota}</p></button>; })}</div> : <Vacio icono="pluma" t="Sin notas todavía">Al final de cada artículo puedes escribir lo que te llevas.</Vacio>)
            : l.length ? <div className="lista">{l.map((r) => { const n = uno(s, 'negocio', r.negocioId); return <button key={r.id} type="button" className="fila" onClick={() => setVer(r.id)}><span className="ic"><Icono n={ICO[r.clase]} t={18} /></span><div><b>{r.titulo}</b><small>{[r.autor || (r.url && dominio(r.url)) || TIPOS_RECURSO[r.clase], n?.nombre, hace(r.creado)].filter(Boolean).join(', ')}</small></div><Icono n="sig" t={16} /></button>; })}</div> : <Vacio icono="marca" t="Guarda lo que encuentres fuera">Vídeos, libros, cursos, enlaces, documentos y notas, conectados con tus negocios.</Vacio>}
      </div>
      <Boton className="flota" icono="mas" onClick={() => setForm({})}>Recurso</Boton>
      <Ficha tipo="recurso" abierto={Boolean(form)} cerrar={() => setForm(null)} item={form?.item} />
      {x && <Panel abierto={Boolean(v0) && !form} cerrar={() => setVer(null)} titulo={x.titulo} pie={<><Boton tono="pel" onClick={() => { setVer(null); quitar(x, { texto: 'Recurso eliminado' }); }}>Eliminar</Boton><Boton tono="sec" icono="editar" onClick={() => { setForm({ item: x }); setVer(null); }}>Editar</Boton></>}><div className="pila"><div className="fila-r"><p className="flojo crece">{[TIPOS_RECURSO[x.clase], x.autor].filter(Boolean).join(', ')}</p><Favorito de={`recurso:${x.id}`} /></div>{x.url && <a className="bt bt-pri" href={enlace(x.url)} target="_blank" rel="noopener noreferrer"><Icono n="fuera" t={18} />Abrir {dominio(x.url)}</a>}{x.nota && <p className="texto">{x.nota}</p>}<Adjuntos l={x.adjuntos} /><Relaciones de={`recurso:${x.id}`} tipos={['negocio', 'investigacion', 'articulo', 'idea']} /></div></Panel>}
    </>
  );
}
