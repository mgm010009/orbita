import { useState } from 'react';
import { guardar, lista, uno } from '../../data/store.js';
import { cuentas, minutos } from '../../data/calculos.js';
import { SERIES } from '../../data/catalogo.js';
import { fechaCorta, fmt, hoy, ir, iso, masDias, mesCorto, toDate, ultimosMeses } from '../../lib/util.js';
import { Boton, Cifra, Dato, Seccion, Vacio, useAvisos } from '../../ui/base.jsx';
import { Barras, Columnas } from '../../ui/graficos.jsx';
import { Formulario } from '../../ui/formulario.jsx';
import { Icono } from '../../ui/Icono.jsx';
import { useApuntes, useBorrado } from '../comun/fichas.jsx';
import { Periodo, rango } from './Negocios.jsx';

const CAMPOS = [{ k: 'minutos', l: 'Cuánto tiempo', t: 'duracion', req: true, def: 60 }, { k: 'nota', l: 'En qué', t: 'texto', ph: 'Grabar vídeos, programar…', largo: 100 }, { k: 'fecha', l: 'Día', t: 'fecha', req: true, ayuda: 'Si apuntas una semana entera, pon su último día' }];
const lunes = (s) => { const d = toDate(s); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return iso(d); };

export function Tiempo({ n, s }) {
  const [form, setForm] = useState(null); const [p, setP] = useState('mes'); const { avisar } = useAvisos(); const quitar = useBorrado();
  const todas = lista(s, 'sesion'); const l = todas.filter((x) => x.negocioId === n.id).sort((a, b) => (a.fecha < b.fecha ? 1 : a.fecha > b.fecha ? -1 : b.creado - a.creado)); const r = rango(p); const min = minutos(l, r); const total = minutos(l); const c = cuentas(useApuntes(n.id), r);
  const largo = p === 'anio' || p === 'todo'; const sem = Array.from({ length: 8 }, (_, i) => masDias(lunes(hoy()), (i - 7) * 7)); const meses = ultimosMeses(8);
  const pts = largo ? meses.map((m) => minutos(l, { desde: `${m}-01`, hasta: `${m}-31` }) / 60) : sem.map((d) => minutos(l, { desde: d, hasta: masDias(d, 6) }) / 60);
  const comp = lista(s, 'negocio').filter((x) => !x.archivado || x.id === n.id).map((x) => ({ id: x.id, l: x.nombre, v: minutos(todas.filter((q) => q.negocioId === x.id), r) / 60, color: x.id === n.id ? SERIES[0] : '#5b6c93' })).filter((x) => x.v > 0).sort((a, b) => b.v - a.v);
  return (
    <>
      {!l.length ? <Vacio icono="reloj" t="¿Cuánto te cuesta en horas?">Apunta tus ratos de trabajo y sabrás cuánto ganas por hora en cada negocio. Basta con una cifra aproximada por semana.</Vacio> : <>
        <Periodo v={p} on={setP} />
        <div className="tar resultado"><span>Tiempo dedicado</span><strong><Cifra v={min} u="min" /></strong><div className="dos"><Dato l="Resultado por hora" v={min >= 60 && (c.ingresos || c.costes) ? c.beneficio / (min / 60) : null} u="€" sub={min < 60 ? 'Falta al menos 1 h' : !(c.ingresos || c.costes) ? 'Falta apuntar dinero' : 'Beneficio ÷ horas'} /><Dato l="Desde el principio" v={total} u="min" /></div></div>
        <Seccion t={largo ? 'Horas por mes' : 'Horas por semana'}><div className="tar"><Columnas key={String(largo)} x={largo ? meses.map(mesCorto) : sem.map((d) => fechaCorta(d).replace(/ \d{4}$/, ''))} series={[{ nombre: 'Horas', puntos: pts }]} u="h" alto={150} /></div></Seccion>
        {comp.length > 1 && <Seccion t="Frente a tus otros negocios"><div className="tar"><Barras datos={comp} u="h" alTocar={(d) => ir(`negocio/${d.id}/tiempo`)} /></div></Seccion>}
        <Seccion t="Sesiones"><div className="lista">{l.slice(0, 40).map((x) => <button key={x.id} type="button" className="fila corta" onClick={() => setForm({ item: x })}><div><b>{x.nota || 'Trabajo'}</b><small>{fechaCorta(x.fecha)}</small></div><strong>{fmt(x.minutos, 'min')}</strong><Icono n="editar" t={15} /></button>)}</div></Seccion>
      </>}
      <Boton className="flota" icono="mas" onClick={() => setForm({})}>Apuntar horas</Boton>
      <Formulario abierto={Boolean(form)} cerrar={() => setForm(null)} titulo={form?.item ? 'Editar sesión' : 'Apuntar horas'} campos={CAMPOS} inicial={form?.item} guardar={(v) => { guardar('sesion', { ...form.item, ...v, negocioId: n.id }); avisar('Tiempo guardado'); }} extra={() => form?.item && <Boton tono="ter" icono="papelera" onClick={() => { const x = uno(s, 'sesion', form.item.id); setForm(null); quitar(x, { texto: 'Sesión eliminada' }); }}>Eliminar sesión</Boton>} />
    </>
  );
}
