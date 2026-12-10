// Convierte datos de la app en texto breve. Solo viaja lo que se ve aquí; el diario nunca.
import { lista } from '../data/store.js';
import { apuntes, cuentas, derivadas, metricasDe, minutos, porMes, reparto, serieMetrica, totalesPub } from '../data/calculos.js';
import { CATEGORIAS, CAT_GASTO, ESTADOS, ESTADOS_MEJORA, METRICAS_PUB, PASOS_INVESTIGACION, TIPOS_MEJORA } from '../data/catalogo.js';
import { fmt, hoy, ultimosMeses } from '../lib/util.js';

const li = (l) => l.filter(Boolean).join('\n');
const pub = (regs) => { const t = totalesPub(regs); return [...Object.entries(t).map(([k, v]) => `${METRICAS_PUB[k].nombre}: ${fmt(v, METRICAS_PUB[k].u)}`), ...Object.values(derivadas(t)).map((d) => `${d.nombre}: ${fmt(d.v, d.u)}`)].join(', ') || 'sin datos'; };
export function canalParaIA(s, c) {
  const regs = lista(s, 'registro').filter((r) => r.canalId === c.id); const camps = lista(s, 'campana').filter((x) => x.canalId === c.id); const f = regs.map((r) => r.fecha).sort();
  return li([`Canal ${c.nombre}${f.length ? ` (${f.length} apuntes, del ${f[0]} al ${f.at(-1)})` : ''}: ${pub(regs)}`, c.estrategia && `  Estrategia: ${c.estrategia}`, c.publico && `  Público: ${c.publico}`, c.presupuesto > 0 && `  Presupuesto: ${fmt(c.presupuesto, '€')}`, c.observaciones && `  Observaciones: ${c.observaciones}`, ...camps.map((x) => `  Campaña ${x.nombre}${x.activa ? '' : ' (terminada)'}: ${pub(regs.filter((r) => r.campanaId === x.id))}${x.observaciones ? `. ${x.observaciones}` : ''}`)]);
}
export function resumenParaIA(s, n) {
  const de = (t) => lista(s, t).filter((x) => x.negocioId === n.id); const meses = ultimosMeses(6); const ap = apuntes(de('mov'), de('registro'), hoy()); const datos = de('dato'); const tot = cuentas(ap);
  const mets = metricasDe(n).map((m) => [m, serieMetrica(datos, m, meses)]).filter(([, v]) => v.some((x) => x !== null));
  return li([
    `Hoy es ${hoy()}. Negocio: ${n.nombre}. Tipo: ${CATEGORIAS[n.categoria].nombre}. Estado: ${ESTADOS[n.estado].nombre}.`, ...[['descripcion', 'Descripción'], ['objetivos', 'Objetivos'], ['modelo', 'Modelo'], ['publico', 'Público'], ['propuesta', 'Propuesta de valor']].map(([k, l]) => n[k] && `${l}: ${n[k]}`),
    ap.length > 0 && `Dinero desde el principio: ingresos ${fmt(tot.ingresos, '€')}, costes ${fmt(tot.costes, '€')}, beneficio ${fmt(tot.beneficio, '€')}.`, ap.length > 0 && `Por mes: ${porMes(ap, meses).map((m) => `${m.mes}: +${fmt(m.ingresos, '€')} −${fmt(m.costes, '€')}`).join('; ')}`, ap.length > 0 && `Gastos: ${reparto(ap, 'gasto').map(([k, v]) => `${CAT_GASTO[k] || k} ${fmt(v, '€')}`).join(', ')}`,
    mets.length > 0 && `Indicadores por mes (${meses.join(', ')}):`, ...mets.map(([m, v]) => `  ${m.nombre}: ${v.map((x) => fmt(x, m.u)).join(', ')}`), minutos(de('sesion')) > 0 && `Horas dedicadas: ${fmt(minutos(de('sesion')) / 60, 'h')}`,
    ...de('canal').map((c) => canalParaIA(s, c)), de('mejora').length > 0 && 'Problemas y mejoras:', ...de('mejora').slice(-20).map((m) => `  [${TIPOS_MEJORA[m.clase]}, prioridad ${m.prioridad}, ${ESTADOS_MEJORA[m.estado].nombre}] ${m.titulo}${m.descripcion ? `: ${m.descripcion}` : ''}${m.resultado ? `. Resultado: ${m.resultado}` : ''}`),
  ]);
}
export const investigacionParaIA = (i) => li([`Título: ${i.titulo}`, i.idea && `Idea: ${i.idea}`, ...PASOS_INVESTIGACION.map((p) => `${p.l}: ${i[p.k]?.trim() || '(sin responder)'}`), i.notas && `Notas: ${i.notas}`, i.enlaces?.length > 0 && `Enlaces guardados: ${i.enlaces.join(', ')}`]);
export const negociosBreve = (s) => lista(s, 'negocio').filter((n) => !n.archivado).slice(0, 6).map((n) => `- ${n.nombre} (${CATEGORIAS[n.categoria].nombre}): ${n.descripcion || 'sin descripción'}`).join('\n') || '(ninguno)';
const plano = (x) => (typeof x === 'string' ? x : Array.isArray(x) ? x.map(plano).join('. ') : x && typeof x === 'object' ? Object.entries(x).filter(([k]) => !['formula', 'id', 'paso', 'min', 'max', 'unidad'].includes(k)).map(([, v]) => plano(v)).join('. ') : '');
export const articuloParaIA = (s, a) => `<articulo>\n${a.titulo}\n${a.entrada}\n${a.bloques.map((b) => plano(b.slice(1))).join('\n').slice(0, 6000)}\n</articulo>\n\n<negocios>\n${negociosBreve(s)}\n</negocios>`;
