import { useMemo, useState } from 'react';
import { guardar, lista, uno, useDatos } from '../../data/store.js';
import { ESCENARIOS, SIMULADORES, porDefecto, simular, valoresEscenario } from '../../data/simuladores.js';
import { SERIES } from '../../data/catalogo.js';
import { cambiar, cx, fmt, hace, ir } from '../../lib/util.js';
import { Boton, Cabecera, Cifra, Menu, Panel, Seccion, Segmentos, Tira, Vacio, useAvisos } from '../../ui/base.jsx';
import { Barras, Lineas, Reparto } from '../../ui/graficos.jsx';
import { Deslizador, Formulario } from '../../ui/formulario.jsx';
import { Icono } from '../../ui/Icono.jsx';
import { Favorito, Relaciones, useBorrado } from '../comun/fichas.jsx';
import { exportarSimulacion } from '../comun/exportar.js';

export function Laboratorio() {
  const s = useDatos(); const l = [...lista(s, 'simulacion')].sort((a, b) => b.editado - a.editado); const [sel, setSel] = useState(null);
  const tocar = (x) => { if (!sel) { ir(`simulador/${x.id}`); return; } setSel(sel.includes(x.id) ? sel.filter((i) => i !== x.id) : [...sel, x.id].slice(-3)); };
  return (
    <>
      <p className="texto">Mueve las variables y mira qué pasa antes de gastar un euro.</p>
      <div className="labs sep">{Object.entries(SIMULADORES).map(([k, x]) => <button key={k} type="button" style={{ '--c': x.color }} onClick={() => ir(`simulador/nuevo-${k}`)}><span><Icono n={x.icono} t={24} /></span><b>{x.nombre}</b><small>{x.lema}</small></button>)}</div>
      {l.length > 0 && <Seccion t={sel ? 'Elige dos o tres' : 'Guardadas'} accion={l.length > 1 && <button type="button" className="mas" onClick={() => setSel(sel ? null : [])}>{sel ? 'Cancelar' : 'Comparar'}</button>}>
        <div className="lista">{l.map((x) => { const r = simular(x.sim, x.v, 'm', x.amp); return <button key={x.id} type="button" aria-pressed={sel ? sel.includes(x.id) : undefined} className={cx('fila', sel?.includes(x.id) && 'elegida')} onClick={() => tocar(x)}><span className="ic" style={{ '--c': SIMULADORES[x.sim].color }}><Icono n={sel?.includes(x.id) ? 'ok' : SIMULADORES[x.sim].icono} t={19} /></span><div><b>{x.nombre}</b><small>{SIMULADORES[x.sim].nombre}, {hace(x.editado)}</small></div><strong className={r.beneficioMes < 0 ? 'mal' : 'bien'}>{fmt(r.beneficioMes, '€', true)}</strong></button>; })}</div>
        {sel?.length > 1 ? <Comparativa l={sel.map((i) => l.find((x) => x.id === i)).filter(Boolean)} /> : <p className="flojo sep">La cifra es el resultado estimado del mes 12 en el escenario intermedio.</p>}
      </Seccion>}
    </>
  );
}
const FILAS = [['beneficioMes', 'Resultado en el mes 12', '€'], ['total', 'Saldo tras un año', '€'], ['recupera', 'Recuperas la inversión', 'mes', true], ['margen', 'Margen', '%'], ['ingresosMes', 'Ingresos en el mes 12', '€']];
function Comparativa({ l }) {
  const [k, setK] = useState('beneficioMes'); const f = FILAS.find(([x]) => x === k); const rs = l.map((x) => ({ x, r: simular(x.sim, x.v, 'm', x.amp) }));
  return <div className="sep"><Tira ops={FILAS.map(([a, b]) => [a, b])} v={k} on={setK} /><div className="tar sep"><Barras datos={rs.map(({ x, r }, i) => ({ id: x.id, l: x.nombre, v: r[k], color: SERIES[i], sub: k === 'recupera' && r[k] === null ? 'No en el primer año' : null }))} u={f[2]} /></div><div className="tar sep"><h3 className="g-t">Dinero acumulado en un año</h3><Lineas titulo="Dinero acumulado" x={Array.from({ length: 12 }, (_, i) => `${i + 1}`)} series={rs.map(({ x, r }, i) => ({ nombre: x.nombre, puntos: r.serie.map((m) => m.acum), color: SERIES[i] }))} u="€" /><p className="flojo">Meses, en el escenario intermedio de cada una.</p></div></div>;
}

export function Simulador({ id }) {
  const s = useDatos(); const guardada = uno(s, 'simulacion', id); const tipo = guardada?.sim || (SIMULADORES[id?.replace('nuevo-', '')] && id.replace('nuevo-', ''));
  if (!tipo) return <><Cabecera titulo="Simulación" atras="oportunidades/laboratorio" /><Vacio icono="matraz" t="Esta simulación ya no existe" /></>;
  return <Mesa key={id} tipo={tipo} x={guardada} />;
}
function Mesa({ tipo, x }) {
  const S = SIMULADORES[tipo]; const s = useDatos(); const [v, setV] = useState(() => ({ ...porDefecto(tipo), ...x?.v })); const [amp, setAmp] = useState(x?.amp ?? 25); const [e, setE] = useState('m'); const grupos = [...new Set(S.vars.map((q) => q.g))]; const [g, setG] = useState(grupos[0]); const [form, setForm] = useState(false); const [hip, setHip] = useState(false);
  const { avisar } = useAvisos(); const quitar = useBorrado(); const atras = 'oportunidades/laboratorio';
  const R = useMemo(() => Object.fromEntries(Object.keys(ESCENARIOS).map((k) => [k, simular(tipo, v, k, amp)])), [tipo, v, amp]); const r = R[e]; const real = valoresEscenario(tipo, v, e, amp); const sucio = x && (JSON.stringify({ ...porDefecto(tipo), ...x.v }) !== JSON.stringify(v) || x.amp !== amp);
  const save = (d) => { const y = guardar('simulacion', { ...x, ...d, sim: tipo, v, amp }); avisar('Simulación guardada'); if (!x) cambiar(`simulador/${y.id}`); };
  return (
    <div style={{ '--c': S.color }}>
      <Cabecera titulo={x?.nombre || S.nombre} sub={x ? S.nombre : S.lema} atras={atras} acciones={x && <><Favorito de={`simulacion:${x.id}`} /><Menu ops={[{ i: 'editar', l: 'Nombre y notas', on: () => setForm(true) }, { i: 'copiar', l: 'Duplicar', on: () => { const y = guardar('simulacion', { sim: tipo, v, amp, nombre: `${x.nombre} (copia)`.slice(0, 60), notas: x.notas }); avisar('Copia creada'); ir(`simulador/${y.id}`); } }, { i: 'compartir', l: 'Exportar', on: () => exportarSimulacion({ ...x, v, amp }) }, { i: 'papelera', l: 'Eliminar', peligro: true, on: () => quitar(uno(s, 'simulacion', x.id), { texto: 'Simulación eliminada', luego: () => ir(atras) }) }]} /></>} />
      <div className="visor">
        <Segmentos ops={Object.entries(ESCENARIOS).map(([k, q]) => [k, q.nombre])} v={e} on={setE} />
        <div className="visor-n"><small>Resultado al mes{['ecommerce'].includes(tipo) ? '' : ', en el mes 12'}</small><strong className={r.beneficioMes < 0 ? 'mal' : ''}><Cifra v={Math.round(r.beneficioMes)} u="€" /></strong><span>{r.recupera ? (real.inicial > 0 ? `Recuperas la inversión en el mes ${r.recupera}` : 'Sin inversión que recuperar') : 'No recuperas la inversión en un año'}</span></div>
      </div>
      <Tira className="sep" ops={grupos.map((k) => [k, k])} v={g} on={setG} />
      <div className="tar mandos sep">{S.vars.filter((q) => q.g === g).map((q) => <Deslizador key={q.id} l={q.nombre} v={v[q.id]} min={q.min} max={q.max} paso={q.paso} u={q.u} on={(n) => setV((a) => ({ ...a, [q.id]: n }))} nota={e !== 'm' && q.s !== 0 ? `En este escenario: ${fmt(real[q.id], q.u)}` : null} />)}</div>
      <div className="mosaico sep">{r.kpis.map(([l, n, u, nota]) => <div key={l}><div className="dato"><span>{l}</span><b>{fmt(n !== null && u === 'n' && n >= 10 ? Math.round(n) : n, u, true)}</b>{nota && <small>{nota}</small>}</div></div>)}</div>
      <Seccion t="En qué se va lo que entra"><div className="tar"><Reparto partes={[...r.desglose.map(([l, n], i) => ({ l, v: n, color: SERIES[(i + 1) % 6] })), ...(r.beneficioMes > 0 ? [{ l: 'Te queda', v: r.beneficioMes, color: SERIES[0] }] : [])]} />{r.beneficioMes < 0 && <p className="flojo sep">Los costes superan a los ingresos ({fmt(r.ingresosMes, '€')}).</p>}</div></Seccion>
      <Seccion t="Dinero acumulado en un año"><div className="tar"><Lineas titulo="Dinero acumulado" x={Array.from({ length: 12 }, (_, i) => `${i + 1}`)} series={Object.entries(ESCENARIOS).map(([k, q]) => ({ nombre: q.nombre, color: q.color, puntos: R[k].serie.map((m) => Math.round(m.acum)) }))} u="€" alto={190} /><div className="esc3">{Object.entries(ESCENARIOS).map(([k, q]) => <span key={k}><small>{q.nombre}</small><b className={R[k].total < 0 ? 'mal' : ''}>{fmt(Math.round(R[k].total), '€', true)}</b></span>)}</div></div></Seccion>
      <Seccion t="Cuánto se alejan los escenarios"><div className="tar"><Deslizador l="Diferencia con el intermedio" v={amp} min={5} max={60} paso={5} u="%" on={(n) => setAmp(Math.min(60, n))} /><p className="flojo">El conservador empeora un {amp} % todas las variables inciertas a la vez; el optimista las mejora. Precios y gastos que decides tú no cambian.</p></div></Seccion>
      <button type="button" className="fila hueco sep" onClick={() => setHip(true)}><span className="ic"><Icono n="alerta" t={18} /></span><div><b>Lo que esta simulación da por hecho</b><small>Y los costes que no incluye</small></div><Icono n="sig" t={16} /></button>
      {x?.notas && <Seccion t="Notas"><p className="texto">{x.notas}</p></Seccion>}
      {x && <Relaciones de={`simulacion:${x.id}`} tipos={['investigacion', 'negocio', 'idea', 'modelo', 'articulo']} />}
      {(!x || sucio) && <Boton className="flota" icono="ok" onClick={() => (x ? save({}) : setForm(true))}>{x ? 'Guardar cambios' : 'Guardar'}</Boton>}
      <Formulario abierto={form} cerrar={() => setForm(false)} titulo={x ? 'Nombre y notas' : 'Guardar simulación'} campos={[{ k: 'nombre', l: 'Nombre', t: 'texto', req: true, ph: 'Tienda de velas, precio alto', largo: 60 }, { k: 'notas', l: 'Notas', t: 'area', ph: '¿De dónde has sacado los números?' }]} inicial={x} guardar={save} />
      <Panel abierto={hip} cerrar={() => setHip(false)} titulo="Hipótesis y límites"><div className="pila"><h3>Da por hecho que…</h3><ul className="puntos">{S.hipotesis.map((h) => <li key={h}>{h}</li>)}</ul><h3>No incluye</h3><ul className="puntos">{S.fuera.map((h) => <li key={h}>{h}</li>)}</ul><p className="flojo">Los valores iniciales son inventados para que el simulador arranque. Cámbialos por los tuyos: el resultado vale lo que valgan tus datos.</p></div></Panel>
    </div>
  );
}
