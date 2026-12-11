// Punto único de acceso a la biblioteca: lo incluido en la app más lo que se genera o se añade.
import { lista } from '../data/store.js';
import { PLAN, PLAN_MODELOS } from './plan.js';
import { CURSOS } from './cursos.js';

const cargar = (m) => Object.fromEntries(Object.entries(m).map(([k, v]) => [k.match(/(\w+)\.js$/)[1], v.default]));
const A = cargar(import.meta.glob('./articulos/*.js', { eager: true }));
const M = cargar(import.meta.glob('./modelos/*.js', { eager: true }));
const P = Object.values(import.meta.glob('./practica/*.js', { eager: true }));
export const TESTS = P.flatMap((m) => m.TESTS || []);
export const CASOS = P.flatMap((m) => m.CASOS || []);

export const INCLUIDOS = Object.keys(PLAN).flatMap((k) => A[k] || []);
export const MODELOS = Object.keys(PLAN_MODELOS).flatMap((k) => M[k] || []);
const porId = new Map(INCLUIDOS.map((a) => [a.id, a]));
const modelos = new Map(MODELOS.map((m) => [m.id, m]));

const propio = (x) => ({ ...x.contenido, propio: true, revision: x.estado, generado: x.creado, via: x.via, vence: x.vence });
export const articulo = (id, s) => porId.get(id) || (s && lista(s, 'articulo').filter((x) => x.id === id).map(propio)[0]);
export const articulos = (s) => [...INCLUIDOS, ...lista(s, 'articulo').map(propio)];
export const revisados = (s) => articulos(s).filter((a) => a.revision !== 'pendiente');
export const modelo = (id) => modelos.get(id);
export const cursos = (s) => [...CURSOS, ...lista(s, 'curso').map((c) => ({ ...c.contenido, propio: true }))];
export const lectura = (s, id) => lista(s, 'lectura').find((l) => l.id === `l:${id}`);
