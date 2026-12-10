import { useState } from 'react';
import { guardar, lista, uno } from '../../data/store.js';
import { ESTADOS_MEJORA, PRIORIDADES, TIPOS_MEJORA } from '../../data/catalogo.js';
import { cx, fechaCorta } from '../../lib/util.js';
import { Boton, Etiqueta, Panel, Tira, Vacio, useAvisos } from '../../ui/base.jsx';
import { Area } from '../../ui/formulario.jsx';
import { Ficha, useBorrado } from '../comun/fichas.jsx';

const GRUPOS = { abiertos: ['Abiertos', (m) => ['pendiente', 'investigando'].includes(m.estado)], problemas: ['Problemas', (m) => ['problema', 'debilidad', 'error'].includes(m.clase)], mejoras: ['Mejoras', (m) => m.clase === 'mejora'], experimentos: ['Experimentos', (m) => m.clase === 'experimento'], cerrados: ['Cerrados', (m) => ['solucionado', 'descartado'].includes(m.estado)] };

export function Mejoras({ n, s }) {
  const [g, setG] = useState('abiertos'); const [form, setForm] = useState(null); const [ver, setVer] = useState(null);
  const todas = lista(s, 'mejora').filter((m) => m.negocioId === n.id); const l = todas.filter(GRUPOS[g][1]).sort((a, b) => PRIORIDADES[b.prioridad].n - PRIORIDADES[a.prioridad].n || (a.fecha < b.fecha ? 1 : -1));
  return (
    <>
      {todas.length > 0 && <Tira ops={Object.entries(GRUPOS).map(([k, [t, f]]) => [k, t, { n: todas.filter(f).length }])} v={g} on={setG} />}
      <div className="pila sep">{l.map((m) => <button key={m.id} type="button" className={cx('mej', m.prioridad, !GRUPOS.abiertos[1](m) && 'fin')} onClick={() => setVer(m.id)}><small>{TIPOS_MEJORA[m.clase]}, {fechaCorta(m.fecha)}</small><b>{m.titulo}</b>{(m.resultado || m.solucion || m.descripcion) && <p>{m.resultado || m.solucion || m.descripcion}</p>}<span><Etiqueta color={ESTADOS_MEJORA[m.estado].color}>{ESTADOS_MEJORA[m.estado].nombre}</Etiqueta>{m.prioridad === 'alta' && <Etiqueta>Prioridad alta</Etiqueta>}</span></button>)}
        {!l.length && <Vacio icono="llave" t={todas.length ? 'Nada en este grupo' : '¿Qué no está funcionando?'}>{todas.length ? 'Cambia de filtro para ver el resto.' : 'Anota problemas, errores, mejoras y experimentos. No son tareas: son lo que has aprendido sobre tu negocio.'}</Vacio>}
      </div>
      <Boton className="flota" icono="mas" onClick={() => setForm({})}>Apuntar</Boton>
      <Ficha tipo="mejora" abierto={Boolean(form)} cerrar={() => setForm(null)} item={form?.item} base={{ negocioId: n.id, clase: { mejoras: 'mejora', experimentos: 'experimento' }[g] }} />
      <Detalle m={ver && uno(s, 'mejora', ver)} cerrar={() => setVer(null)} editar={(m) => { setVer(null); setForm({ item: m }); }} />
    </>
  );
}
function Detalle({ m, cerrar, editar }) {
  const quitar = useBorrado(); const { avisar } = useAvisos(); const [ult, setUlt] = useState(null); if (m && m !== ult) setUlt(m); const x = m || ult; const [res, setRes] = useState(null);
  if (!x) return null;
  const pon = (e) => { guardar('mejora', { ...x, estado: e }); if (e === 'solucionado' && !x.resultado) setRes(''); };
  const fin = () => { setRes(null); cerrar(); };
  return (
    <Panel abierto={Boolean(m)} cerrar={fin} titulo={x.titulo} pie={<><Boton tono="pel" onClick={() => { fin(); quitar(x, { texto: 'Apunte eliminado' }); }}>Eliminar</Boton><Boton tono="sec" icono="editar" onClick={() => editar(x)}>Editar</Boton></>}>
      <div className="pila">
        <div className="c-ops">{Object.entries(ESTADOS_MEJORA).map(([k, e]) => <button key={k} type="button" aria-pressed={x.estado === k} style={{ '--c': e.color }} onClick={() => pon(k)}><i />{e.nombre}</button>)}</div>
        {res !== null && <div className="campo hueco"><label className="c-l" htmlFor="res">¿Qué cambió al solucionarlo?</label><Area id="res" value={res} on={setRes} ph="Opcional, pero dentro de un mes lo agradecerás" /><Boton peq onClick={() => { if (res.trim()) guardar('mejora', { ...x, estado: 'solucionado', resultado: res.trim() }); setRes(null); avisar('Resultado guardado'); }}>Guardar resultado</Boton></div>}
        <dl className="defs">{[['descripcion', 'Qué pasa'], ['solucion', 'Solución propuesta'], ['resultado', 'Resultado'], ['notas', 'Notas']].filter(([k]) => x[k]).map(([k, l]) => <div key={k}><dt>{l}</dt><dd>{x[k]}</dd></div>)}<div><dt>Detalles</dt><dd>{TIPOS_MEJORA[x.clase]}, prioridad {PRIORIDADES[x.prioridad].nombre.toLowerCase()}, {fechaCorta(x.fecha)}</dd></div></dl>
      </div>
    </Panel>
  );
}
