import { useState } from 'react';
import { guardar, lista, useDatos } from '../../data/store.js';
import { SIMULADORES } from '../../data/simuladores.js';
import { cx, fechaCorta, fmt, ir, norm } from '../../lib/util.js';
import { MODELOS, articulo, modelo } from '../../content/index.js';
import { CATEGORIAS_MODELO } from '../../content/formato.js';
import { Boton, Cabecera, Panel, Rico, Seccion, Segmentos, Tira, Vacio } from '../../ui/base.jsx';
import { Icono } from '../../ui/Icono.jsx';
import { Favorito, esFavorito } from '../comun/fichas.jsx';

const EJE = { dificultad: 'Dificultad', inversion: 'Inversión', competencia: 'Competencia', escala: 'Escala', rapidez: 'Rapidez' };
const FILT = { todo: ['Todos', () => true], poco: ['Empezar con poco', (m) => m.inversion.min <= 500 && m.perfil.inversion <= 2], rapido: ['Primer ingreso pronto', (m) => m.perfil.rapidez >= 4], escala: ['Crece sin más horas', (m) => m.perfil.escala >= 4], facil: ['Más asequibles', (m) => m.perfil.dificultad <= 2] };

// Huella de cada modelo: cinco ejes en un pentágono. Se reconoce de un vistazo.
export function Huella({ p, color, t = 62, letras }) {
  const ks = Object.keys(EJE); const c = t / 2; const R = letras ? t * 0.31 : c - 3; const pt = (i, r) => { const a = ((i * 72 - 90) * Math.PI) / 180; return [c + Math.cos(a) * r, c + Math.sin(a) * r]; };
  const pol = (f) => ks.map((k, i) => pt(i, f(k)).map((n) => n.toFixed(1)).join(',')).join(' ');
  return <svg width={t} height={t} className="huella" role="img" aria-label={ks.map((k) => `${EJE[k]} ${p[k]} de 5`).join(', ')}>{(letras ? [1, 2, 3, 4, 5] : [5, 2.5]).map((n) => <polygon key={n} points={pol(() => (R * n) / 5)} className="hu-r" />)}<polygon points={pol((k) => (R * p[k]) / 5)} fill={color} fillOpacity=".3" stroke={color} strokeWidth={letras ? 2 : 1.6} strokeLinejoin="round" className="hu-d" style={{ transformOrigin: `${c}px ${c}px` }} />{letras && ks.map((k, i) => { const [x, y] = pt(i, R + 15); return <text key={k} x={x} y={y + (i === 0 ? -2 : 4)} textAnchor={i === 0 ? 'middle' : i < 3 ? 'start' : 'end'} dx={i === 2 ? -14 : i === 3 ? 14 : i === 1 ? -9 : i === 4 ? 9 : 0} dy={i === 2 || i === 3 ? 4 : 0}>{EJE[k]}</text>; })}</svg>;
}

export function Explorar() {
  const s = useDatos(); const [cat, setCat] = useState('todas'); const [f, setF] = useState('todo'); const [q, setQ] = useState(''); const [ab, setAb] = useState(false);
  const l = MODELOS.filter((m) => (cat === 'todas' || (cat === 'fav' ? esFavorito(s, `modelo:${m.id}`) : m.categoria === cat)) && FILT[f][1](m) && norm(`${m.nombre} ${m.resumen}`).includes(norm(q)));
  const favs = lista(s, 'favorito').some((x) => x.ref.startsWith('modelo:'));
  return (
    <>
      <div className="fila-r"><label className="busca"><Icono n="buscar" t={18} /><input type="search" placeholder={`Buscar en ${MODELOS.length} modelos`} aria-label="Buscar modelos" value={q} onChange={(e) => setQ(e.target.value)} /></label><button type="button" className="bi" aria-label="Filtrar" aria-pressed={f !== 'todo'} onClick={() => setAb(true)}><Icono n="filtro" t={20} /></button></div>
      <Tira className="sep" ops={[['todas', 'Todos'], ...(favs ? [['fav', 'Guardados']] : []), ...Object.entries(CATEGORIAS_MODELO).map(([k, c]) => [k, c.corto, { color: c.color }])]} v={cat} on={setCat} />
      {f !== 'todo' && <button type="button" className="quita" onClick={() => setF('todo')}>{FILT[f][0]}<Icono n="cerrar" t={14} /></button>}
      <div className="modelos sep">{l.map((m) => <button key={m.id} type="button" style={{ '--c': CATEGORIAS_MODELO[m.categoria].color }} onClick={() => ir(`modelo/${m.id}`)}><Huella p={m.perfil} color={CATEGORIAS_MODELO[m.categoria].color} /><div><b>{m.nombre}</b><p>{m.resumen}</p><small>Desde unos {fmt(m.inversion.min, '€')}</small></div></button>)}{!l.length && <Vacio icono="lupa" t="Ningún modelo coincide">Prueba con otra palabra o quita los filtros.</Vacio>}</div>
      <Panel abierto={ab} cerrar={() => setAb(false)} titulo="¿Qué buscas?"><div className="menu">{Object.entries(FILT).map(([k, [n]]) => <button key={k} type="button" onClick={() => { setF(k); setAb(false); }}><Icono n={f === k ? 'ok' : 'orbita'} t={20} />{n}</button>)}</div></Panel>
    </>
  );
}

export const Refs = ({ refs }) => (refs?.length ? <Seccion t="Fuentes" className="refs"><ol>{refs.map((r, i) => <li key={i}><a href={r.url} target="_blank" rel="noopener noreferrer">{r.t}</a><small>Consultada el {fechaCorta(r.fecha)}</small></li>)}</ol></Seccion> : null);
const V = [['idea', 'La idea'], ['numeros', 'Números'], ['riesgos', 'Realidad']];
export function Modelo({ id }) {
  const s = useDatos(); const m = modelo(id); const [v, setV] = useState('idea');
  if (!m) return <><Cabecera titulo="Modelo" atras="oportunidades" /><Vacio t="No encuentro este modelo" /></>;
  const C = CATEGORIAS_MODELO[m.categoria]; const ya = lista(s, 'investigacion').find((i) => i.modeloId === id); const max = Math.max(...MODELOS.map((x) => x.inversion.max)); const px = (n) => Math.sqrt(n / max) * 100;
  const investigar = () => { if (ya) { ir(`investigacion/${ya.id}`); return; } const i = guardar('investigacion', { titulo: m.nombre, sector: m.categoria, idea: m.resumen, modeloId: id, enlaces: [] }); guardar('vinculo', { a: `modelo:${id}`, b: `investigacion:${i.id}` }); ir(`investigacion/${i.id}`); };
  return (
    <div className="modelo" style={{ '--c': C.color }}>
      <Cabecera titulo="" atras="oportunidades" acciones={<Favorito de={`modelo:${id}`} />} />
      <div className="mod-h"><small>{C.nombre}</small><h1>{m.nombre}</h1><p>{m.resumen}</p></div>
      <Segmentos ops={V} v={v} on={setV} />
      <div key={v} className="vista">
        {v === 'idea' && <>
          <p className="texto"><Rico t={m.que} /></p>
          <Seccion t="Cómo funciona"><ol className="via">{m.como.map(([t, d]) => <li key={t}><b>{t}</b><p>{d}</p></li>)}</ol></Seccion>
          <Seccion t="Quién paga"><ul className="puntos">{m.clientes.map((x) => <li key={x}>{x}</li>)}</ul></Seccion>
          <Seccion t="Ejemplos reales"><div className="pila">{m.ejemplos.map((e) => <a key={e.nombre} className="tar ejem" href={m.refs[e.ref].url} target="_blank" rel="noopener noreferrer"><h3>{e.nombre}<Icono n="fuera" t={15} /></h3><p>{e.detalle}</p></a>)}</div></Seccion>
        </>}
        {v === 'numeros' && <>
          <div className="tar"><span className="flojo">Inversión orientativa para empezar en pequeño</span><strong className="gorda">{fmt(m.inversion.min, '€')} a {fmt(m.inversion.max, '€')}</strong><div className="rango"><i style={{ left: `${px(m.inversion.min)}%`, width: `${Math.max(3, px(m.inversion.max) - px(m.inversion.min))}%` }} /></div><p className="flojo">{m.inversion.nota}</p></div>
          <Seccion t="De dónde salen los ingresos"><dl className="defs">{m.ingresos.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl></Seccion>
          <Seccion t="Costes principales"><div className="lista">{m.costes.map(([t, k, d]) => <div key={t} className="fila"><div><b>{t}</b><small>{d}</small></div><span className={cx('tipo', k)}>{k === 'inicial' ? 'Al empezar' : k === 'fijo' ? 'Fijo' : 'Variable'}</span></div>)}</div></Seccion>
          {m.simulador && <Boton tono="sec" ancho icono="matraz" className="sep" onClick={() => ir(`simulador/nuevo-${m.simulador}`)}>Simular con mis números</Boton>}
          <p className="flojo sep">Son estimaciones propias para orientarte, no presupuestos ni promesas. Tus cifras dependerán de tu caso.</p>
        </>}
        {v === 'riesgos' && <>
          <div className="tar cen"><Huella p={m.perfil} color={C.color} t={270} letras /><p className="flojo">Valoración propia de 1 a 5. En escala y rapidez, más es mejor; en las otras tres, más es peor.</p></div>
          <div className="sec caras"><div className="pro"><h2>A favor</h2><ul>{m.ventajas.map((x) => <li key={x}><Icono n="ok" t={17} g={2.2} />{x}</li>)}</ul></div><div className="con"><h2>En contra</h2><ul>{m.riesgos.map((x) => <li key={x}><Icono n="alerta" t={17} />{x}</li>)}</ul></div></div>
          <Seccion t="Competencia"><p className="texto">{m.competencia}</p></Seccion><Seccion t="Posibilidades de crecer"><p className="texto">{m.crecimiento}</p></Seccion>
        </>}
        <div className="paso1"><small>La prueba más barata</small><p>{m.primerPaso}</p><Boton ancho icono="lupa" onClick={investigar}>{ya ? 'Seguir mi investigación' : 'Investigar este modelo'}</Boton></div>
        <Seccion t="Para entenderlo mejor"><div className="lista">{m.articulos.map((a) => articulo(a, s)).filter(Boolean).map((a) => <button key={a.id} type="button" className="fila" onClick={() => ir(`articulo/${a.id}`)}><span className="ic"><Icono n="libro" t={18} /></span><div><b>{a.titulo}</b><small>{a.min} min</small></div><Icono n="sig" t={16} /></button>)}</div></Seccion>
        <Refs refs={m.refs} />
        {SIMULADORES[m.simulador] && v !== 'numeros' && <Boton tono="ter" icono="matraz" onClick={() => ir(`simulador/nuevo-${m.simulador}`)}>Simular con mis números</Boton>}
      </div>
    </div>
  );
}
