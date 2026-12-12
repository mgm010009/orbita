import { useState } from 'react';
import { guardar, lista, uno, useDatos } from '../../data/store.js';
import { cuentas, derivadas, dentro, metricasDe, minutos, totalesPub, valorMetrica, variacion } from '../../data/calculos.js';
import { CATEGORIAS, ESTADOS, ORDEN_ESTADOS } from '../../data/catalogo.js';
import { cambiar, fechaCorta, hoy, ir, masDias } from '../../lib/util.js';
import { Boton, Cabecera, Dato, Etiqueta, Mas, Menu, Panel, Seccion, Tira, Vacio, useAvisos } from '../../ui/base.jsx';
import { Cambio } from '../../ui/graficos.jsx';
import { Icono } from '../../ui/Icono.jsx';
import { Ficha, Insignia, Relaciones, colorDe, useApuntes, useBorrado } from '../comun/fichas.jsx';
import { FilasActividad } from '../comun/Actividad.jsx';
import { exportarNegocio } from '../comun/exportar.js';
import { AyudaIA } from '../comun/AyudaIA.jsx';
import { resumenParaIA } from '../../ia/contexto.js';
import { Marketing } from './Marketing.jsx';
import { Cifras } from './Cifras.jsx';
import { Mejoras } from './Mejoras.jsx';
import { Ideas } from './Ideas.jsx';
import { Dinero } from './Dinero.jsx';
import { Tiempo } from './Tiempo.jsx';
import { PanelDinero, Semana, SinIngresos, tieneIngresos } from './Pulso.jsx';
import { Fijos, Importar, Mando } from './Gestion.jsx';

const TABS = [['resumen', 'Resumen'], ['marketing', 'Marketing'], ['cifras', 'Cifras'], ['mejoras', 'Mejoras'], ['ideas', 'Ideas'], ['dinero', 'Dinero'], ['tiempo', 'Tiempo']];
const P = { resumen: Resumen, marketing: Marketing, cifras: Cifras, mejoras: Mejoras, ideas: Ideas, dinero: Dinero, tiempo: Tiempo };

export function Negocio({ id, sub }) {
  const s = useDatos(); const n = uno(s, 'negocio', id); const [edita, setEdita] = useState(false); const [est, setEst] = useState(false);
  const { avisar } = useAvisos(); const quitar = useBorrado();
  if (!n) return <><Cabecera titulo="Negocio" atras="negocios" /><Vacio t="Este negocio ya no existe" accion={<Boton tono="sec" onClick={() => ir('negocios')}>Ver mi cartera</Boton>} /></>;
  const tab = P[sub] ? sub : 'resumen'; const Vista = P[tab];
  return (
    <div style={{ '--c': colorDe(n) }}>
      <Cabecera titulo="" atras="negocios" acciones={<Menu ops={[
        { i: 'editar', l: 'Editar ficha', on: () => setEdita(true) }, { i: 'compartir', l: 'Exportar ficha', on: () => exportarNegocio(s, n) },
        n.archivado ? { i: 'recuperar', l: 'Recuperar', on: () => { guardar('negocio', { ...n, archivado: false }); avisar('Vuelve a estar en tu cartera'); } } : { i: 'archivar', l: 'Archivar', on: () => { guardar('negocio', { ...n, archivado: true }); ir('negocios'); avisar('Archivado. Lo tienes en el filtro «Archivo»'); } },
        { i: 'papelera', l: 'Eliminar', peligro: true, on: () => quitar(n, { pregunta: `Se borrarán «${n.nombre}» y todo lo que contiene: campañas, cifras, dinero, mejoras y horas. Si solo quieres apartarlo, archívalo.`, texto: 'Negocio eliminado', luego: () => ir('negocios') }) },
      ]} />} />
      <div className="nhero"><Insignia n={n} t={68} /><div><h1>{n.nombre}</h1><small>{CATEGORIAS[n.categoria].nombre}{n.inicio && `, desde ${fechaCorta(n.inicio)}`}</small></div></div>
      <button type="button" className="ruta-e" onClick={() => setEst(true)} aria-label={`Estado: ${ESTADOS[n.estado].nombre}. Cambiar`}>{ORDEN_ESTADOS.slice(0, 5).map((k, i) => <i key={k} className={i <= ORDEN_ESTADOS.indexOf(n.estado) && ORDEN_ESTADOS.indexOf(n.estado) < 5 ? 'on' : ''} />)}<Etiqueta color={ESTADOS[n.estado].color}>{ESTADOS[n.estado].nombre}{n.archivado && ', archivado'}</Etiqueta><Icono n="abajo" t={15} /></button>
      <div className="pega"><Tira tipo="subt" ops={TABS} v={tab} on={(k) => cambiar(`negocio/${id}/${k}`)} /></div>
      <div key={tab} className="vista"><Vista n={n} s={s} editar={() => setEdita(true)} /></div>
      <Ficha tipo="negocio" abierto={edita} cerrar={() => setEdita(false)} item={n} />
      <Panel abierto={est} cerrar={() => setEst(false)} titulo="¿En qué punto está?"><div className="menu">{ORDEN_ESTADOS.map((k) => <button key={k} type="button" aria-pressed={n.estado === k} onClick={() => { setEst(false); if (k !== n.estado) { guardar('negocio', { ...n, estado: k }); avisar(`${n.nombre}: ${ESTADOS[k].nombre.toLowerCase()}`); } }}><Etiqueta color={ESTADOS[k].color}><span className="est-n">{ESTADOS[k].nombre}</span></Etiqueta>{n.estado === k && <Icono n="ok" t={18} />}</button>)}</div></Panel>
    </div>
  );
}

function Resumen({ n, s, editar }) {
  const [sem, setSem] = useState(false); const [ven, setVen] = useState(null);
  const h = hoy(); const r = { desde: masDias(h, -29), hasta: h }; const a = { desde: masDias(h, -59), hasta: masDias(h, -30) };
  const ap = useApuntes(n.id); const c = cuentas(ap, r); const ca = cuentas(ap, a); const datos = lista(s, 'dato').filter((d) => d.negocioId === n.id);
  const clave = metricasDe(n).map((m) => ({ m, v: valorMetrica(datos, m, r), x: variacion(valorMetrica(datos, m, r), valorMetrica(datos, m, a)) })).filter((x) => x.v !== null).slice(0, 4);
  const mej = lista(s, 'mejora').filter((m) => m.negocioId === n.id); const pend = mej.filter((m) => ['problema', 'debilidad', 'error'].includes(m.clase) && ['pendiente', 'investigando'].includes(m.estado)).sort((x, y) => ({ alta: 0, media: 1, baja: 2 }[x.prioridad] - { alta: 0, media: 1, baja: 2 }[y.prioridad])).slice(0, 3);
  const hechas = mej.filter((m) => m.estado === 'solucionado').sort((x, y) => y.editado - x.editado).slice(0, 2); const pub = derivadas(totalesPub(lista(s, 'registro').filter((x) => x.negocioId === n.id && dentro(x.fecha, r))));
  const min = minutos(lista(s, 'sesion').filter((x) => x.negocioId === n.id), r); const ver = (k) => cambiar(`negocio/${n.id}/${k}`);
  const textos = [['propuesta', 'Propuesta de valor'], ['publico', 'Público objetivo'], ['modelo', 'Modelo de negocio'], ['notas', 'Notas']].filter(([k]) => n[k]);
  const hay = c.ingresos || c.costes || clave.length || min || pub.cpa;
  return (
    <>
      <Mando n={n} abrirSemana={() => setSem(true)} abrirFijos={() => setVen('fijos')} />
      <div className="atajos">{[['pluma', 'Apuntar la semana', () => setSem(true)], ['descarga', 'Importar ventas', () => setVen('importar')], ['reloj', 'Costes fijos', () => setVen('fijos')], ['llave', 'Un problema', () => cambiar(`negocio/${n.id}/mejoras`)]].map(([i, l, f]) => <button key={l} type="button" onClick={f}><span><Icono n={i} t={20} /></span>{l}</button>)}</div>
      <Semana n={n} s={s} abierto={sem} cerrar={() => setSem(false)} />
      <Importar n={n} abierto={ven === 'importar'} cerrar={() => setVen(null)} />
      <Fijos n={n} abierto={ven === 'fijos'} cerrar={() => setVen(null)} />
      {!tieneIngresos(ap) && <Seccion t="Camino al primer ingreso"><SinIngresos n={n} ap={ap} /></Seccion>}
      <Seccion t="Últimos 30 días">
        {hay ? <div className="mosaico">
          {(c.ingresos || c.costes) ? <button type="button" onClick={() => ver('dinero')}><Dato l="Resultado" v={c.beneficio} u="€" tono={c.beneficio < 0 ? 'mal' : ''} /><Cambio v={variacion(c.beneficio, ca.beneficio)} texto="" /></button> : null}
          {clave.map(({ m, v, x }) => <button key={m.id} type="button" onClick={() => ver('cifras')}><Dato l={m.nombre} v={v} u={m.u} /><Cambio v={x} menosMejor={m.menosMejor} texto="" /></button>)}
          {pub.cpa && <button type="button" onClick={() => ver('marketing')}><Dato l="Coste por cliente" v={pub.cpa.v} u="€" /></button>}
          {min > 0 && <button type="button" onClick={() => ver('tiempo')}><Dato l="Tiempo dedicado" v={min} u="min" /></button>}
        </div> : <div className="arranca">{[['cifras', 'grafico', 'Apunta tus primeras cifras', CATEGORIAS[n.categoria].metricas.length + ' indicadores listos para este tipo de negocio'], ['marketing', 'megafono', 'Añade un canal de publicidad', 'Para saber cuál te trae clientes'], ['mejoras', 'llave', 'Anota qué no funciona', 'Y cómo podrías arreglarlo']].map(([k, i, t, d]) => <button key={k} type="button" className="fila" onClick={() => ver(k)}><span className="ic"><Icono n={i} t={19} /></span><div><b>{t}</b><small>{d}</small></div><Icono n="sig" t={16} /></button>)}</div>}
      </Seccion>
      {tieneIngresos(ap) && <PanelDinero n={n} />}
      {pend.length > 0 && <Seccion t="Problemas pendientes" accion={<Mas onClick={() => ver('mejoras')} />}><div className="lista">{pend.map((m) => <button key={m.id} type="button" className="fila" onClick={() => ver('mejoras')}><span className={`prio ${m.prioridad}`} /><div><b>{m.titulo}</b>{m.solucion && <small>{m.solucion}</small>}</div></button>)}</div></Seccion>}
      {hechas.length > 0 && <Seccion t="Últimas mejoras"><div className="lista">{hechas.map((m) => <button key={m.id} type="button" className="fila" onClick={() => ver('mejoras')}><span className="ic" style={{ '--c': 'var(--bien)' }}><Icono n="ok" t={18} /></span><div><b>{m.titulo}</b>{m.resultado && <small>{m.resultado}</small>}</div></button>)}</div></Seccion>}
      {hay ? <AyudaIA titulo="Analizar con IA" texto="Lee las cifras de este negocio y propone qué mejorar." tarea="analisis" refId={`negocio:${n.id}`} contexto={() => resumenParaIA(s, n)} /> : null}
      {(n.descripcion || n.objetivos) && <Seccion t="De qué va"><p className="texto">{n.descripcion}</p>{n.objetivos && <ul className="metas sep">{n.objetivos.split('\n').filter((x) => x.trim()).map((o, i) => <li key={i}><Icono n="diana" t={18} /><span>{o.replace(/^[-•]\s*/, '')}</span></li>)}</ul>}</Seccion>}
      {textos.length > 0 && <Seccion t="La ficha" accion={<Mas onClick={editar}>Editar</Mas>}><dl className="defs">{textos.map(([k, l]) => <div key={k}><dt>{l}</dt><dd>{n[k]}</dd></div>)}</dl></Seccion>}
      <Relaciones de={`negocio:${n.id}`} tipos={['articulo', 'investigacion', 'idea', 'recurso', 'simulacion', 'modelo']} />
      <Seccion t="Historial"><FilasActividad negocioId={n.id} max={6} /></Seccion>
    </>
  );
}
