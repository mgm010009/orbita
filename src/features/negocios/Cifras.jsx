import { useState } from 'react';
import { guardar, lista, uno } from '../../data/store.js';
import { metricasDe, serieMetrica, valorMetrica, variacion } from '../../data/calculos.js';
import { CATEGORIAS, METRICAS } from '../../data/catalogo.js';
import { cx, fechaCorta, fmt, hoy, masDias, mesCorto, uid, ultimosMeses } from '../../lib/util.js';
import { Boton, Mas, Panel, Seccion, Segmentos, Vacio, useAvisos } from '../../ui/base.jsx';
import { Cambio, Chispa, Lineas } from '../../ui/graficos.jsx';
import { Formulario } from '../../ui/formulario.jsx';
import { Icono } from '../../ui/Icono.jsx';
import { colorDe, useBorrado } from '../comun/fichas.jsx';

const C_PROPIA = [{ k: 'nombre', l: 'Nombre del indicador', t: 'texto', req: true, ph: 'Reseñas de 5 estrellas', largo: 40 }, { k: 'u', l: 'Se mide en', t: 'opciones', req: true, def: 'n', ops: [['n', 'Cantidad'], ['€', 'Euros'], ['%', 'Porcentaje'], ['h', 'Horas']] }, { k: 'modo', l: 'Al juntar varios apuntes', t: 'opciones', req: true, def: 'suma', ops: [['suma', 'Se suman'], ['ultimo', 'Cuenta el último'], ['media', 'Se hace la media']], ayuda: 'Ventas: se suman. Seguidores: cuenta el último.' }, { k: 'menosMejor', l: 'Cuanto más bajo, mejor', t: 'si' }];
const PER = { 30: 'Mes', 90: '3 meses', 365: 'Año' };

export function Cifras({ n, s }) {
  const [form, setForm] = useState(null); const [elige, setElige] = useState(false); const [sel, setSel] = useState(null); const [per, setPer] = useState('30'); const { avisar } = useAvisos(); const quitar = useBorrado();
  const datos = lista(s, 'dato').filter((d) => d.negocioId === n.id); const mets = metricasDe(n); const h = hoy(); const d = Number(per);
  const r = { desde: masDias(h, 1 - d), hasta: h }; const a = { desde: masDias(h, 1 - 2 * d), hasta: masDias(h, -d) };
  const info = mets.map((m) => ({ m, v: valorMetrica(datos, m, r), antes: valorMetrica(datos, m, a) })); const con = info.filter((x) => x.v !== null || datos.some((q) => q.metrica === x.m.id)); const act = con.find((x) => x.m.id === sel) || con[0];
  const meses = ultimosMeses(per === '365' ? 12 : 6); const propios = act ? datos.filter((q) => q.metrica === act.m.id).sort((x, y) => (x.fecha < y.fecha ? 1 : -1)) : [];
  // Con pocos días de historia se dibuja cada apunte; después, cada mes.
  const detalle = act && !act.m.formula && propios.length >= 2 && propios.at(-1).fecha >= masDias(h, -75); const asc = [...propios].reverse();
  const apunta = [{ k: 'fecha', l: 'Fecha', t: 'fecha', req: true }, ...mets.filter((m) => !m.formula).map((m) => ({ k: m.id, l: m.nombre, t: 'num', u: m.u, medio: true, ayuda: m.ayuda }))];
  const cambia = (id) => guardar('negocio', { ...n, metricas: n.metricas.includes(id) ? n.metricas.filter((x) => x !== id) : [...n.metricas, id] });
  const disponibles = { ...METRICAS, ...Object.fromEntries((n.propias || []).map((m) => [m.id, m])) }; const prim = new Set([...CATEGORIAS[n.categoria].metricas, ...(n.propias || []).map((m) => m.id), ...n.metricas]); const orden = [...prim, ...Object.keys(METRICAS).filter((k) => !prim.has(k))].filter((k) => disponibles[k]);
  return (
    <>
      {con.length ? <>
        <Segmentos ops={Object.entries(PER)} v={per} on={setPer} />
        <div className="foco"><span>{act.m.nombre}</span><strong>{fmt(act.v, act.m.u)}</strong><Cambio v={variacion(act.v, act.antes)} menosMejor={act.m.menosMejor} texto={`que los ${d} días anteriores`} />{act.antes === null && <small className="flojo">Aún no hay un periodo anterior con el que comparar</small>}</div>
        <div className="tar"><Lineas key={act.m.id + per} titulo={act.m.nombre} x={detalle ? asc.map((q) => fechaCorta(q.fecha)) : meses.map(mesCorto)} series={[{ nombre: act.m.nombre, puntos: detalle ? asc.map((q) => q.valor) : serieMetrica(datos, act.m, meses), color: colorDe(n) }]} u={act.m.u} />{act.m.formula && <p className="flojo">Se calcula sola con {METRICAS[act.m.formula[0]].nombre.toLowerCase()} y {METRICAS[act.m.formula[1]].nombre.toLowerCase()}.</p>}</div>
        <Seccion t="Indicadores" accion={<Mas onClick={() => setElige(true)}>Elegir</Mas>}><div className="lista">{con.map(({ m, v, antes }) => <button key={m.id} type="button" className={cx('fila', 'ind', m.id === act.m.id && 'on')} onClick={() => setSel(m.id)}><div><b>{m.nombre}</b><Cambio v={variacion(v, antes)} menosMejor={m.menosMejor} texto="" /></div><Chispa puntos={serieMetrica(datos, m, ultimosMeses(6))} color={colorDe(n)} w={60} /><strong>{fmt(v, m.u, true)}</strong></button>)}</div></Seccion>
        {propios.length > 0 && <Seccion t={`Apuntes de ${act.m.nombre.toLowerCase()}`}><div className="lista">{propios.slice(0, 12).map((q) => <button key={q.id} type="button" className="fila corta" onClick={() => setForm({ t: 'uno', item: q })}><div><small>{fechaCorta(q.fecha)}</small></div><strong>{fmt(q.valor, act.m.u)}</strong><Icono n="editar" t={15} /></button>)}</div></Seccion>}
      </> : <Vacio icono="grafico" t="Todavía no hay cifras" accion={<Boton tono="sec" onClick={() => setElige(true)}>Elegir indicadores</Boton>}>He preparado los indicadores habituales de {CATEGORIAS[n.categoria].nombre.toLowerCase()}. Rellena solo los que conozcas.</Vacio>}
      <Boton className="flota" icono="mas" onClick={() => (apunta.length > 1 ? setForm({ t: 'varios' }) : setElige(true))}>Apuntar cifras</Boton>
      <Formulario abierto={form?.t === 'varios'} cerrar={() => setForm(null)} titulo="Apuntar cifras" campos={apunta} guardar={(v) => { const l = mets.filter((m) => !m.formula && v[m.id] !== null && v[m.id] !== ''); if (!l.length) { avisar('No has escrito ninguna cifra', { mal: true }); return; } l.forEach((m) => guardar('dato', { negocioId: n.id, metrica: m.id, fecha: v.fecha, valor: v[m.id] })); avisar(l.length === 1 ? 'Cifra guardada' : `${l.length} cifras guardadas`); }} />
      <Formulario abierto={form?.t === 'uno'} cerrar={() => setForm(null)} titulo={act?.m.nombre || ''} campos={[{ k: 'valor', l: 'Valor', t: 'num', req: true, u: act?.m.u }, { k: 'fecha', l: 'Fecha', t: 'fecha', req: true }]} inicial={form?.item} guardar={(v) => guardar('dato', { ...form.item, ...v })} extra={() => form?.item && <Boton tono="ter" icono="papelera" onClick={() => { const x = form.item; setForm(null); quitar(uno(s, 'dato', x.id), { texto: 'Apunte eliminado' }); }}>Eliminar apunte</Boton>} />
      <Panel abierto={elige} cerrar={() => setElige(false)} titulo="Indicadores de este negocio" alto pie={<Boton tono="sec" icono="mas" onClick={() => { setElige(false); setForm({ t: 'propia' }); }}>Crear uno propio</Boton>}>
        <p className="flojo">Quitar un indicador lo oculta; sus datos no se borran.</p>
        <div className="elige">{orden.map((k) => <label key={k} className="c-si"><span>{disponibles[k].nombre}{disponibles[k].formula && <small>Se calcula sola</small>}</span><input type="checkbox" role="switch" checked={n.metricas.includes(k)} onChange={() => cambia(k)} /></label>)}</div>
      </Panel>
      <Formulario abierto={form?.t === 'propia'} cerrar={() => setForm(null)} titulo="Nuevo indicador" campos={C_PROPIA} guardar={(v) => { const id = `p_${uid()}`; guardar('negocio', { ...n, propias: [...(n.propias || []), { id, ...v }], metricas: [...n.metricas, id] }); avisar('Indicador creado'); }} />
    </>
  );
}
