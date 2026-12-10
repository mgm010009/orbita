import { useState } from 'react';
import { lista, uno, useDatos } from '../../data/store.js';
import { CAMPOS, ESTADOS, ESTADOS_IDEA, ESTADOS_MEJORA, PRIORIDADES } from '../../data/catalogo.js';
import { hace, ir } from '../../lib/util.js';
import { Cabecera, Panel, Vacio } from '../../ui/base.jsx';
import { Icono } from '../../ui/Icono.jsx';

const T = { negocio: ['orbita', 'Negocio', '#6d9bff'], mejora: ['llave', 'Problemas y mejoras', '#ff8d78'], idea: ['bombilla', 'Idea', '#f4c15d'], investigacion: ['lupa', 'Investigación', '#33c9de'], simulacion: ['matraz', 'Simulación', '#45d6ad'], campana: ['megafono', 'Campaña', '#f2719a'], canal: ['megafono', 'Canal', '#f2719a'], recurso: ['marca', 'Recurso', '#a5a9ff'] };
const legible = (de, k, v) => {
  if (typeof v === 'boolean') return v ? 'Sí' : 'No';
  if (k === 'estado') return ({ negocio: ESTADOS, mejora: ESTADOS_MEJORA, idea: ESTADOS_IDEA }[de]?.[v]?.nombre) || ESTADOS_IDEA[v] || v;
  if (k === 'prioridad') return PRIORIDADES[v]?.nombre || v;
  return v || 'Vacío';
};
const ruta = (s, e) => { const x = uno(s, e.de, e.ref); return { negocio: `negocio/${e.ref}`, mejora: `negocio/${e.negocioId}/mejoras`, idea: e.negocioId ? `negocio/${e.negocioId}/ideas` : 'oportunidades/ideas', investigacion: `investigacion/${e.ref}`, simulacion: `simulador/${e.ref}`, campana: `canal/${x?.canalId}`, canal: `canal/${e.ref}`, recurso: 'aprender/biblioteca' }[e.de]; };

export function FilasActividad({ max = 100, negocioId }) {
  const s = useDatos(); const [det, setDet] = useState(null);
  const l = lista(s, 'evento').filter((e) => !negocioId || e.negocioId === negocioId).sort((a, b) => b.creado - a.creado).slice(0, max);
  if (!l.length) return <Vacio icono="historial" t="Sin actividad todavía">Aquí verás lo que vas creando y cambiando.</Vacio>;
  return (
    <>
      <div className="lista">{l.map((e) => {
        const [i, n, c] = T[e.de] || T.negocio; const est = e.campos.find((x) => x.k === 'estado');
        const d = e.accion === 'nuevo' ? `${n}: añadido` : est ? `${n}: pasa a «${legible(e.de, 'estado', est.despues)}»` : `${n}: ${e.campos.map((x) => CAMPOS[x.k]?.toLowerCase()).slice(0, 2).join(' y ')}`;
        return <button key={e.id} type="button" className="fila" onClick={() => (e.campos.length ? setDet(e) : ir(ruta(s, e)))}><span className="ic" style={{ '--c': c }}><Icono n={i} t={18} /></span><div><b>{e.titulo}</b><small>{d}, {hace(e.creado)}</small></div><Icono n="sig" t={16} /></button>;
      })}</div>
      <Panel abierto={Boolean(det)} cerrar={() => setDet(null)} titulo={det?.titulo || ''}>
        {det && <div className="pila"><p className="flojo">{new Date(det.creado).toLocaleString('es-ES', { dateStyle: 'long', timeStyle: 'short' })}</p>{det.campos.map((c) => <div key={c.k} className="hueco antes"><h3>{CAMPOS[c.k] || c.k}</h3><small>Antes</small><p>{legible(det.de, c.k, c.antes)}</p><small>Después</small><p>{legible(det.de, c.k, c.despues)}</p></div>)}<button type="button" className="bt bt-sec" onClick={() => ir(ruta(s, det))}>Abrir</button></div>}
      </Panel>
    </>
  );
}
export const Actividad = () => <><Cabecera titulo="Actividad" sub="Lo que has creado y cambiado" atras="inicio" /><FilasActividad /></>;
