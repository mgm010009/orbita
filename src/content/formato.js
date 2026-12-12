// Formato de la biblioteca: materias, bloques admitidos y validación.
// Lo usan el contenido incluido, los artículos generados con IA y los que se pegan a mano.
import { compile } from '../lib/expr.js';

export const MATERIAS = {
  arranque: { nombre: 'Puesta en marcha', largo: 'Montar el negocio de verdad', color: '#5fd4c4', espacio: 'aprender' },
  fundamentos: { nombre: 'Fundamentos', largo: 'Fundamentos para emprender', color: '#6d9bff', espacio: 'aprender' },
  economia: { nombre: 'Economía', largo: 'Economía práctica', color: '#2cc4a7', espacio: 'aprender' },
  marketing: { nombre: 'Marketing', largo: 'Marketing, publicidad y marca', color: '#f2719a', espacio: 'aprender' },
  ventas: { nombre: 'Ventas', largo: 'Ventas y captación', color: '#f4a545', espacio: 'aprender' },
  tecnologia: { nombre: 'Tecnología', largo: 'Tecnología, IA y automatización', color: '#43c6f5', espacio: 'aprender' },
  ecommerce: { nombre: 'E-commerce', largo: 'E-commerce y negocios digitales', color: '#a98bff', espacio: 'aprender' },
  creadores: { nombre: 'Creadores', largo: 'Contenido y economía de creadores', color: '#ff7d66', espacio: 'aprender' },
  estrategia: { nombre: 'Estrategia', largo: 'Estrategia empresarial', color: '#8fb1d9', espacio: 'aprender' },
  gestion: { nombre: 'Gestión', largo: 'Gestión de negocios', color: '#9ccc5a', espacio: 'aprender' },
  aplicada: { nombre: 'Mentalidad aplicada', largo: 'Mentalidad aplicada al emprendimiento', color: '#e8bd6a', espacio: 'aprender' },
  historias: { nombre: 'Historias', largo: 'Historias de emprendedores', color: '#c98b6b', espacio: 'aprender' },
  // Cápsulas de Mentalidad: piezas cortas y prácticas
  ambicion: { nombre: 'Ambición y mentalidad', largo: 'Ambición y mentalidad', color: '#f0b45c', espacio: 'mentalidad', icono: 'diana' },
  autodisciplina: { nombre: 'Autodisciplina y autocontrol', largo: 'Autodisciplina y autocontrol', color: '#ec8f5a', espacio: 'mentalidad', icono: 'candado' },
  constancia: { nombre: 'Motivación y constancia', largo: 'Motivación y constancia', color: '#e8c06a', espacio: 'mentalidad', icono: 'linea' },
  emprendedora: { nombre: 'Mentalidad emprendedora', largo: 'Mentalidad emprendedora', color: '#f2a167', espacio: 'mentalidad', icono: 'orbita' },
  decisiones: { nombre: 'Impulsos y decisiones', largo: 'Control de impulsos y toma de decisiones', color: '#d9a77a', espacio: 'mentalidad', icono: 'comparar' },
  // Lecturas largas anteriores: siguen disponibles, fuera de la vista principal
  mentalidad: { nombre: 'Mentalidad emprendedora', largo: 'Lecturas: mentalidad', color: '#f0b45c', espacio: 'lecturas' },
  productividad: { nombre: 'Contra la procrastinación', largo: 'Lecturas: procrastinación', color: '#ec8f5a', espacio: 'lecturas' },
  filosofia: { nombre: 'Filosofía', largo: 'Lecturas: filosofía', color: '#d9c39a', espacio: 'lecturas' },
};
export const NIVELES = { 1: 'Básico', 2: 'Intermedio', 3: 'Avanzado' };
export const UNIDADES = ['€', '%', 'n', 'h', 'x', 'meses', 'días', 'pts'];
export const SIMS = ['oferta-demanda', 'equilibrio', 'cac', 'retencion', 'constancia', 'escala'];

const txt = (v, max = 900) => typeof v === 'string' && v.trim().length > 0 && v.length <= max;
const num = (v) => typeof v === 'number' && Number.isFinite(v);
const arr = (v, min, max, fn = () => true) => Array.isArray(v) && v.length >= min && v.length <= max && v.every(fn);
const par = (max) => (p) => Array.isArray(p) && txt(p[0], 60) && txt(p[1], max);
const obj = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);

// Cada regla devuelve true si el bloque es correcto.
export const BLOQUES = {
  p: ([t]) => txt(t, 520),
  h: ([t]) => txt(t, 80),
  clave: ([t]) => txt(t, 260),
  ejemplo: ([t, d]) => txt(t, 80) && txt(d, 620),
  lista: ([l]) => arr(l, 2, 7, (x) => txt(x, 200)),
  pasos: ([l]) => arr(l, 2, 7, par(240)),
  comparar: ([o]) => obj(o) && [o.a, o.b].every((s) => obj(s) && txt(s.t, 40) && arr(s.items, 2, 5, (x) => txt(x, 110))),
  mito: ([m, r]) => txt(m, 180) && txt(r, 340),
  embudo: ([l]) => arr(l, 3, 6, (e) => Array.isArray(e) && txt(e[0], 30) && num(e[1]) && e[1] > 0 && txt(e[2], 170)),
  barras: ([o]) => obj(o) && txt(o.titulo, 90) && UNIDADES.includes(o.unidad) && arr(o.datos, 2, 7, (d) => Array.isArray(d) && txt(d[0], 34) && num(d[1]) && d[1] >= 0),
  linea: ([o]) => obj(o) && txt(o.titulo, 90) && UNIDADES.includes(o.unidad) && arr(o.x, 3, 24, (x) => txt(String(x), 12))
    && arr(o.series, 1, 3, (s) => obj(s) && txt(s.nombre, 26) && arr(s.puntos, o.x.length, o.x.length, num)),
  flujo: ([l]) => arr(l, 3, 6, par(130)),
  ciclo: ([l]) => arr(l, 3, 5, par(150)),
  matriz: ([o]) => obj(o) && arr(o.x, 2, 2, (x) => txt(x, 22)) && arr(o.y, 2, 2, (x) => txt(x, 22))
    && arr(o.puntos, 2, 6, (p) => obj(p) && txt(p.t, 26) && [p.x, p.y].every((n) => num(n) && n >= 0 && n <= 100) && txt(p.d, 170)),
  calc: ([o]) => {
    if (!obj(o) || !txt(o.titulo, 80)) return false;
    if (o.nota !== undefined && !txt(o.nota, 260)) return false;
    if (!arr(o.vars, 1, 5, (v) => obj(v) && /^[a-z]\w*$/i.test(v.id) && txt(v.nombre, 42) && UNIDADES.includes(v.unidad)
      && [v.min, v.max, v.paso, v.valor].every(num) && v.min < v.max && v.paso > 0 && v.valor >= v.min && v.valor <= v.max)) return false;
    const ids = o.vars.map((v) => v.id);
    return arr(o.salidas, 1, 4, (s) => {
      if (!obj(s) || !txt(s.nombre, 42) || !txt(s.formula, 240) || !UNIDADES.includes(s.unidad)) return false;
      return compile(s.formula).names.every((n) => ids.includes(n));
    });
  },
  sim: ([id]) => SIMS.includes(id),
  reparto: ([o]) => obj(o) && txt(o.titulo, 90) && UNIDADES.includes(o.unidad) && arr(o.partes, 2, 6, (p) => Array.isArray(p) && txt(p[0], 30) && num(p[1]) && p[1] > 0),
  capas: ([l]) => arr(l, 3, 5, par(160)),
  quiz: ([q, ops, ok, why]) => txt(q, 240) && arr(ops, 2, 4, (x) => txt(x, 130)) && Number.isInteger(ok) && ok >= 0 && ok < ops.length && txt(why, 320),
  aplica: ([l]) => arr(l, 1, 5, (x) => txt(x, 220)),
  pregunta: ([t]) => txt(t, 200),
};
export const VISUALES = ['comparar', 'embudo', 'barras', 'linea', 'flujo', 'ciclo', 'matriz', 'calc', 'sim', 'reparto', 'capas'];

const refsOk = (refs, min) => arr(refs, min, 10, (r) => obj(r) && txt(r.t, 180) && /^https?:\/\//.test(r.url || '') && /^\d{4}-\d\d-\d\d$/.test(r.fecha || ''));

export function validarArticulo(a) {
  const e = [];
  if (!obj(a)) return ['No es un artículo'];
  if (!/^[a-z0-9-]{3,60}$/.test(a.id || '')) e.push('id no válido');
  if (!txt(a.titulo, 90)) e.push('falta el título o es demasiado largo (90)');
  if (!txt(a.entrada, 240)) e.push('falta la entradilla o es demasiado larga (240)');
  if (!Object.hasOwn(MATERIAS, a.materia)) e.push(`materia desconocida: ${a.materia}`);
  if (!Object.hasOwn(NIVELES, a.nivel)) e.push('nivel debe ser 1, 2 o 3');
  if (!(num(a.min) && a.min >= 1 && a.min <= 12)) e.push('min (minutos) debe estar entre 1 y 12');
  if (!arr(a.bloques, 4, 18)) e.push('debe tener entre 4 y 18 bloques');
  else a.bloques.forEach((b, i) => {
    const [tipo, ...args] = Array.isArray(b) ? b : [];
    let ok = false; let why = '';
    try { ok = Object.hasOwn(BLOQUES, tipo) && Boolean(BLOQUES[tipo](args)); } catch (x) { why = ` (${x.message})`; }
    if (ok && args[0]?.fuente !== undefined && !a.refs?.[args[0].fuente]) { ok = false; why = ' (la fuente no existe en refs)'; }
    if (!ok) e.push(`bloque ${i + 1} «${tipo}» no válido${why}`);
  });
  if (a.refs !== undefined && !refsOk(a.refs, 0)) e.push('refs: cada una necesita t, url y fecha (AAAA-MM-DD)');
  return e;
}

export const CATEGORIAS_MODELO = {
  comercio: { nombre: 'Comercio y e-commerce', corto: 'Comercio', color: '#a98bff' },
  tecnologia: { nombre: 'Tecnología y automatización', corto: 'Tecnología', color: '#43c6f5' },
  contenido: { nombre: 'Contenido y medios', corto: 'Contenido', color: '#ff7d66' },
  marcas: { nombre: 'Marcas y productos', corto: 'Marcas', color: '#f2719a' },
  fisicos: { nombre: 'Negocios físicos', corto: 'Físicos', color: '#9ccc5a' },
  servicios: { nombre: 'Servicios profesionales', corto: 'Servicios', color: '#f4a545' },
};
export const SIMULADORES_ID = ['ecommerce', 'agencia', 'saas', 'contenido', 'marca'];
export const EJES = ['dificultad', 'inversion', 'competencia', 'escala', 'rapidez'];

export function validarModelo(m) {
  const e = [];
  const need = (ok, msg) => ok || e.push(msg);
  need(/^[a-z0-9-]{3,50}$/.test(m.id || ''), 'id');
  need(txt(m.nombre, 46), 'nombre (46)');
  need(CATEGORIAS_MODELO[m.categoria], 'categoria');
  need(txt(m.resumen, 150), 'resumen (150)');
  need(txt(m.que, 480), 'que (480)');
  need(arr(m.como, 3, 5, par(150)), 'como: 3-5 pares [paso, detalle(150)]');
  need(arr(m.ingresos, 1, 4, par(160)), 'ingresos: 1-4 pares [vía, detalle(160)]');
  need(arr(m.clientes, 2, 4, (x) => txt(x, 100)), 'clientes: 2-4 (100)');
  need(obj(m.inversion) && num(m.inversion.min) && num(m.inversion.max) && m.inversion.max > m.inversion.min && txt(m.inversion.nota, 240), 'inversion {min,max,nota(240)}');
  need(arr(m.costes, 2, 5, (c) => Array.isArray(c) && txt(c[0], 44) && ['fijo', 'variable', 'inicial'].includes(c[1]) && txt(c[2], 130)), 'costes: 2-5 [nombre, fijo|variable|inicial, nota(130)]');
  need(obj(m.perfil) && EJES.every((k) => Number.isInteger(m.perfil[k]) && m.perfil[k] >= 1 && m.perfil[k] <= 5), 'perfil 1-5');
  need(arr(m.ventajas, 2, 4, (x) => txt(x, 140)), 'ventajas: 2-4 (140)');
  need(arr(m.riesgos, 2, 4, (x) => txt(x, 170)), 'riesgos: 2-4 (170)');
  need(txt(m.competencia, 320), 'competencia (320)');
  need(txt(m.crecimiento, 320), 'crecimiento (320)');
  need(arr(m.ejemplos, 1, 3, (x) => obj(x) && txt(x.nombre, 50) && txt(x.detalle, 300) && Number.isInteger(x.ref) && m.refs?.[x.ref]), 'ejemplos: 1-3 {nombre, detalle(300), ref}');
  need(txt(m.primerPaso, 240), 'primerPaso (240)');
  need(m.simulador === null || SIMULADORES_ID.includes(m.simulador), 'simulador');
  need(arr(m.articulos, 1, 4, (x) => txt(x, 60)), 'articulos: 1-4 ids');
  need(refsOk(m.refs, 1), 'refs {t,url,fecha}');
  return e;
}

// ---------- Práctica: tests y casos ----------
// Test: { id, titulo, materia, nivel, preguntas: [[pregunta, [opciones], índiceCorrecto, explicación]] }
// Caso: { id, titulo, materia, nivel, contexto, datos: [[etiqueta, valor]], pasos: [{ t, ops: [{ l, p: 0|1|2, e }] }], cierre }
const pregunta = ([q, ops, ok, why]) => txt(q, 260) && arr(ops, 2, 4, (x) => txt(x, 140)) && Number.isInteger(ok) && ok >= 0 && ok < ops.length && txt(why, 360);
export function validarPractica(x) {
  const e = []; const need = (ok, m) => ok || e.push(m);
  need(/^[a-z0-9-]{3,60}$/.test(x.id || ''), 'id'); need(txt(x.titulo, 80), 'titulo (80)'); need(Object.hasOwn(MATERIAS, x.materia) && MATERIAS[x.materia].espacio === 'aprender', 'materia'); need(Object.hasOwn(NIVELES, x.nivel), 'nivel');
  if (x.preguntas) need(arr(x.preguntas, 6, 14, pregunta), 'preguntas: 6-14 [pregunta(260), opciones 2-4 (140), correcta, explicación(360)]');
  else {
    need(txt(x.contexto, 600), 'contexto (600)'); need(x.datos === undefined || arr(x.datos, 1, 6, (d) => Array.isArray(d) && txt(d[0], 40) && txt(String(d[1]), 40)), 'datos: 1-6 [etiqueta, valor]');
    need(arr(x.pasos, 3, 6, (p) => obj(p) && txt(p.t, 420) && arr(p.ops, 2, 4, (o) => obj(o) && txt(o.l, 160) && [0, 1, 2].includes(o.p) && txt(o.e, 360)) && p.ops.some((o) => o.p === 2)), 'pasos: 3-6 { t(420), ops 2-4 { l(160), p 0|1|2, e(360) } con al menos una de 2 puntos }');
    need(txt(x.cierre, 600), 'cierre (600)');
  }
  return e;
}

// ---------- Modelos por dentro: variantes, operativa, cuentas de una venta ----------
export function validarDentro(d) {
  const e = []; const need = (ok, m) => ok || e.push(m);
  if (!obj(d)) return ['falta dentro'];
  need(arr(d.variantes, 2, 5, (v) => obj(v) && txt(v.n, 40) && txt(v.r, 170) && arr(v.inv, 2, 2, num) && v.inv[0] <= v.inv[1] && txt(v.margen, 40) && txt(v.cobro, 130) && txt(v.stock, 70) && txt(v.riesgo, 150) && txt(v.para, 130)), 'variantes: 2-5 { n(40), r(170), inv [min,max], margen(40), cobro(130), stock(70), riesgo(150), para(130) }');
  need(arr(d.ciclo, 4, 7, par(160)), 'ciclo: 4-7 [paso(60), detalle(160)]');
  need(obj(d.cuentas) && txt(d.cuentas.t, 90) && num(d.cuentas.precio) && d.cuentas.precio > 0 && arr(d.cuentas.partes, 3, 8, (p) => Array.isArray(p) && txt(p[0], 32) && num(p[1]) && p[1] > 0) && txt(d.cuentas.nota, 220), 'cuentas { t(90), precio, partes 3-8 [concepto(32), importe>0], nota(220) }');
  need(arr(d.semana, 3, 5, par(170)), 'semana: 3-5 [momento(60), qué haces(170)]');
  need(arr(d.errores, 3, 4, (x) => txt(x, 170)), 'errores: 3-4 (170)');
  need(arr(d.numeros, 2, 4, par(130)), 'numeros: 2-4 [indicador(60), referencia(130)]');
  return e;
}
