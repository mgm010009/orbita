// Instrucciones para la IA. Las mismas sirven para copiarlas y usarlas en cualquier otro asistente.
import FORMATO from '../../FORMATO.md?raw';
import { MATERIAS, NIVELES, validarArticulo } from '../content/formato.js';
import { articulo } from '../content/index.js';
import { hoy, norm } from '../lib/util.js';

const TONO = `Respondes en español de España, de tú, con palabras sencillas, a una persona que emprende por su cuenta y no es técnica. Lee en el móvil: párrafos de una a tres frases. Sé concreto y honesto: distingue lo que muestran los datos de lo que supones, y di qué falta por saber. No inventes cifras, empresas ni fuentes. Sin halagos ni introducción. Formato: texto corrido, subtítulos en líneas que empiezan por "## " y listas que empiezan por "- ". Nada más de Markdown, salvo **negrita**.`;

export const TAREAS = {
  analisis: { sistema: TONO, pide: (c) => `Analiza este negocio con los datos que tiene anotados. Di qué va bien, qué preocupa y qué tres cosas miraría primero, en orden y con el porqué. Si los datos no bastan para una conclusión, dilo y explica qué apuntar. Máximo 350 palabras.\n\n<datos>\n${c}\n</datos>` },
  publicidad: { sistema: TONO, pide: (c) => `Estos son los canales de publicidad de un negocio y sus resultados anotados. Compara lo comparable, avisa si hay pocos datos, y propón qué parar, qué mantener y dos pruebas concretas y baratas con la cifra que diría si funcionan. Máximo 350 palabras.\n\n<datos>\n${c}\n</datos>` },
  idea: { sistema: TONO, pide: (c) => `Ayuda a desarrollar esta idea. Da: a quién le dolería de verdad, tres enfoques distintos para plantearla, el riesgo que podría tumbarla y la prueba más barata para comprobarla esta semana. Máximo 300 palabras.\n\n<idea>\n${c}\n</idea>` },
  investigar: { buscar: true, sistema: TONO, pide: (c) => `Investiga esta oportunidad de negocio con búsquedas en internet, sobre todo para España. Busca competidores reales con sus precios, señales de demanda y quejas de clientes. Cita la fuente y la fecha de cada dato. Separa hechos, estimaciones y opinión. Termina con lo que no has podido comprobar. Máximo 500 palabras. Hoy es ${hoy()}.\n\n<oportunidad>\n${c}\n</oportunidad>` },
  resumen: { sistema: TONO, pide: (c) => `Resume esta investigación en una página: la idea en una frase, lo que se sabe, las contradicciones que veas entre respuestas, lo que falta por averiguar y una recomendación razonada (seguir, probar en pequeño o dejarlo). No añadas datos que no estén. Máximo 300 palabras.\n\n<investigacion>\n${c}\n</investigacion>` },
  adaptar: { sistema: TONO, pide: (c) => `Explica de nuevo el concepto de este artículo, de otra forma y más sencilla, aplicándolo a uno de los negocios de quien lee si los hay (si no, a un ejemplo claramente imaginario). Incluye un caso con números y una pregunta final para comprobar que se ha entendido. Máximo 300 palabras.\n\n${c}` },
};

export function peticionArticulo({ tema, materia, nivel, actual }, titulos) {
  const ej = articulo('cac');
  return {
    buscar: actual,
    sistema: 'Eres el editor de una biblioteca práctica para emprender. Escribes artículos breves, originales y exactos en el formato indicado. Respondes solo con un objeto JSON válido, sin texto alrededor.',
    mensaje: `Escribe un artículo sobre: ${tema}\n\nMateria: ${materia} (${MATERIAS[materia].largo})\nNivel: ${nivel} (${NIVELES[nivel]})\nHoy es ${hoy()}.\n${actual ? 'Necesita información actual: búscala en fuentes fiables, pon en "refs" solo páginas que hayas consultado, con fecha de hoy, y marca qué es hecho, estimación u opinión.' : 'Trata de algo que no caduca. No incluyas estadísticas ni datos que exijan una fuente; usa ejemplos claramente imaginarios.'}\n\nEl formato:\n${FORMATO}\n\nLímites: título 90 caracteres, entrada 240, "p" 520, "clave" 260, "ejemplo" 620, "quiz" explicación 320, nombres de nodos 60, detalles de "flujo" 130 y de "ciclo" 150. Entre 7 y 11 bloques, con al menos dos visuales. El "id" en minúsculas con guiones.\n\nUn ejemplo correcto:\n${JSON.stringify(ej)}\n\nYa existen estos artículos en la materia; aporta un enfoque distinto:\n${titulos.map((t) => `- ${t}`).join('\n')}`,
  };
}
export const peticionCurso = (tema, l) => ({
  sistema: 'Diseñas itinerarios de aprendizaje para emprender. Respondes solo con un objeto JSON válido, sin texto alrededor.',
  mensaje: `Crea un minicurso sobre: ${tema}\n\nUsa solo artículos de esta biblioteca (id: título):\n${l.map((a) => `${a.id}: ${a.titulo}`).join('\n')}\n\nDevuelve: {"titulo": "…", "resumen": "una frase", "nivel": 1|2|3, "modulos": [{"titulo": "…", "articulos": ["id", …], "ejercicio": "una pregunta práctica"}], "conclusion": "dos frases", "faltan": ["tema que convendría escribir", …]}\nDe 2 a 4 módulos con 2-5 artículos cada uno, en un orden que tenga sentido. "faltan" puede ir vacío y lleva como mucho 4 temas. Español de España, sencillo.`,
});

function leerJSON(t) {
  const a = t.indexOf('{'); const b = t.lastIndexOf('}');
  if (a < 0 || b < a) throw new Error('No encuentro un artículo en ese texto. Debe empezar por { y acabar en }.');
  try { return JSON.parse(t.slice(a, b + 1)); } catch { throw new Error('El texto está incompleto o mal copiado. Cópialo entero y vuelve a pegarlo.'); }
}
const idLibre = (t, usados) => { const b = norm(t).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 44) || 'articulo'; let id = `ia-${b}`; for (let i = 2; usados.has(id); i++) id = `ia-${b}-${i}`; return id; };

// Acepta la respuesta, descarta los bloques defectuosos y exige que lo que queda sea un artículo completo.
export function aceptarArticulo(t, { usados, fuentes, materia, nivel } = {}) {
  const a = leerJSON(t); const urls = new Set((fuentes || []).map((f) => f.url));
  const x = { id: idLibre(a.titulo, usados), titulo: a.titulo, entrada: a.entrada, materia: Object.hasOwn(MATERIAS, a.materia) ? a.materia : materia, nivel: NIVELES[a.nivel] ? a.nivel : nivel || 1, min: Math.min(12, Math.max(1, Math.round(a.min) || 4)), bloques: Array.isArray(a.bloques) ? a.bloques : [], refs: Array.isArray(a.refs) ? a.refs.map((r) => ({ t: String(r?.t || '').slice(0, 180), url: String(r?.url || ''), fecha: /^\d{4}-\d\d-\d\d$/.test(r?.fecha) ? r.fecha : hoy() })) : [] };
  // Una fuente que la búsqueda no devolvió no se publica: podría ser inventada. Los bloques que la citaban pierden el rótulo.
  const buenas = x.refs.map((r) => /^https?:\/\//.test(r.url) && r.t && (!urls.size || urls.has(r.url))); const mapa = []; let n = 0; buenas.forEach((ok, i) => { mapa[i] = ok ? n++ : undefined; });
  x.bloques = x.bloques.map((b) => (b?.[1]?.fuente === undefined ? b : [b[0], { ...b[1], fuente: mapa[b[1].fuente] }])); const quitadas = buenas.filter((ok) => !ok).length; x.refs = x.refs.filter((_, i) => buenas[i]);
  const total = x.bloques.length; x.bloques = x.bloques.filter((b) => !validarArticulo({ ...x, bloques: [b, b, b, b] }).some((e) => e.startsWith('bloque'))).slice(0, 18);
  const mal = validarArticulo(x); if (mal.length) throw new Error(`El artículo no está completo: ${mal[0]}.`);
  return { x, quitados: total - x.bloques.length, quitadas };
}
export function aceptarCurso(t, existe, usados) {
  const c = leerJSON(t); const corta = (v, n) => String(v || '').trim().slice(0, n);
  const modulos = (Array.isArray(c.modulos) ? c.modulos : []).map((m) => ({ titulo: corta(m.titulo, 80) || 'Módulo', articulos: (m.articulos || []).filter(existe), ejercicio: corta(m.ejercicio, 300) })).filter((m) => m.articulos.length).slice(0, 6);
  if (!corta(c.titulo, 80) || !modulos.length) throw new Error('El minicurso no está completo. Vuelve a intentarlo.');
  return { id: idLibre(c.titulo, usados), titulo: corta(c.titulo, 80), resumen: corta(c.resumen, 240), nivel: NIVELES[c.nivel] ? c.nivel : 1, color: '#7c83ff', modulos, conclusion: corta(c.conclusion, 400), faltan: (Array.isArray(c.faltan) ? c.faltan : []).map((f) => corta(f, 120)).filter(Boolean).slice(0, 4) };
}
