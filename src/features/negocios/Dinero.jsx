import { useState } from 'react';
import { guardar, uno } from '../../data/store.js';
import { cuentas, dentro, porMes, reparto } from '../../data/calculos.js';
import { CAT_GASTO, CAT_INGRESO } from '../../data/catalogo.js';
import { fechaCorta, fmt, hoy, ir, mesCorto, ultimosMeses } from '../../lib/util.js';
import { Boton, Cifra, Dato, Seccion, Vacio, useAvisos } from '../../ui/base.jsx';
import { Columnas, Reparto } from '../../ui/graficos.jsx';
import { Formulario } from '../../ui/formulario.jsx';
import { Icono } from '../../ui/Icono.jsx';
import { useApuntes, useBorrado } from '../comun/fichas.jsx';
import { Periodo, rango } from './Negocios.jsx';
import { Fijos, Importar } from './Gestion.jsx';

const CLASES = { ingreso: 'Ingreso', gasto: 'Gasto', aporte: 'Pongo dinero', retirada: 'Saco dinero' }; const normal = (v) => ['ingreso', 'gasto'].includes(v.clase);
const CAMPOS = [
  { k: 'clase', l: 'Qué es', t: 'opciones', req: true, def: 'gasto', ops: Object.entries(CLASES), alCambiar: () => ({ categoria: '' }) },
  { k: 'importe', l: 'Importe', t: 'num', u: '€', req: true, min: 0.01 },
  { k: 'concepto', l: 'Concepto', t: 'texto', ph: 'Para reconocerlo luego', largo: 80 },
  { k: 'categoria', l: 'Categoría', t: 'opciones', si: (v) => v.clase === 'gasto', ops: Object.entries(CAT_GASTO), limpia: false, ayuda: 'El gasto que apuntes en tus campañas ya se suma solo: no lo repitas aquí.' },
  { k: 'categoriaI', l: 'Categoría', t: 'opciones', si: (v) => v.clase === 'ingreso', ops: Object.entries(CAT_INGRESO), limpia: false },
  { k: 'fecha', l: 'Fecha', t: 'fecha', req: true },
  { k: 'repite', l: 'Se repite', t: 'opciones', req: true, def: 'no', ops: [['no', 'No'], ['mensual', 'Cada mes'], ['anual', 'Cada año']], si: normal },
  { k: 'fin', l: 'Hasta (déjalo vacío si sigue)', t: 'fecha', si: (v) => normal(v) && v.repite !== 'no' },
  { k: 'hecho', l: 'El dinero ya se ha movido', ayuda: 'Desactívalo si te lo deben o aún no lo has pagado', t: 'si', def: true, si: (v) => normal(v) && v.repite === 'no', limpia: false },
  { k: 'pagado', l: 'Se movió el', t: 'fecha', si: (v) => normal(v) && v.repite === 'no' && v.hecho, limpia: false, mas: true, ayuda: 'Solo si fue otro día' },
];

export function Dinero({ n, s }) {
  const [form, setForm] = useState(null); const [ven, setVen] = useState(null); const [p, setP] = useState('mes'); const [exp, setExp] = useState(false); const { avisar } = useAvisos(); const quitar = useBorrado();
  const ap = useApuntes(n.id); const r = rango(p); const c = cuentas(ap, r); const meses = ultimosMeses(6); const ser = porMes(ap, meses); const gastos = reparto(ap, 'gasto', r); const pend = cuentas(ap, { hasta: hoy() });
  const l = ap.filter((m) => dentro(m.fecha, r)).sort((a, b) => (a.fecha < b.fecha ? 1 : a.fecha > b.fecha ? -1 : 0)); const vacio = !ap.length;
  const abrir = (m) => { if (m.deCampana) { ir(`canal/${m.canalId}`); return; } const o = uno(s, 'mov', m.id); setForm({ item: { ...o, categoriaI: o.categoria, hecho: Boolean(o.pagado) } }); };
  return (
    <>
      {vacio ? <Vacio icono="euro" t="Las cuentas de este negocio">Apunta lo que entra y lo que cuesta. Verás el beneficio y, aparte, el dinero que se ha movido de verdad.</Vacio> : <>
        <Periodo v={p} on={setP} />
        <div className="tar resultado"><span>Beneficio estimado</span><strong className={c.beneficio < 0 ? 'mal' : ''}><Cifra v={c.beneficio} u="€" /></strong><div className="tres-d"><Dato l="Ingresos" v={c.ingresos} u="€" /><Dato l="Costes" v={c.costes} u="€" /><Dato l="Margen" v={c.margen} u="%" /></div></div>
        <button type="button" className="hueco caja" aria-expanded={exp} onClick={() => setExp(!exp)}><span><small>Flujo de caja</small><b className={c.caja < 0 ? 'mal' : ''}>{c.caja > 0 && '+'}{fmt(c.caja, '€')}</b></span>{(pend.porCobrar > 0 || pend.porPagar > 0) && <span>{pend.porCobrar > 0 && <small>Te deben {fmt(pend.porCobrar, '€')}</small>}{pend.porPagar > 0 && <small>Debes {fmt(pend.porPagar, '€')}</small>}</span>}<Icono n="abajo" t={16} />{exp && <p><strong>Ingresos</strong>: lo que has vendido. <strong>Beneficio</strong>: ingresos menos costes, aunque no te hayan pagado todavía. <strong>Flujo de caja</strong>: el dinero que ha entrado o salido de verdad, incluido el que pones o sacas tú. Se puede tener beneficio y quedarse sin caja.</p>}</button>
        <Seccion t="Evolución mensual"><div className="tar"><Columnas x={meses.map(mesCorto)} series={[{ nombre: 'Ingresos', puntos: ser.map((x) => x.ingresos) }, { nombre: 'Costes', puntos: ser.map((x) => x.costes) }]} /></div></Seccion>
        {gastos.length > 0 && <Seccion t="Distribución de gastos"><div className="tar"><Reparto partes={gastos.map(([k, v]) => ({ l: CAT_GASTO[k] || 'Otros gastos', v }))} /></div></Seccion>}
        {l.length > 0 && <Seccion t="Movimientos"><div className="lista">{l.slice(0, 60).map((m, i) => <button key={`${m.id}${m.n ?? ''}${i}`} type="button" className="fila corta" onClick={() => abrir(m)}><div><b>{m.deCampana ? uno(s, 'canal', m.canalId)?.nombre || 'Publicidad' : m.concepto || (m.clase === 'ingreso' ? CAT_INGRESO[m.categoria] : CAT_GASTO[m.categoria]) || CLASES[m.clase]}</b><small>{[fechaCorta(m.fecha), m.deCampana && 'desde Marketing', m.repite === 'mensual' && 'cada mes', m.repite === 'anual' && 'cada año', !m.pagado && 'pendiente'].filter(Boolean).join(', ')}</small></div><strong className={['ingreso', 'aporte'].includes(m.clase) ? 'bien' : ''}>{['ingreso', 'aporte'].includes(m.clase) ? '+' : '−'}{fmt(m.importe, '€')}</strong></button>)}</div></Seccion>}
      </>}
      <div className="atajos sep">{[['descarga', 'Importar CSV', 'importar'], ['reloj', 'Costes fijos', 'fijos']].map(([i, l, k]) => <button key={k} type="button" onClick={() => setVen(k)}><span><Icono n={i} t={20} /></span>{l}</button>)}</div>
      <Importar n={n} abierto={ven === 'importar'} cerrar={() => setVen(null)} /><Fijos n={n} abierto={ven === 'fijos'} cerrar={() => setVen(null)} />
      <Boton className="flota" icono="mas" onClick={() => setForm({})}>Movimiento</Boton>
      <Formulario abierto={Boolean(form)} cerrar={() => setForm(null)} titulo={form?.item ? 'Editar movimiento' : 'Nuevo movimiento'} campos={CAMPOS} inicial={form?.item} guardar={(v) => {
        const esN = normal(v); guardar('mov', { ...form.item, negocioId: n.id, clase: v.clase, importe: v.importe, concepto: v.concepto, categoria: v.clase === 'gasto' ? v.categoria || 'otros' : v.clase === 'ingreso' ? v.categoriaI || 'otros' : null, fecha: v.fecha, repite: esN ? v.repite : 'no', fin: esN && v.repite !== 'no' ? v.fin || null : null, pagado: !esN || v.repite !== 'no' ? v.fecha : v.hecho ? v.pagado || v.fecha : null }); avisar('Movimiento guardado');
      }} extra={() => form?.item && <Boton tono="ter" icono="papelera" onClick={() => { const x = uno(s, 'mov', form.item.id); setForm(null); quitar(x, { texto: x.repite !== 'no' ? 'Eliminado con todas sus repeticiones' : 'Movimiento eliminado' }); }}>Eliminar movimiento</Boton>} />
    </>
  );
}
