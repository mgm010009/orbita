import { useState } from 'react';
import { guardar, lista, useDatos } from '../../data/store.js';
import { cuentas, metricasDe, minutos, porMes, reparto, serieMetrica, valorMetrica } from '../../data/calculos.js';
import { CATEGORIAS, CAT_GASTO, ESTADOS, SERIES } from '../../data/catalogo.js';
import { cambiar, cx, fmt, hoy, ir, masDias, masMeses, mesCorto, ultimosMeses } from '../../lib/util.js';
import { Boton, BotonIcono, Cabecera, Cifra, Dato, Etiqueta, Seccion, Segmentos, Tira, Vacio, useAvisos } from '../../ui/base.jsx';
import { Barras, Chispa, Columnas, Reparto } from '../../ui/graficos.jsx';
import { Icono } from '../../ui/Icono.jsx';
import { Ficha, Insignia, colorDe, useApuntes } from '../comun/fichas.jsx';

const FILTROS = { todos: ['Todos', (n) => !n.archivado], activo: ['Activos', (n) => !n.archivado && n.estado === 'activo'], camino: ['En desarrollo', (n) => !n.archivado && ['desarrollo', 'lanzamiento'].includes(n.estado)], ideas: ['Ideas', (n) => !n.archivado && ['idea', 'investigacion'].includes(n.estado)], parados: ['Parados', (n) => !n.archivado && ['pausado', 'finalizado'].includes(n.estado)], archivo: ['Archivo', (n) => n.archivado] };
const PESO = ['activo', 'lanzamiento', 'desarrollo', 'investigacion', 'idea', 'pausado', 'finalizado'];

export function Negocios({ sub }) {
  const s = useDatos(); const [form, setForm] = useState(false); const { avisar } = useAvisos();
  const f = FILTROS[sub] ? sub : 'todos'; const todos = lista(s, 'negocio');
  const l = todos.filter(FILTROS[f][1]).sort((a, b) => PESO.indexOf(a.estado) - PESO.indexOf(b.estado) || b.editado - a.editado);
  const fichas = Object.entries(FILTROS).map(([k, [n, fn]]) => [k, n, { n: todos.filter(fn).length }]).filter(([k, , x]) => k === 'todos' || k === f || x.n);
  return (
    <>
      <Cabecera titulo="Negocios" acciones={<BotonIcono n="grafico" l="Comparar negocios" onClick={() => ir('panorama')} />} />
      {todos.length > 0 && <Tira ops={fichas} v={f} on={(k) => cambiar(k === 'todos' ? 'negocios' : `negocios/${k}`)} />}
      <div className="pila cartera">
        {l.map((n, i) => <Tarjeta key={n.id} n={n} i={i} s={s} archivado={f === 'archivo'} recuperar={() => { guardar('negocio', { ...n, archivado: false }); avisar(`${n.nombre} vuelve a tu cartera`); }} />)}
        {!l.length && (todos.length ? <Vacio t="Nada por aquí">Ningún negocio está en este grupo.</Vacio> : <Vacio t="Tu cartera está vacía">Añade una app, una tienda, un canal o una simple idea. Cada negocio tendrá su ficha con marketing, cifras, mejoras, dinero y tiempo.</Vacio>)}
      </div>
      <Boton className="flota" icono="mas" onClick={() => setForm(true)}>Nuevo negocio</Boton>
      <Ficha tipo="negocio" abierto={form} cerrar={() => setForm(false)} luego={(x) => ir(`negocio/${x.id}`)} />
    </>
  );
}

// La cifra que mejor cuenta cómo va: la primera métrica con datos.
export function principal(s, n) {
  const datos = lista(s, 'dato').filter((d) => d.negocioId === n.id); const meses = ultimosMeses(6);
  for (const m of metricasDe(n)) { const v = valorMetrica(datos, m, { desde: masDias(hoy(), -29), hasta: hoy() }); if (v !== null) return { m, v, serie: serieMetrica(datos, m, meses) }; }
  return null;
}
function Tarjeta({ n, i, s, archivado, recuperar }) {
  const p = principal(s, n); const abiertos = lista(s, 'mejora').filter((m) => m.negocioId === n.id && ['pendiente', 'investigando'].includes(m.estado)).length;
  return (
    <div className={cx('neg', ['pausado', 'finalizado'].includes(n.estado) && 'apagado')} style={{ '--c': colorDe(n), animationDelay: `${Math.min(i, 8) * 45}ms` }}>
      <button type="button" onClick={() => ir(`negocio/${n.id}`)}>
        <Insignia n={n} t={50} />
        <div className="neg-t"><b>{n.nombre}</b><small>{CATEGORIAS[n.categoria].nombre}</small><span className="neg-e"><Etiqueta color={ESTADOS[n.estado].color}>{ESTADOS[n.estado].nombre}</Etiqueta>{abiertos > 0 && <Etiqueta><Icono n="llave" t={13} />{abiertos}</Etiqueta>}</span></div>
        {p && <div className="neg-d"><Chispa puntos={p.serie} color={colorDe(n)} /><b>{fmt(p.v, p.m.u, true)}</b><small>{p.m.nombre}</small></div>}
        {!p && <Icono n="sig" t={17} />}
      </button>
      {archivado && <button type="button" className="neg-r" onClick={recuperar}><Icono n="recuperar" t={17} />Recuperar</button>}
    </div>
  );
}

const PERIODOS = { mes: ['Este mes', 1], tri: ['3 meses', 3], anio: ['12 meses', 12], todo: ['Todo', null] };
export const rango = (k) => { const n = PERIODOS[k][1]; return n ? { desde: `${masMeses(`${hoy().slice(0, 7)}-01`, 1 - n)}`, hasta: hoy() } : { hasta: hoy() }; };
export const Periodo = ({ v, on }) => <Segmentos ops={Object.entries(PERIODOS).map(([k, x]) => [k, x[0]])} v={v} on={on} />;

export function Panorama() {
  const s = useDatos(); const [p, setP] = useState('mes'); const [ver, setVer] = useState('resultado'); const r = rango(p);
  const todos = useApuntes(); const negocios = lista(s, 'negocio').filter((n) => !n.archivado); const vivos = new Set(negocios.map((n) => n.id)); const ap = todos.filter((a) => vivos.has(a.negocioId));
  const c = cuentas(ap, r); const meses = ultimosMeses(6); const ser = porMes(ap, meses); const ses = lista(s, 'sesion').filter((x) => vivos.has(x.negocioId));
  const filas = negocios.map((n) => { const q = cuentas(ap.filter((a) => a.negocioId === n.id), r); const m = minutos(ses.filter((x) => x.negocioId === n.id), r); return { id: n.id, l: n.nombre, resultado: q.beneficio, ingresos: q.ingresos, horas: m / 60, hora: m >= 60 ? q.beneficio / (m / 60) : null, hay: q.ingresos || q.costes || m }; }).filter((f) => f.hay);
  const V = { resultado: ['Resultado', '€'], ingresos: ['Ingresos', '€'], horas: ['Horas', 'h'], hora: ['Por hora', '€'] }[ver];
  const datos = filas.filter((f) => f[ver] !== null).map((f) => ({ id: f.id, l: f.l, v: f[ver], color: f[ver] < 0 ? SERIES[1] : SERIES[0] })).sort((a, b) => b.v - a.v); const gastos = reparto(ap, 'gasto', r);
  return (
    <>
      <Cabecera titulo="Panorama" sub="Todos tus negocios juntos" atras="negocios" />
      <Periodo v={p} on={setP} />
      {!todos.length && !ses.length ? <div className="sec"><Vacio icono="grafico" t="Aún no hay nada que comparar">Apunta ingresos, gastos u horas dentro de un negocio y aquí verás cuál te compensa más.</Vacio></div> : <>
        <div className="tar resultado"><span>Resultado estimado</span><strong className={c.beneficio < 0 ? 'mal' : ''}><Cifra v={c.beneficio} u="€" /></strong><div className="dos"><Dato l="Ingresos" v={c.ingresos} u="€" /><Dato l="Costes" v={c.costes} u="€" /></div></div>
        {filas.length > 0 && <Seccion t="Compara tus negocios"><Segmentos ops={[['resultado', 'Resultado'], ['ingresos', 'Ingresos'], ['horas', 'Horas'], ['hora', '€ por hora']]} v={ver} on={setVer} /><div className="tar sep">{datos.length ? <Barras datos={datos} u={V[1]} alTocar={(d) => ir(`negocio/${d.id}`)} /> : <p className="flojo">Para calcularlo hace falta al menos una hora apuntada en el periodo.</p>}</div></Seccion>}
        <Seccion t="Ingresos y costes por mes"><div className="tar"><Columnas x={meses.map(mesCorto)} series={[{ nombre: 'Ingresos', puntos: ser.map((x) => x.ingresos) }, { nombre: 'Costes', puntos: ser.map((x) => x.costes) }]} /></div></Seccion>
        {gastos.length > 0 && <Seccion t="En qué se va el dinero"><div className="tar"><Reparto partes={gastos.map(([k, v]) => ({ l: CAT_GASTO[k] || k, v }))} /></div></Seccion>}
        <p className="flojo sep">Son estimaciones con lo que has apuntado. No incluyen impuestos ni tu dinero personal.</p>
      </>}
    </>
  );
}
