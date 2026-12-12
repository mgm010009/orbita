// Gestión con menos teclear: estado calculado solo, acciones recomendadas, previsión,
// importar ventas y gastos desde un archivo y costes fijos con un toque.
import { useState } from 'react';
import { aplicar, guardar, lista, useDatos } from '../../data/store.js';
import { apuntes, cuentas, derivadas, totalesPub } from '../../data/calculos.js';
import { CAT_GASTO, CAT_INGRESO, CANALES } from '../../data/catalogo.js';
import { cambiar, cx, fmt, hash, hoy, ir, masDias, mesDe, parseNum, toDate, uid } from '../../lib/util.js';
import { Anillo, Boton, Panel, Progreso, useAvisos } from '../../ui/base.jsx';
import { Icono } from '../../ui/Icono.jsx';
import { HITOS } from './Pulso.jsx';

const de = (s, t, n) => lista(s, t).filter((x) => x.negocioId === n.id);
const ultimoDato = (s, n) => ['dato', 'registro', 'mov', 'sesion'].flatMap((t) => de(s, t, n)).reduce((m, x) => Math.max(m, x.creado || 0), 0);

// ---------- Estado del negocio: una nota de 0 a 100 que se calcula sola ----------
export function salud(s, n) {
  const h = hoy(); const ap = apuntes(de(s, 'mov', n), de(s, 'registro', n), h);
  const r = { desde: masDias(h, -29), hasta: h }; const c = cuentas(ap, r); const prev = cuentas(ap, { desde: masDias(h, -59), hasta: masDias(h, -30) });
  const f = [];
  if (c.ingresos > 0) { const m = c.margen ?? 0; let p = m >= 30 ? 30 : m >= 15 ? 22 : m >= 0 ? 14 : 4; if (prev.ingresos > 0) p += c.ingresos >= prev.ingresos ? 10 : c.ingresos >= prev.ingresos * 0.8 ? 5 : 0; else p += 6; f.push(['Dinero', Math.min(40, p), 40, m >= 15 ? `Margen del ${Math.round(m)} %` : m >= 0 ? `Margen ajustado: ${Math.round(m)} %` : 'Pierde dinero este mes']); } else { const hh = HITOS.filter(([k]) => n.hitos?.[k]).length; f.push(['Avance', Math.round((hh / HITOS.length) * 34) + 6, 40, `${hh} de ${HITOS.length} hitos hacia el primer ingreso`]); }
  const dias = Math.floor((Date.now() - Math.max(ultimoDato(s, n), n.creado)) / 864e5); f.push(['Seguimiento', dias <= 7 ? 20 : dias <= 14 ? 13 : dias <= 30 ? 6 : 0, 20, dias <= 7 ? 'Datos al día' : `${dias} días sin apuntar nada`]);
  const abiertos = de(s, 'mejora', n).filter((m) => ['pendiente', 'investigando'].includes(m.estado) && ['problema', 'debilidad', 'error'].includes(m.clase)); const altos = abiertos.filter((m) => m.prioridad === 'alta').length;
  f.push(['Problemas', Math.max(0, 20 - altos * 8 - (abiertos.length - altos) * 3), 20, altos ? `${altos} de prioridad alta sin resolver` : abiertos.length ? `${abiertos.length} abiertos, ninguno urgente` : 'Nada urgente abierto']);
  const regs = de(s, 'registro', n).filter((x) => x.fecha >= r.desde); const d = derivadas(totalesPub(regs));
  f.push(['Captación', !regs.length ? 10 : d.roas ? (d.roas.v >= 2 ? 20 : d.roas.v >= 1 ? 14 : 5) : d.cpa ? 14 : 10, 20, !regs.length ? 'Sin datos de publicidad recientes' : d.roas ? `Retorno de ${fmt(d.roas.v, 'x')}` : d.cpa ? `Coste por cliente: ${fmt(d.cpa.v, '€')}` : 'Con datos, sin ventas atribuidas']);
  const total = f.reduce((t, x) => t + x[1], 0);
  return { total, factores: f, nivel: total >= 70 ? ['Va bien', 'var(--bien)'] : total >= 45 ? ['Necesita atención', 'var(--ojo)'] : ['En riesgo', 'var(--mal)'] };
}

// ---------- Qué hacer ahora: recomendaciones a partir de lo que hay apuntado ----------
export function acciones(s, n) {
  const h = hoy(); const out = []; const ruta = (t) => `negocio/${n.id}/${t}`;
  const ap = apuntes(de(s, 'mov', n), de(s, 'registro', n), h);
  const dias = Math.floor((Date.now() - Math.max(ultimoDato(s, n), n.creado)) / 864e5);
  if (dias >= 7) out.push({ p: 3, i: 'pluma', t: 'Apunta cómo ha ido la semana', d: `Hace ${dias} días del último dato. Un minuto basta.`, a: ['Apuntar', 'semana'] });
  const altos = de(s, 'mejora', n).filter((m) => m.prioridad === 'alta' && ['pendiente', 'investigando'].includes(m.estado) && ['problema', 'debilidad', 'error'].includes(m.clase));
  altos.slice(0, 2).forEach((m) => out.push({ p: 4, i: 'alerta', t: m.titulo, d: m.solucion ? `Prueba: ${m.solucion}` : 'Prioridad alta y sin solución propuesta', a: ['Ver', ruta('mejoras')] }));
  for (const c of de(s, 'canal', n)) {
    const rr = de(s, 'registro', n).filter((x) => x.canalId === c.id); const a = derivadas(totalesPub(rr.filter((x) => x.fecha >= masDias(h, -29)))); const b = derivadas(totalesPub(rr.filter((x) => x.fecha < masDias(h, -29) && x.fecha >= masDias(h, -59))));
    if (a.roas && a.roas.v < 1) out.push({ p: 4, i: 'megafono', t: `${c.nombre} pierde dinero`, d: `Vende ${fmt(a.roas.v, '€')} por cada euro. Para, cambia el anuncio o el público.`, a: ['Revisar', `canal/${c.id}`] });
    else if (a.cpa && b.cpa && a.cpa.v > b.cpa.v * 1.3) out.push({ p: 3, i: 'megafono', t: `${c.nombre}: cada cliente cuesta más`, d: `De ${fmt(b.cpa.v, '€')} a ${fmt(a.cpa.v, '€')} en un mes. Suele ser cansancio del anuncio.`, a: ['Revisar', `canal/${c.id}`] });
  }
  const mes = cuentas(ap, { desde: `${mesDe(h)}-01`, hasta: h });
  if (mes.ingresos > 0 && mes.margen !== null && mes.margen < 15) out.push({ p: 3, i: 'euro', t: 'El margen está muy justo', d: `Te queda un ${Math.round(mes.margen)} % de lo que ingresas. Mira el reparto de gastos.`, a: ['Ver dinero', ruta('dinero')] });
  const pv = prevision(ap, n); if (pv && n.objetivoMes && pv.proy < n.objetivoMes * 0.9) out.push({ p: 2, i: 'diana', t: 'No llegas al objetivo del mes a este ritmo', d: `Previsión: ${fmt(pv.proy, '€')} de ${fmt(n.objetivoMes, '€')}. Faltan ${fmt(Math.max(0, n.objetivoMes - pv.hecho), '€')}.`, a: ['Ver dinero', ruta('dinero')] });
  if (!ap.some((m) => m.clase === 'ingreso')) { const sig = HITOS.find(([k]) => !n.hitos?.[k]); if (sig) out.push({ p: 2, i: 'diana', t: `Siguiente hito: ${sig[1]}`, d: sig[2], a: ['Ver hitos', ruta('resumen')] }); }
  if (!de(s, 'canal', n).length && n.estado !== 'idea') out.push({ p: 1, i: 'megafono', t: 'Añade cómo te encuentran los clientes', d: 'Un canal por vía: redes, anuncios, boca a boca…', a: ['Añadir', ruta('marketing')] });
  if (!de(s, 'mov', n).some((m) => m.repite && m.repite !== 'no')) out.push({ p: 1, i: 'reloj', t: 'Configura tus costes fijos una vez', d: 'Hosting, herramientas, cuota… y se suman solos cada mes.', a: ['Configurar', 'fijos'] });
  return out.sort((a, b) => b.p - a.p).slice(0, 5);
}

// Previsión del mes al ritmo actual.
export function prevision(ap, n) {
  const h = hoy(); const d = toDate(h); const dias = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate(); const dia = d.getDate();
  const hecho = cuentas(ap, { desde: `${mesDe(h)}-01`, hasta: h }).ingresos; if (!hecho) return null;
  return { hecho, proy: dia >= 3 ? (hecho / dia) * dias : hecho, dia, dias, obj: n.objetivoMes };
}

export function Mando({ n, abrirSemana, abrirFijos }) {
  const s = useDatos(); const sa = salud(s, n); const ac = acciones(s, n); const ap = apuntes(de(s, 'mov', n), de(s, 'registro', n), hoy()); const pv = prevision(ap, n);
  const hacer = (a) => (a[1] === 'semana' ? abrirSemana() : a[1] === 'fijos' ? abrirFijos() : a[1].includes('/') && a[1].startsWith(`negocio/${n.id}/`) ? cambiar(a[1]) : ir(a[1]));
  return (
    <>
      <div className="mando">
        <Anillo v={sa.total / 100} t={86} g={7} color={sa.nivel[1]}><span className="mando-n">{sa.total}</span></Anillo>
        <div><small>Estado del negocio</small><b style={{ color: sa.nivel[1] }}>{sa.nivel[0]}</b><ul>{sa.factores.map(([l, v, m, d]) => <li key={l}><span>{l}</span><Progreso v={v / m} color={v / m >= 0.7 ? 'var(--bien)' : v / m >= 0.4 ? 'var(--ojo)' : 'var(--mal)'} /><em title={d}>{d}</em></li>)}</ul></div>
      </div>
      {pv && <div className="prev"><div><small>Este mes, a este ritmo</small><b>{fmt(pv.proy, '€', true)}</b><span>{fmt(pv.hecho, '€', true)} ingresados en {pv.dia} de {pv.dias} días</span></div>{pv.obj > 0 && <div className="prev-o"><Progreso v={pv.hecho / pv.obj} color={pv.proy >= pv.obj ? 'var(--bien)' : 'var(--ojo)'} /><em>{Math.round((pv.hecho / pv.obj) * 100)} % del objetivo</em></div>}</div>}
      {ac.length > 0 && <div className="hacer"><h3>Qué hacer ahora</h3>{ac.map((a) => <button key={a.t} type="button" className={cx('hacer-i', `p${a.p}`)} onClick={() => hacer(a.a)}><span className="ic"><Icono n={a.i} t={18} /></span><div><b>{a.t}</b><small>{a.d}</small></div><em>{a.a[0]}<Icono n="sig" t={13} /></em></button>)}</div>}
    </>
  );
}

// ---------- Costes fijos con un toque ----------
const FIJOS = [['Dominio y web', 'herramientas', 15], ['Hosting o tienda online', 'herramientas', 39], ['Correo y ofimática', 'herramientas', 7], ['Herramienta de diseño', 'herramientas', 12], ['Gestoría', 'otros', 60], ['Cuota de autónomos', 'otros', 200], ['Seguro', 'otros', 20], ['Publicidad fija', 'publicidad', 150], ['Software del sector', 'suscripciones', 29], ['Alquiler o coworking', 'otros', 250]];
export function Fijos({ n, abierto, cerrar }) {
  const s = useDatos(); const { avisar } = useAvisos(); const ya = de(s, 'mov', n).filter((m) => m.repite === 'mensual' && m.clase === 'gasto' && !m.fin);
  const [sel, setSel] = useState({}); const pon = (k, v) => setSel((a) => ({ ...a, [k]: v }));
  const total = ya.reduce((t, m) => t + m.importe, 0);
  const ok = () => { const l = Object.entries(sel).filter(([, v]) => v !== undefined && parseNum(v) > 0); if (!l.length) { cerrar(); return; } const ini = `${mesDe(hoy())}-01`; aplicar(l.map(([k, v]) => { const [c, cat] = FIJOS.find((f) => f[0] === k); return { put: { id: uid(), tipo: 'mov', creado: Date.now(), editado: Date.now(), negocioId: n.id, clase: 'gasto', categoria: cat, concepto: c, importe: parseNum(v), fecha: ini, pagado: ini, repite: 'mensual', fin: null } }; })); avisar(`${l.length} ${l.length === 1 ? 'coste fijo añadido' : 'costes fijos añadidos'}: se apuntan solos cada mes`); setSel({}); cerrar(); };
  return (
    <Panel abierto={abierto} cerrar={cerrar} titulo="Costes fijos" alto pie={<><Boton tono="sec" onClick={cerrar}>Cancelar</Boton><Boton onClick={ok}>Añadir</Boton></>}>
      <p className="flojo">Marca los que pagas cada mes y ajusta el importe. Se apuntarán solos desde este mes, sin que tengas que volver a escribirlos.</p>
      {ya.length > 0 && <div className="hueco sep"><small className="flojo">Ya tienes {ya.length}: {fmt(total, '€')} al mes</small><p className="fijos-ya">{ya.map((m) => m.concepto).join(', ')}</p></div>}
      <div className="fijos">{FIJOS.map(([c, , imp]) => { const on = sel[c] !== undefined; return <div key={c} className={cx('fijo', on && 'on')}><button type="button" aria-pressed={on} onClick={() => pon(c, on ? undefined : String(imp))}><i>{on && <Icono n="ok" t={13} g={3} />}</i>{c}</button>{on && <span className="c-num"><input inputMode="decimal" aria-label={`Importe de ${c}`} value={sel[c]} onChange={(e) => pon(c, e.target.value)} /><em>€</em></span>}</div>; })}</div>
    </Panel>
  );
}

// ---------- Importar movimientos desde un archivo (banco, Stripe, Shopify, Meta Ads…) ----------
function leerCSV(t) {
  const lineas = t.replace(/^﻿/, '').split(/\r?\n/).filter((l) => l.trim());
  const sep = [';', ',', '\t'].map((c) => [c, (lineas[0].match(new RegExp(c === '\t' ? '\t' : `\\${c}`, 'g')) || []).length]).sort((a, b) => b[1] - a[1])[0][0];
  const parte = (l) => { const o = []; let c = ''; let q = false; for (let i = 0; i < l.length; i++) { const ch = l[i]; if (ch === '"') { if (q && l[i + 1] === '"') { c += '"'; i++; } else q = !q; } else if (ch === sep && !q) { o.push(c.trim()); c = ''; } else c += ch; } o.push(c.trim()); return o; };
  return lineas.map(parte);
}
const fechaDe = (v) => { const t = String(v).trim(); let m = t.match(/^(\d{4})-(\d\d)-(\d\d)/); if (m) return `${m[1]}-${m[2]}-${m[3]}`; m = t.match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{2,4})/); if (m) { const y = m[3].length === 2 ? `20${m[3]}` : m[3]; return `${y}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}`; } return null; };
const numDe = (v) => parseNum(String(v).replace(/[^\d,.-]/g, ''));
export function Importar({ n, abierto, cerrar }) {
  const s = useDatos(); const { avisar } = useAvisos(); const [filas, setFilas] = useState(null); const [col, setCol] = useState({}); const [modo, setModo] = useState('signo'); const [err, setErr] = useState('');
  const leer = async (f) => {
    setErr(''); if (!f) return;
    try {
      const l = leerCSV(await f.text()); if (l.length < 2) throw new Error('El archivo está vacío');
      const cab = l[0]; const muestra = l.slice(1, 30); const busca = (fn) => cab.findIndex((_, i) => muestra.filter((r) => r[i] && fn(r[i])).length >= muestra.length * 0.7);
      const fecha = busca((v) => fechaDe(v)); const imp = cab.findIndex((h, i) => /importe|amount|total|cantidad|neto|net|gasto|spent|price/i.test(h) && muestra.every((r) => !r[i] || numDe(r[i]) !== null)); const imp2 = imp >= 0 ? imp : busca((v) => numDe(v) !== null && /\d/.test(v));
      const con = cab.findIndex((h, i) => i !== fecha && /concepto|descrip|description|name|nombre|campa|product|detalle/i.test(h));
      setFilas(l); setCol({ fecha, imp: imp2, con: con >= 0 ? con : cab.findIndex((_, i) => i !== fecha && i !== imp2) });
    } catch (e) { setErr(e.message || 'No se ha podido leer el archivo'); setFilas(null); }
  };
  const datos = filas ? filas.slice(1).map((r) => ({ fecha: fechaDe(r[col.fecha] || ''), importe: numDe(r[col.imp] || ''), concepto: (r[col.con] || '').slice(0, 80) })).filter((r) => r.fecha && r.importe) : [];
  const claves = new Set(de(s, 'mov', n).map((m) => m.origen).filter(Boolean)); const clave = (r) => String(hash(`${r.fecha}|${r.importe}|${r.concepto}`));
  const nuevos = datos.filter((r) => !claves.has(clave(r)));
  const clase = (r) => (modo === 'ingresos' ? 'ingreso' : modo === 'gastos' ? 'gasto' : r.importe >= 0 ? 'ingreso' : 'gasto');
  const tot = (c) => nuevos.filter((r) => clase(r) === c).reduce((t, r) => t + Math.abs(r.importe), 0);
  const ok = () => { aplicar(nuevos.map((r) => ({ put: { id: uid(), tipo: 'mov', creado: Date.now(), editado: Date.now(), negocioId: n.id, clase: clase(r), categoria: clase(r) === 'ingreso' ? 'ventas' : 'otros', concepto: r.concepto || 'Importado', importe: Math.abs(r.importe), fecha: r.fecha, pagado: r.fecha, repite: 'no', origen: clave(r) } }))); avisar(`${nuevos.length} movimientos importados`); setFilas(null); cerrar(); };
  const cab = filas?.[0] || []; const Sel = ({ k, l }) => <label className="imp-c"><span>{l}</span><div className="c-sel"><select value={col[k]} onChange={(e) => setCol({ ...col, [k]: Number(e.target.value) })}>{cab.map((h, i) => <option key={i} value={i}>{h || `Columna ${i + 1}`}</option>)}</select><Icono n="abajo" t={16} /></div></label>;
  return (
    <Panel abierto={abierto} cerrar={() => { setFilas(null); cerrar(); }} titulo="Importar movimientos" alto pie={filas && <><Boton tono="sec" onClick={() => setFilas(null)}>Otro archivo</Boton><Boton disabled={!nuevos.length} onClick={ok}>Importar {nuevos.length}</Boton></>}>
      {!filas ? <div className="pila"><p className="texto">Descarga tus ventas o movimientos en formato CSV desde tu banco, Stripe, Shopify, PayPal o el administrador de anuncios, y súbelo aquí. Órbita detecta las columnas y no repite lo que ya importaste.</p><label className="bt bt-pri"><input type="file" accept=".csv,text/csv,text/plain" onChange={(e) => { leer(e.target.files[0]); e.target.value = ''; }} /><Icono n="descarga" t={20} />Elegir archivo CSV</label>{err && <p className="error">{err}</p>}<p className="flojo">El archivo se lee en tu móvil: no se envía a ningún sitio.</p></div>
        : <div className="pila">
          <div className="imp">{[['fecha', 'Fecha'], ['imp', 'Importe'], ['con', 'Concepto']].map(([k, l]) => <Sel key={k} k={k} l={l} />)}</div>
          <div className="c-ops">{[['signo', 'Positivo = ingreso'], ['ingresos', 'Todo ingresos'], ['gastos', 'Todo gastos']].map(([k, l]) => <button key={k} type="button" aria-pressed={modo === k} onClick={() => setModo(k)}>{l}</button>)}</div>
          <div className="dos"><div className="hueco"><small className="flojo">Ingresos</small><b className="bien">{fmt(tot('ingreso'), '€')}</b></div><div className="hueco"><small className="flojo">Gastos</small><b>{fmt(tot('gasto'), '€')}</b></div></div>
          <p className="flojo">{datos.length} filas válidas{datos.length - nuevos.length ? `, ${datos.length - nuevos.length} ya importadas antes` : ''}.</p>
          <div className="lista">{nuevos.slice(0, 6).map((r, i) => <div key={i} className="fila corta"><div><b>{r.concepto || 'Sin concepto'}</b><small>{r.fecha}</small></div><strong className={clase(r) === 'ingreso' ? 'bien' : ''}>{clase(r) === 'ingreso' ? '+' : '−'}{fmt(Math.abs(r.importe), '€')}</strong></div>)}</div>
        </div>}
    </Panel>
  );
}
export const categoriasTodas = { ...CAT_INGRESO, ...CAT_GASTO };
export const canalesTipo = CANALES;
