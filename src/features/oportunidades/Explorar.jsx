import { useState } from 'react';
import { guardar, lista, useDatos } from '../../data/store.js';
import { SIMULADORES } from '../../data/simuladores.js';
import { cx, fechaCorta, fmt, ir, norm } from '../../lib/util.js';
import { MODELOS, articulo, modelo } from '../../content/index.js';
import { CATEGORIAS_MODELO } from '../../content/formato.js';
import { Boton, Cabecera, Panel, Rico, Seccion, Segmentos, Tira, Vacio } from '../../ui/base.jsx';
import { Icono } from '../../ui/Icono.jsx';
import { Favorito, esFavorito } from '../comun/fichas.jsx';
import { Bloque } from '../aprender/Bloques.jsx';
import { Reparto } from '../../ui/graficos.jsx';
import { Deslizador } from '../../ui/formulario.jsx';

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
const V = [['dentro', 'Por dentro'], ['variantes', 'Variantes'], ['cuentas', 'Cuentas'], ['realidad', 'Realidad']];

// Las cuentas de una venta: lo que se cobra, en qué se va y lo que queda. El precio se puede mover.
function Cuentas({ c, color }) {
  const [p, setP] = useState(c.precio); const costes = c.partes.reduce((t, x) => t + x[1], 0); const queda = p - costes; const pct = p > 0 ? (queda / p) * 100 : 0;
  const partes = [...c.partes.map(([l, v]) => ({ l, v })), ...(queda > 0 ? [{ l: 'Te queda', v: queda, color: 'var(--bien)' }] : [])];
  return (
    <div className="cuentas">
      <h3>{c.t}</h3>
      <div className="cue-h"><div><small>Cobras</small><b>{fmt(p, '€')}</b></div><div><small>Costes</small><b>{fmt(costes, '€')}</b></div><div><small>Te queda</small><b className={queda < 0 ? 'mal' : 'bien'}>{fmt(queda, '€')}</b><em>{Math.round(pct)} %</em></div></div>
      <Reparto partes={partes} />
      <Deslizador l="Prueba otro precio (los costes se mantienen)" v={p} min={Math.max(1, Math.round(c.precio * 0.4))} max={Math.round(c.precio * 2)} paso={c.precio > 200 ? 10 : c.precio > 40 ? 1 : 0.5} u="€" on={setP} />
      {queda > 0 ? <p className="cue-n">Para ganar <b>1.000 € al mes</b> necesitas unas <b>{Math.ceil(1000 / queda)} ventas</b> como esta, antes de gastos fijos e impuestos.</p> : <p className="cue-n mal">A este precio pierdes {fmt(-queda, '€')} en cada venta.</p>}
      <p className="flojo">{c.nota}</p>
          </div>
  );
}

export function Modelo({ id }) {
  const s = useDatos(); const m = modelo(id); const [v, setV] = useState('dentro'); const [va, setVa] = useState(0);
  if (!m) return <><Cabecera titulo="Modelo" atras="oportunidades" /><Vacio t="No encuentro este modelo" /></>;
  const C = CATEGORIAS_MODELO[m.categoria]; const d = m.dentro; const ya = lista(s, 'investigacion').find((i) => i.modeloId === id);
  const investigar = () => { if (ya) { ir(`investigacion/${ya.id}`); return; } const i = guardar('investigacion', { titulo: m.nombre, sector: m.categoria, idea: m.resumen, modeloId: id, enlaces: [] }); guardar('vinculo', { a: `modelo:${id}`, b: `investigacion:${i.id}` }); ir(`investigacion/${i.id}`); };
  const vv = d.variantes[Math.min(va, d.variantes.length - 1)]; const maxInv = Math.max(...d.variantes.map((x) => x.inv[1]), 1);
  return (
    <div className="modelo" style={{ '--c': C.color }}>
      <Cabecera titulo="" atras="oportunidades" acciones={<Favorito de={`modelo:${id}`} />} />
      <div className="mod-h"><small>{C.nombre}</small><h1>{m.nombre}</h1><p>{m.resumen}</p></div>
      <div className="mod-k"><span><small>Para empezar</small><b>{fmt(m.inversion.min, '€', true)}–{fmt(m.inversion.max, '€', true)}</b></span><span><small>Variantes</small><b>{d.variantes.length}</b></span><span><small>Te queda por venta</small><b>{fmt(d.cuentas.precio - d.cuentas.partes.reduce((t, x) => t + x[1], 0), '€', true)}</b></span></div>
      <div className="pega-m"><Segmentos ops={V} v={v} on={setV} /></div>
      <div key={v} className="vista">
        {v === 'dentro' && <>
          <p className="texto"><Rico t={m.que} /></p>
          <Seccion t="Así funciona, paso a paso"><Bloque b={['flujo', d.ciclo]} /></Seccion>
          <Seccion t="Una semana de verdad"><ol className="semana-l">{d.semana.map(([t, x]) => <li key={t}><b>{t}</b><p>{x}</p></li>)}</ol></Seccion>
          <Seccion t="Quién paga"><ul className="puntos">{m.clientes.map((x) => <li key={x}>{x}</li>)}</ul></Seccion>
          <Seccion t="Ejemplos reales"><div className="pila">{m.ejemplos.map((e) => <a key={e.nombre} className="tar ejem" href={m.refs[e.ref].url} target="_blank" rel="noopener noreferrer"><h3>{e.nombre}<Icono n="fuera" t={15} /></h3><p>{e.detalle}</p></a>)}</div></Seccion>
        </>}
        {v === 'variantes' && <>
          <p className="flojo">El mismo negocio se puede montar de formas muy distintas. Toca cada una para comparar.</p>
          <div className="vars">{d.variantes.map((x, k) => <button key={x.n} type="button" aria-pressed={k === va} onClick={() => setVa(k)}><b>{x.n}</b><span className="vars-b"><i style={{ marginLeft: `${(x.inv[0] / maxInv) * 100}%`, width: `${Math.max(3, ((x.inv[1] - x.inv[0]) / maxInv) * 100)}%` }} /></span><small>{fmt(x.inv[0], '€', true)}–{fmt(x.inv[1], '€', true)}</small></button>)}</div>
          <div key={va} className="var">
            <h3>{vv.n}</h3><p className="texto">{vv.r}</p>
            <dl className="var-d">{[['Inversión', `${fmt(vv.inv[0], '€')} a ${fmt(vv.inv[1], '€')}`], ['Margen habitual', vv.margen], ['Cómo cobras', vv.cobro], ['Stock o lo que necesitas antes', vv.stock], ['El riesgo', vv.riesgo], ['Encaja si', vv.para]].map(([l, t]) => <div key={l}><dt>{l}</dt><dd>{t}</dd></div>)}</dl>
          </div>
        </>}
        {v === 'cuentas' && <>
          <Cuentas c={d.cuentas} color={C.color} />
          <Seccion t="Lo que más pesa en los costes"><div className="lista">{m.costes.map(([t, k, x]) => <div key={t} className="fila"><div><b>{t}</b><small>{x}</small></div><span className={cx('tipo', k)}>{k === 'inicial' ? 'Al empezar' : k === 'fijo' ? 'Fijo' : 'Variable'}</span></div>)}</div></Seccion>
          <Seccion t="De dónde sale el dinero"><dl className="defs">{m.ingresos.map(([t, x]) => <div key={t}><dt>{t}</dt><dd>{x}</dd></div>)}</dl></Seccion>
          {m.simulador && <Boton tono="sec" ancho icono="matraz" className="sep" onClick={() => ir(`simulador/nuevo-${m.simulador}`)}>Simular un año con mis números</Boton>}
        </>}
        {v === 'realidad' && <>
          <Seccion t="Números que hay que vigilar"><div className="nums">{d.numeros.map(([t, x]) => <div key={t}><b>{t}</b><p>{x}</p></div>)}</div></Seccion>
          <Seccion t="Errores típicos"><ul className="errs">{d.errores.map((x) => <li key={x}><Icono n="alerta" t={17} /><span>{x}</span></li>)}</ul></Seccion>
          <div className="tar cen sep"><Huella p={m.perfil} color={C.color} t={260} letras /><p className="flojo">Valoración propia de 1 a 5. En escala y rapidez, más es mejor; en las otras tres, más es peor.</p></div>
          <div className="sec caras"><div className="pro"><h2>A favor</h2><ul>{m.ventajas.map((x) => <li key={x}><Icono n="ok" t={17} g={2.2} />{x}</li>)}</ul></div><div className="con"><h2>En contra</h2><ul>{m.riesgos.map((x) => <li key={x}><Icono n="alerta" t={17} />{x}</li>)}</ul></div></div>
          <Seccion t="Competencia"><p className="texto">{m.competencia}</p></Seccion><Seccion t="Cómo crecer"><p className="texto">{m.crecimiento}</p></Seccion>
        </>}
        <div className="paso1"><small>La prueba más barata</small><p>{m.primerPaso}</p><Boton ancho icono="lupa" onClick={investigar}>{ya ? 'Seguir mi investigación' : 'Investigar este modelo'}</Boton></div>
        <Seccion t="Para entenderlo mejor"><div className="lista">{m.articulos.map((a) => articulo(a, s)).filter(Boolean).map((a) => <button key={a.id} type="button" className="fila" onClick={() => ir(`articulo/${a.id}`)}><span className="ic"><Icono n="libro" t={18} /></span><div><b>{a.titulo}</b><small>{a.min} min</small></div><Icono n="sig" t={16} /></button>)}</div></Seccion>
        <Refs refs={m.refs} />
      </div>
    </div>
  );
}
