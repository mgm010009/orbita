// Piezas de gestión del día a día: el apunte semanal, la fase sin ingresos y el panel con gráficas.
import { useState } from 'react';
import { guardar, lista } from '../../data/store.js';
import { cuentas, dentro, metricasDe, porMes } from '../../data/calculos.js';
import { CANALES, SERIES } from '../../data/catalogo.js';
import { cambiar, cx, fmt, hoy, masDias, mesCorto, mesDe, parseNum, ultimosMeses } from '../../lib/util.js';
import { Boton, Panel, Progreso, Seccion, useAvisos } from '../../ui/base.jsx';
import { Columnas } from '../../ui/graficos.jsx';
import { Campo } from '../../ui/formulario.jsx';
import { Icono } from '../../ui/Icono.jsx';
import { useApuntes } from '../comun/fichas.jsx';

// Hitos hasta tener un negocio que se sostiene. Sirven para negocios que aún no venden.
export const HITOS = [
  ['problema', 'Problema confirmado', 'Al menos 5 personas te han contado que lo tienen'],
  ['oferta', 'Oferta definida', 'Qué vendes, a quién y a qué precio, en una frase'],
  ['prueba', 'Primera versión', 'Algo que se pueda enseñar o probar, aunque sea a mano'],
  ['interesados', '10 interesados', 'Personas que han dejado su contacto o pedido más información'],
  ['venta', 'Primera venta', 'Alguien que no te debe nada te ha pagado'],
  ['diez', '10 clientes', 'Ya no es casualidad'],
  ['repite', 'Clientes que repiten', 'Alguien ha vuelto a comprar o renueva'],
  ['cubre', 'Cubre sus costes', 'Un mes con resultado positivo'],
];

// Apuntar la semana entera en un solo panel: dinero, publicidad, cifras, horas y lo que ha fallado.
export function Semana({ n, s, abierto, cerrar }) {
  const canales = lista(s, 'canal').filter((c) => c.negocioId === n.id); const mets = metricasDe(n).filter((m) => !m.formula).slice(0, 6); const { avisar } = useAvisos();
  const vacio = () => ({ fecha: hoy(), ingresos: '', gastos: '', horas: 0, fallo: '', ...Object.fromEntries(canales.flatMap((c) => [[`g_${c.id}`, ''], [`c_${c.id}`, '']])), ...Object.fromEntries(mets.map((m) => [`m_${m.id}`, ''])) });
  const [v, setV] = useState(vacio); const pon = (k, x) => setV((a) => ({ ...a, [k]: x })); const num = (k) => parseNum(v[k]);
  const ok = () => {
    let n2 = 0; const f = v.fecha; const N = { negocioId: n.id };
    if (num('ingresos') > 0) { guardar('mov', { ...N, clase: 'ingreso', categoria: 'ventas', concepto: 'Ventas de la semana', importe: num('ingresos'), fecha: f, pagado: f, repite: 'no' }); n2++; }
    if (num('gastos') > 0) { guardar('mov', { ...N, clase: 'gasto', categoria: 'otros', concepto: 'Gastos de la semana', importe: num('gastos'), fecha: f, pagado: f, repite: 'no' }); n2++; }
    for (const c of canales) { const g = num(`g_${c.id}`); const cl = num(`c_${c.id}`); if (g > 0 || cl > 0) { guardar('registro', { ...N, canalId: c.id, campanaId: null, fecha: f, v: { ...(g > 0 && { gasto: g }), ...(cl > 0 && { clientes: cl }) }, nota: 'Resumen semanal' }); n2++; } }
    for (const m of mets) { const x = num(`m_${m.id}`); if (x !== null) { guardar('dato', { ...N, metrica: m.id, fecha: f, valor: x }); n2++; } }
    if (v.horas > 0) { guardar('sesion', { ...N, minutos: v.horas, nota: 'Semana', fecha: f }); n2++; }
    if (v.fallo.trim()) { guardar('mejora', { ...N, clase: 'problema', titulo: v.fallo.trim().slice(0, 120), prioridad: 'media', estado: 'pendiente', fecha: f }); n2++; }
    if (!n2) { avisar('No has escrito nada', { mal: true }); return; }
    avisar(`Semana apuntada: ${n2} ${n2 === 1 ? 'dato' : 'datos'}`); setV(vacio()); cerrar();
  };
  const C = (c) => <Campo c={c} v={v} pon={pon} />;
  return (
    <Panel abierto={abierto} cerrar={cerrar} titulo="Apuntar la semana" alto pie={<><Boton tono="sec" onClick={cerrar}>Cancelar</Boton><Boton onClick={ok}>Guardar todo</Boton></>}>
      <p className="flojo">Rellena solo lo que sepas. Cada cifra va a su sitio: dinero, marketing, cifras, tiempo y mejoras.</p>
      <div className="form semana">
        {C({ k: 'fecha', l: 'Último día de la semana', t: 'fecha', req: true })}
        <h3 className="sem-h"><Icono n="euro" t={18} />Dinero</h3>
        {C({ k: 'ingresos', l: 'Has ingresado', t: 'num', u: '€', medio: true })}{C({ k: 'gastos', l: 'Otros gastos', t: 'num', u: '€', medio: true, ayuda: 'Sin la publicidad' })}
        {canales.length > 0 && <><h3 className="sem-h"><Icono n="megafono" t={18} />Publicidad</h3>{canales.map((c) => <div key={c.id} className="sem-c"><b>{c.nombre}</b><div className="form">{C({ k: `g_${c.id}`, l: 'Gastado', t: 'num', u: '€', medio: true })}{C({ k: `c_${c.id}`, l: 'Clientes', t: 'num', medio: true })}</div></div>)}</>}
        {mets.length > 0 && <><h3 className="sem-h"><Icono n="grafico" t={18} />Cifras</h3>{mets.map((m) => <Campo key={m.id} c={{ k: `m_${m.id}`, l: m.nombre, t: 'num', u: m.u, medio: true }} v={v} pon={pon} />)}</>}
        <h3 className="sem-h"><Icono n="reloj" t={18} />Tiempo</h3>{C({ k: 'horas', l: 'Horas dedicadas', t: 'duracion' })}
        <h3 className="sem-h"><Icono n="llave" t={18} />Lo que ha fallado</h3>{C({ k: 'fallo', l: 'Un problema que hayas visto', t: 'texto', ph: 'Opcional. Se guarda en Mejoras' })}
      </div>
    </Panel>
  );
}

// Antes de facturar: lo invertido, el ritmo de gasto y el camino hasta la primera venta.
export function SinIngresos({ n, ap }) {
  const h = n.hitos || {}; const hechos = HITOS.filter(([k]) => h[k]).length; const sig = HITOS.find(([k]) => !h[k]);
  const puesto = ap.filter((m) => ['gasto', 'aporte'].includes(m.clase)).reduce((t, m) => t + (m.clase === 'gasto' ? m.importe : 0), 0);
  const tres = cuentas(ap, { desde: masDias(hoy(), -89), hasta: hoy() }).costes / 3;
  const toggle = (k) => guardar('negocio', { ...n, hitos: { ...h, [k]: h[k] ? null : hoy() } });
  return (
    <div className="pre">
      <div className="pre-h"><div><small>Aún sin ingresos</small><b>{hechos} de {HITOS.length} hitos</b></div><div className="pre-n"><span><small>Invertido</small><b>{fmt(puesto, '€', true)}</b></span><span><small>Gasto al mes</small><b>{fmt(tres, '€', true)}</b></span></div></div>
      <Progreso v={hechos / HITOS.length} />
      {sig && <p className="pre-s"><b>Siguiente:</b> {sig[1]}. {sig[2]}.</p>}
      <ol className="hitos">{HITOS.map(([k, t, d]) => <li key={k} className={cx(h[k] && 'ok')}><button type="button" aria-pressed={Boolean(h[k])} onClick={() => toggle(k)}><i>{h[k] && <Icono n="ok" t={13} g={3} />}</i><span><b>{t}</b><small>{h[k] ? `Conseguido el ${new Date(h[k]).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })}` : d}</small></span></button></li>)}</ol>
    </div>
  );
}

// Seis meses de ingresos y costes, con el objetivo del mes.
export function PanelDinero({ n }) {
  const ap = useApuntes(n.id); const meses = ultimosMeses(6); const ser = porMes(ap, meses); const mes = cuentas(ap, { desde: `${mesDe(hoy())}-01`, hasta: hoy() }); const obj = n.objetivoMes;
  const [ed, setEd] = useState(false); const [t, setT] = useState(obj ? String(obj) : '');
  return (
    <Seccion t="Ingresos y costes" accion={<button type="button" className="mas" onClick={() => cambiar(`negocio/${n.id}/dinero`)}>Detalle</button>}>
      <div className="tar">
        <Columnas x={meses.map(mesCorto)} series={[{ nombre: 'Ingresos', puntos: ser.map((x) => x.ingresos) }, { nombre: 'Costes', puntos: ser.map((x) => x.costes), color: SERIES[1] }]} alto={150} />
        <div className="obj">{obj ? <><span><small>Objetivo de ingresos este mes</small><b>{fmt(mes.ingresos, '€')} de {fmt(obj, '€')}</b></span><Progreso v={mes.ingresos / obj} color={mes.ingresos >= obj ? 'var(--bien)' : undefined} /></> : <span><small>Sin objetivo de ingresos mensual</small></span>}
          {ed ? <form className="obj-f" onSubmit={(e) => { e.preventDefault(); const x = parseNum(t); guardar('negocio', { ...n, objetivoMes: x > 0 ? x : null }); setEd(false); }}><input className="entrada" inputMode="decimal" autoFocus aria-label="Objetivo mensual" value={t} onChange={(e) => setT(e.target.value)} placeholder="Euros al mes" /><Boton peq type="submit">Guardar</Boton></form> : <button type="button" className="mas" onClick={() => setEd(true)}>{obj ? 'Cambiar' : 'Poner objetivo'}</button>}
        </div>
      </div>
    </Seccion>
  );
}
export const tieneIngresos = (ap) => ap.some((m) => m.clase === 'ingreso');
export const canalesDe = (s, n) => lista(s, 'canal').filter((c) => c.negocioId === n.id).map((c) => CANALES[c.clase]?.nombre);
export { dentro };
