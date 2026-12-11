import { useMemo, useState } from 'react';
import { guardar, lista, uno, useDatos } from '../../data/store.js';
import { derivadas, totalesPub } from '../../data/calculos.js';
import { CANALES, METRICAS_PUB } from '../../data/catalogo.js';
import { cx, fechaCorta, fmt, hoy, ir, mesCorto, ultimosMeses } from '../../lib/util.js';
import { Boton, Cabecera, Dato, Etiqueta, Menu, Progreso, Seccion, Segmentos, Tira, Vacio, useAvisos } from '../../ui/base.jsx';
import { Barras, Columnas, Lineas } from '../../ui/graficos.jsx';
import { Formulario } from '../../ui/formulario.jsx';
import { Icono } from '../../ui/Icono.jsx';
import { Relaciones, useBorrado } from '../comun/fichas.jsx';
import { AyudaIA } from '../comun/AyudaIA.jsx';
import { canalParaIA } from '../../ia/contexto.js';

const C_CANAL = [
  { k: 'clase', l: 'Canal', t: 'lista', req: true, def: 'tiktok', ops: Object.entries(CANALES).map(([k, c]) => [k, c.nombre]), alCambiar: (v, a) => (!v.nombre || v.nombre === CANALES[a.clase]?.nombre ? { nombre: CANALES[v.clase].nombre } : {}) },
  { k: 'nombre', l: 'Nombre', t: 'texto', req: true, def: CANALES.tiktok.nombre, largo: 60 },
  { k: 'estrategia', l: 'Estrategia', t: 'area', ph: '¿Qué vas a hacer en este canal?' },
  { k: 'publico', l: 'Público objetivo', t: 'area', mas: true }, { k: 'presupuesto', l: 'Presupuesto total', t: 'num', u: '€', mas: true },
  { k: 'observaciones', l: 'Observaciones', t: 'area', mas: true }, { k: 'resultados', l: 'Resultados y conclusiones', t: 'area', mas: true },
];
const C_CAMP = [
  { k: 'nombre', l: 'Nombre de la campaña', t: 'texto', req: true, ph: 'Demostraciones del producto', largo: 80 }, { k: 'estrategia', l: 'Qué pruebas en ella', t: 'area', ph: 'Mensaje, formato, público…' },
  { k: 'activa', l: 'Está en marcha', t: 'si', def: true },
  { k: 'inicio', l: 'Empieza', t: 'fecha', mas: true, medio: true }, { k: 'fin', l: 'Termina', t: 'fecha', mas: true, medio: true, valida: (x, v) => (x && v.inicio && x < v.inicio ? 'Es anterior al inicio' : null) },
  { k: 'presupuesto', l: 'Presupuesto', t: 'num', u: '€', mas: true }, { k: 'observaciones', l: 'Observaciones', t: 'area', mas: true }, { k: 'resultados', l: 'Resultados y conclusiones', t: 'area', mas: true },
];

// Compara canales o campañas con la métrica que elijas, entre las que tienen datos.
export function Comparador({ grupos, alTocar }) {
  const ops = useMemo(() => {
    const m = {};
    for (const g of grupos) { for (const [k, d] of Object.entries(g.d)) (m[k] ||= { ...d, n: 0 }).n++; for (const [k, v] of Object.entries(g.t)) if (v > 0) (m[k] ||= { ...METRICAS_PUB[k], menosMejor: false, n: 0 }).n++; }
    const orden = ['cpa', 'roas', 'clientes', 'conv', 'cpl', 'leads', 'ventas', 'ingresos', 'ctr', 'visitas', 'clics', 'alcance', 'impresiones', 'gasto'];
    return Object.entries(m).filter(([, x]) => x.n >= 2).sort((a, b) => (orden.indexOf(a[0]) + 99) % 99 - (orden.indexOf(b[0]) + 99) % 99);
  }, [grupos]);
  const [k, setK] = useState(null); const act = ops.find(([x]) => x === k) || ops[0];
  if (!act) return null;
  const [id, M] = act; const val = (g) => g.d[id]?.v ?? g.t[id] ?? null;
  const datos = grupos.filter((g) => val(g) !== null).map((g) => ({ id: g.id, l: g.l, v: val(g), sub: g.sub })).sort((a, b) => (M.menosMejor ? a.v - b.v : b.v - a.v));
  return <><Tira ops={ops.map(([x, m]) => [x, m.nombre])} v={id} on={setK} /><div className="tar sep"><Barras datos={datos} u={M.u} mejor={id !== 'gasto' && datos.length > 1 ? datos[0].id : null} alTocar={alTocar} />{M.menosMejor && <p className="flojo sep">Cuanto más bajo, mejor.</p>}{M.ayuda && <p className="flojo sep">{M.ayuda}.</p>}</div></>;
}
const grupo = (id, l, regs, sub) => { const t = totalesPub(regs); return { id, l, t, d: derivadas(t), sub }; };

export function Marketing({ n, s }) {
  const [form, setForm] = useState(false); const { avisar } = useAvisos();
  const canales = lista(s, 'canal').filter((c) => c.negocioId === n.id); const regs = lista(s, 'registro').filter((r) => r.negocioId === n.id); const camps = lista(s, 'campana').filter((c) => c.negocioId === n.id);
  const gs = useMemo(() => canales.map((c) => grupo(c.id, c.nombre, regs.filter((r) => r.canalId === c.id))), [canales.length, regs]); // eslint-disable-line
  const gc = camps.map((c) => grupo(c.id, c.nombre, regs.filter((r) => r.campanaId === c.id), uno(s, 'canal', c.canalId)?.nombre)); const [ver, setVer] = useState('canales');
  const t = totalesPub(regs); const d = derivadas(t);
  // El retorno solo compara gasto e ingresos de los canales donde se anotan ambos.
  const conVentas = new Set(regs.filter((r) => r.v.ingresos > 0).map((r) => r.canalId)); const roas = derivadas(totalesPub(regs.filter((r) => conVentas.has(r.canalId)))).roas;
  return (
    <>
      {!canales.length ? <Vacio icono="megafono" t="¿Cómo llega la gente a este negocio?" accion={<Boton icono="mas" onClick={() => setForm(true)}>Añadir canal</Boton>}>Crea un canal por cada vía: TikTok, anuncios, SEO, email… Dentro puedes separar campañas y ver cuál funciona.</Vacio> : <>
        {regs.length > 0 && <div className="tar cuatro"><Dato l="Gastado" v={t.gasto || 0} u="€" /><Dato l="Clientes" v={t.clientes ?? null} /><Dato l="Por cliente" v={d.cpa?.v ?? null} u="€" /><Dato l="Retorno" v={roas?.v ?? null} u="x" /></div>}
        {regs.length > 0 && <EvolucionPub canales={canales} regs={regs} />}
        <Seccion t="Canales"><div className="pila">{canales.map((c) => {
          const g = gs.find((x) => x.id === c.id); const nc = camps.filter((x) => x.canalId === c.id).length; const top = [['cpa', 'por cliente'], ['roas', 'de retorno'], ['conv', 'compra']].filter(([k]) => g?.d[k]).slice(0, 1).map(([k, l]) => [fmt(g.d[k].v, g.d[k].u), l])[0] || Object.keys(METRICAS_PUB).filter((k) => k !== 'gasto' && g?.t[k]).slice(-1).map((k) => [fmt(g.t[k], METRICAS_PUB[k].u, true), METRICAS_PUB[k].nombre.toLowerCase()])[0];
          return <button key={c.id} type="button" className="tar canal" onClick={() => ir(`canal/${c.id}`)}><div><h3>{c.nombre}</h3><small>{CANALES[c.clase].grupo}, {nc ? `${nc} ${nc === 1 ? 'campaña' : 'campañas'}` : 'sin campañas'}</small></div>{top ? <span><b>{top[0]}</b><small>{top[1]}</small></span> : <span><small>Sin datos</small></span>}<Icono n="sig" t={16} />{c.presupuesto > 0 && <div className="canal-p"><Progreso v={(g?.t.gasto || 0) / c.presupuesto} color={(g?.t.gasto || 0) > c.presupuesto ? 'var(--mal)' : undefined} /><small>{fmt(g?.t.gasto || 0, '€')} de {fmt(c.presupuesto, '€')}</small></div>}</button>;
        })}</div><Boton tono="sec" ancho icono="mas" className="sep" onClick={() => setForm(true)}>Añadir canal</Boton></Seccion>
        {(gs.filter((g) => Object.keys(g.t).length).length > 1 || gc.filter((g) => Object.keys(g.t).length).length > 1) && <Seccion t="Qué funciona mejor"><Segmentos ops={[['canales', 'Canales'], ['campanas', 'Campañas']]} v={ver} on={setVer} /><div className="sep" />{(ver === 'canales' ? gs : gc).filter((g) => Object.keys(g.t).length).length > 1 ? <Comparador key={ver} grupos={ver === 'canales' ? gs : gc} alTocar={(x) => ir(`canal/${ver === 'canales' ? x.id : uno(s, 'campana', x.id).canalId}`)} /> : <p className="flojo sep">Hacen falta datos en al menos dos para compararlas.</p>}</Seccion>}
        {regs.length > 0 && <AyudaIA titulo="Ideas para tu publicidad" texto="Compara tus canales y propone qué probar, parar o ampliar." tarea="publicidad" refId={`pub:${n.id}`} contexto={() => canales.map((c) => canalParaIA(s, c)).join('\n\n')} />}
      </>}
      <Formulario abierto={form} cerrar={() => setForm(false)} titulo="Nuevo canal" campos={C_CANAL} guardar={(v) => { const x = guardar('canal', { ...v, negocioId: n.id }); avisar('Canal creado'); ir(`canal/${x.id}`); }} />
    </>
  );
}

export function Canal({ id }) {
  const s = useDatos(); const c = uno(s, 'canal', id); const [form, setForm] = useState(null); const [f, setF] = useState('todo'); const [met, setMet] = useState(null);
  const { avisar } = useAvisos(); const quitar = useBorrado();
  if (!c) return <><Cabecera titulo="Canal" atras="negocios" /><Vacio t="Este canal ya no existe" /></>;
  const n = uno(s, 'negocio', c.negocioId); const T = CANALES[c.clase]; const atras = `negocio/${c.negocioId}/marketing`;
  const camps = lista(s, 'campana').filter((x) => x.canalId === id).sort((a, b) => Number(b.activa) - Number(a.activa) || b.creado - a.creado);
  const todos = lista(s, 'registro').filter((r) => r.canalId === id).sort((a, b) => (a.fecha < b.fecha ? 1 : a.fecha > b.fecha ? -1 : b.creado - a.creado));
  const sel = camps.find((x) => x.id === f); const regs = sel ? todos.filter((r) => r.campanaId === sel.id) : todos; const t = totalesPub(regs); const d = derivadas(t);
  const conDatos = [...new Set([...T.metricas, ...Object.keys(t)])].filter((k) => t[k] > 0); const m = conDatos.includes(met) ? met : ['clientes', 'conversiones', 'visitas', 'clics', 'impresiones'].find((k) => conDatos.includes(k)) || conDatos[0];
  const meses = ultimosMeses(6); const fechas = [...new Set(regs.map((r) => r.fecha))].sort(); const diario = fechas.length >= 3 && fechas[0] >= `${meses[4]}-01`;
  const x = diario ? fechas : meses; const serie = m && x.map((q) => { const l = regs.filter((r) => (diario ? r.fecha === q : r.fecha.startsWith(q)) && Number.isFinite(r.v[m])); return l.length ? l.reduce((a, r) => a + r.v[m], 0) : null; });
  const campos = [{ k: 'fecha', l: 'Fecha', t: 'fecha', req: true }, ...(camps.length ? [{ k: 'campanaId', l: 'Campaña', t: 'lista', vacio: 'General del canal', ops: camps.map((q) => [q.id, q.nombre]) }] : []), ...T.metricas.map((k) => ({ k: `m_${k}`, l: METRICAS_PUB[k].nombre, t: 'num', u: METRICAS_PUB[k].u, medio: true, ayuda: METRICAS_PUB[k].ayuda })), { k: 'nota', l: 'Nota', t: 'area' }];
  const aForm = (r) => r && { ...r, ...Object.fromEntries(Object.entries(r.v).map(([k, v]) => [`m_${k}`, v])) };
  const guardarReg = (v) => {
    const vals = Object.fromEntries(T.metricas.filter((k) => v[`m_${k}`] !== null && v[`m_${k}`] !== '').map((k) => [k, v[`m_${k}`]]));
    if (!Object.keys(vals).length && !v.nota) { avisar('Escribe al menos una cifra o una nota', { mal: true }); return; }
    const { id: rid, creado } = form.item || {}; guardar('registro', { ...(rid && { id: rid, creado }), fecha: v.fecha, campanaId: v.campanaId || null, canalId: id, negocioId: c.negocioId, v: vals, nota: v.nota }); avisar('Resultados guardados');
  };
  const foco = sel || c;
  return (
    <>
      <Cabecera titulo={c.nombre} sub={n?.nombre} atras={atras} acciones={<Menu ops={[{ i: 'editar', l: 'Editar canal', on: () => setForm({ t: 'canal', item: c }) }, { i: 'papelera', l: 'Eliminar canal', peligro: true, on: () => quitar(c, { pregunta: 'Se borrarán el canal, sus campañas y todos sus resultados.', texto: 'Canal eliminado', luego: () => ir(atras) }) }]} />} />
      <div className="camps"><Tira ops={[['todo', 'Todo el canal'], ...camps.map((q) => [q.id, q.nombre, { color: q.activa ? 'var(--bien)' : 'var(--t3)' }])]} v={sel ? f : 'todo'} on={setF} /></div>
      {foco.estrategia && <p className="texto sep">{foco.estrategia}</p>}
      {regs.length > 0 ? <>
        <div className="mosaico sep">{Object.entries(d).slice(0, 4).map(([k, q]) => <div key={k}><Dato l={q.nombre} v={q.v} u={q.u} /></div>)}{conDatos.slice(0, Object.keys(d).length ? 4 : 6).map((k) => <div key={k}><Dato l={METRICAS_PUB[k].nombre} v={t[k]} u={METRICAS_PUB[k].u} /></div>)}</div>
        {foco.presupuesto > 0 && <div className="hueco sep canal-p"><Progreso v={(t.gasto || 0) / foco.presupuesto} color={(t.gasto || 0) > foco.presupuesto ? 'var(--mal)' : undefined} /><small>Gastado {fmt(t.gasto || 0, '€')} de {fmt(foco.presupuesto, '€')}</small></div>}
        {m && serie.filter((v) => v !== null).length > 1 && <Seccion t="Evolución"><Tira ops={conDatos.map((k) => [k, METRICAS_PUB[k].nombre])} v={m} on={setMet} /><div className="tar sep"><Lineas key={`${m}${f}`} titulo={METRICAS_PUB[m].nombre} x={x.map(diario ? fechaCorta : mesCorto)} series={[{ nombre: METRICAS_PUB[m].nombre, puntos: serie }]} u={METRICAS_PUB[m].u} /></div></Seccion>}
        {!sel && camps.length > 1 && <Seccion t="Compara campañas"><Comparador grupos={camps.map((q) => grupo(q.id, q.nombre, todos.filter((r) => r.campanaId === q.id)))} alTocar={(q) => { setF(q.id); window.scrollTo({ top: 0, behavior: 'smooth' }); }} /></Seccion>}
      </> : <div className="sep"><Vacio icono="grafico" t={sel ? 'Esta campaña no tiene resultados' : 'Aún sin resultados'}>Apunta cada semana lo que ves en la plataforma: no hace falta rellenarlo todo. Los costes y porcentajes se calculan solos.</Vacio></div>}
      {sel ? <Seccion t="Esta campaña" accion={<Menu ops={[{ i: 'editar', l: 'Editar campaña', on: () => setForm({ t: 'campana', item: sel }) }, { i: sel.activa ? 'pausa' : 'seguir', l: sel.activa ? 'Marcar como terminada' : 'Volver a poner en marcha', on: () => guardar('campana', { ...sel, activa: !sel.activa }) }, { i: 'papelera', l: 'Eliminar campaña', peligro: true, on: () => quitar(sel, { pregunta: 'Se borrarán la campaña y sus resultados.', texto: 'Campaña eliminada', luego: () => setF('todo') }) }]} />}>
        <dl className="defs"><div><dt>Estado</dt><dd>{sel.activa ? 'En marcha' : 'Terminada'}{sel.inicio && `, desde ${fechaCorta(sel.inicio)}`}{sel.fin && ` hasta ${fechaCorta(sel.fin)}`}</dd></div>{[['observaciones', 'Observaciones'], ['resultados', 'Resultados']].filter(([k]) => sel[k]).map(([k, l]) => <div key={k}><dt>{l}</dt><dd>{sel[k]}</dd></div>)}</dl>
      </Seccion> : [['publico', 'Público'], ['observaciones', 'Observaciones'], ['resultados', 'Resultados']].some(([k]) => c[k]) && <Seccion t="Notas del canal"><dl className="defs">{[['publico', 'Público'], ['observaciones', 'Observaciones'], ['resultados', 'Resultados']].filter(([k]) => c[k]).map(([k, l]) => <div key={k}><dt>{l}</dt><dd>{c[k]}</dd></div>)}</dl></Seccion>}
      <Boton tono="sec" ancho icono="mas" className="sep" onClick={() => setForm({ t: 'campana' })}>Nueva campaña</Boton>
      {regs.length > 0 && <Seccion t="Registros"><div className="lista">{regs.slice(0, 30).map((r) => <button key={r.id} type="button" className="fila" onClick={() => setForm({ t: 'reg', item: r })}><div><b>{fechaCorta(r.fecha)}{!sel && r.campanaId && <Etiqueta className={cx('caja', 'izq')}>{uno(s, 'campana', r.campanaId)?.nombre}</Etiqueta>}</b><small>{Object.entries(r.v).slice(0, 4).map(([k, v]) => `${METRICAS_PUB[k].nombre}: ${fmt(v, METRICAS_PUB[k].u, true)}`).join(', ') || r.nota}</small></div><Icono n="editar" t={16} /></button>)}</div></Seccion>}
      {sel && <Relaciones key={sel.id} de={`campana:${sel.id}`} tipos={['idea', 'articulo', 'recurso']} />}
      <Boton className="flota" icono="mas" onClick={() => setForm({ t: 'reg' })}>Apuntar resultados</Boton>
      <Formulario abierto={form?.t === 'canal'} cerrar={() => setForm(null)} titulo="Editar canal" campos={C_CANAL} inicial={c} guardar={(v) => guardar('canal', { ...c, ...v })} />
      <Formulario abierto={form?.t === 'campana'} cerrar={() => setForm(null)} titulo={form?.item ? 'Editar campaña' : 'Nueva campaña'} campos={C_CAMP} inicial={form?.item} guardar={(v) => { const q = guardar('campana', { ...form.item, ...v, canalId: id, negocioId: c.negocioId }); setF(q.id); avisar('Campaña guardada'); }} />
      <Formulario abierto={form?.t === 'reg'} cerrar={() => setForm(null)} titulo={form?.item ? 'Editar resultados' : 'Apuntar resultados'} campos={campos} inicial={aForm(form?.item) || { fecha: hoy(), campanaId: sel?.id }} guardar={guardarReg} extra={() => form?.item && <Boton tono="ter" icono="papelera" onClick={() => { const r = form.item; setForm(null); quitar(uno(s, 'registro', r.id), { texto: 'Registro eliminado' }); }}>Eliminar este registro</Boton>} />
    </>
  );
}

// Cómo cambia cada mes lo que cuesta un cliente en cada canal, y lo gastado en total.
function EvolucionPub({ canales, regs }) {
  const meses = ultimosMeses(6); const [ver, setVer] = useState('cpa');
  const de = (l, m) => totalesPub(l.filter((r) => r.fecha.startsWith(m)));
  const conCpa = canales.map((c, i) => ({ c, i, p: meses.map((m) => { const t = de(regs.filter((r) => r.canalId === c.id), m); return t.gasto > 0 && t.clientes > 0 ? t.gasto / t.clientes : null; }) })).filter((x) => x.p.filter((v) => v !== null).length >= 2).slice(0, 4);
  const tot = meses.map((m) => de(regs, m));
  if (tot.filter((t) => Object.keys(t).length).length < 2) return null;
  return <Seccion t="Evolución"><Segmentos ops={[['cpa', 'Por cliente'], ['gasto', 'Gasto'], ['clientes', 'Clientes']]} v={ver} on={setVer} /><div className="tar sep">{ver === 'cpa' ? (conCpa.length ? <Lineas key="cpa" titulo="Coste por cliente" x={meses.map(mesCorto)} series={conCpa.map(({ c, p }) => ({ nombre: c.nombre, puntos: p }))} u="€" /> : <p className="flojo">Hace falta gasto y clientes en al menos dos meses de un canal.</p>) : <Columnas key={ver} x={meses.map(mesCorto)} series={[{ nombre: ver === 'gasto' ? 'Gasto' : 'Clientes', puntos: tot.map((t) => t[ver] || 0) }]} u={ver === 'gasto' ? '€' : 'n'} alto={150} />}</div></Seccion>;
}
