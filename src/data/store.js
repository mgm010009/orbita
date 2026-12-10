// Base de datos local (IndexedDB) con copia en memoria para pintar rápido.
// Todo es un «elemento» { id, tipo, creado, editado, ... }: añadir un tipo nuevo no exige cambiar la base.
import { useSyncExternalStore } from 'react';
import { uid } from '../lib/util.js';

const DB = 'orbita';
export const VERSION_DATOS = 1;
let db;
let estado = { listo: false, error: null, t: {}, ajustes: {} };
const oyentes = new Set();
const avisar = () => oyentes.forEach((f) => f());
const VACIO = [];

export const useDatos = () => useSyncExternalStore((f) => { oyentes.add(f); return () => oyentes.delete(f); }, () => estado);
export const datos = () => estado;
export const lista = (s, tipo) => s.t[tipo] || VACIO;
export const uno = (s, tipo, id) => lista(s, tipo).find((x) => x.id === id);

const pedir = (r) => new Promise((ok, no) => { r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
const tx = (stores, fn) => new Promise((ok, no) => {
  const t = db.transaction(stores, 'readwrite');
  t.oncomplete = () => ok(); t.onerror = () => no(t.error); t.onabort = () => no(t.error || new Error('Cancelado'));
  fn(t);
});

export async function abrir() {
  try {
    const r = indexedDB.open(DB, 1);
    r.onupgradeneeded = () => {
      r.result.createObjectStore('items', { keyPath: 'id' });
      r.result.createObjectStore('archivos', { keyPath: 'id' });
      r.result.createObjectStore('ajustes');
    };
    db = await pedir(r);
    db.onversionchange = () => db.close();
    const t = db.transaction(['items', 'ajustes']);
    const [items, claves, valores] = await Promise.all([
      pedir(t.objectStore('items').getAll()), pedir(t.objectStore('ajustes').getAllKeys()), pedir(t.objectStore('ajustes').getAll()),
    ]);
    estado = { listo: true, error: null, t: agrupar(items), ajustes: Object.fromEntries(claves.map((k, i) => [k, valores[i]])) };
  } catch (e) { estado = { ...estado, listo: true, error: e }; }
  avisar();
}
const agrupar = (items) => { const t = {}; for (const x of items) (t[x.tipo] ||= []).push(x); return t; };

let alFallar = () => {};
export const onFallo = (f) => { alFallar = f; };

// Aplica cambios a la vez en memoria y en disco. cambios: [{ put: item } | { del: item }]
export function aplicar(cambios) {
  const t = { ...estado.t };
  for (const c of cambios) {
    const x = c.put || c.del;
    const l = (t[x.tipo] || VACIO).filter((y) => y.id !== x.id);
    if (c.put) l.push(x);
    t[x.tipo] = l;
  }
  estado = { ...estado, t };
  avisar();
  return tx(['items'], (w) => {
    const s = w.objectStore('items');
    for (const c of cambios) c.put ? s.put(c.put) : s.delete(c.del.id);
  }).catch((e) => { alFallar(e); throw e; });
}

// Tipos cuyos cambios aparecen en «Actividad».
const ACTIVIDAD = new Set(['negocio', 'mejora', 'idea', 'investigacion', 'simulacion', 'campana', 'canal', 'recurso']);
const VIGILADOS = { negocio: ['nombre', 'estado', 'objetivos', 'modelo', 'publico', 'propuesta', 'descripcion', 'archivado'], mejora: ['estado', 'prioridad', 'resultado', 'solucion'], investigacion: ['conclusiones', 'estado', 'titulo'], idea: ['estado'], campana: ['nombre', 'observaciones', 'resultados', 'activa'], canal: ['presupuesto', 'publico'] };
const MAX_EVENTOS = 600;

function evento(nuevo, viejo) {
  if (!ACTIVIDAD.has(nuevo.tipo)) return [];
  const campos = viejo ? (VIGILADOS[nuevo.tipo] || []).filter((k) => (nuevo[k] ?? '') !== (viejo[k] ?? '')).map((k) => ({ k, antes: viejo[k] ?? '', despues: nuevo[k] ?? '' })) : [];
  if (viejo && !campos.length) return [];
  const ev = { id: uid(), tipo: 'evento', creado: Date.now(), de: nuevo.tipo, ref: nuevo.id, negocioId: nuevo.tipo === 'negocio' ? nuevo.id : nuevo.negocioId || null, titulo: nuevo.nombre || nuevo.titulo || '', accion: viejo ? 'cambio' : 'nuevo', campos };
  const viejos = lista(estado, 'evento');
  const sobra = viejos.length >= MAX_EVENTOS ? [{ del: viejos.reduce((a, b) => (a.creado < b.creado ? a : b)) }] : [];
  return [{ put: ev }, ...sobra];
}

export function guardar(tipo, x) {
  const viejo = x.id && uno(estado, tipo, x.id);
  const ahora = Date.now();
  const item = { ...viejo, ...x, tipo, id: x.id || uid(), creado: viejo?.creado || x.creado || ahora, editado: ahora };
  aplicar([{ put: item }, ...evento(item, viejo)]).catch(() => {});
  return item;
}

// Lo que cuelga de cada elemento y desaparece con él.
const HIJOS = {
  negocio: [['canal', 'negocioId'], ['campana', 'negocioId'], ['registro', 'negocioId'], ['dato', 'negocioId'], ['mejora', 'negocioId'], ['idea', 'negocioId'], ['mov', 'negocioId'], ['sesion', 'negocioId']],
  canal: [['campana', 'canalId'], ['registro', 'canalId']],
  campana: [['registro', 'campanaId']],
};
// Borra en cascada y devuelve una función para deshacer.
export function borrar(x) {
  const fuera = [x];
  for (const [tipo, k] of HIJOS[x.tipo] || []) fuera.push(...lista(estado, tipo).filter((y) => y[k] === x.id));
  const idsFuera = new Set(fuera.map((y) => y.id));
  fuera.push(...lista(estado, 'vinculo').filter((v) => idsFuera.has(v.a) || idsFuera.has(v.b)), ...lista(estado, 'evento').filter((v) => idsFuera.has(v.ref)));
  aplicar(fuera.map((y) => ({ del: y }))).catch(() => {});
  return () => aplicar(fuera.map((y) => ({ put: y }))).catch(() => {});
}

export function ajustar(k, v) {
  estado = { ...estado, ajustes: { ...estado.ajustes, [k]: v } };
  avisar();
  return tx(['ajustes'], (w) => (v === undefined ? w.objectStore('ajustes').delete(k) : w.objectStore('ajustes').put(v, k))).catch(alFallar);
}

// ---------- Archivos adjuntos: fuera de la memoria, se leen al abrirlos ----------
export async function guardarArchivo(a) { const f = { ...a, id: uid() }; await tx(['archivos'], (w) => w.objectStore('archivos').put(f)); return f.id; }
export const leerArchivo = (id) => pedir(db.transaction('archivos').objectStore('archivos').get(id));
export async function limpiarArchivos() {
  const usados = new Set(lista(estado, 'investigacion').concat(lista(estado, 'recurso')).flatMap((x) => (x.adjuntos || []).map((a) => a.id)));
  const ks = await pedir(db.transaction('archivos').objectStore('archivos').getAllKeys());
  await tx(['archivos'], (w) => ks.filter((k) => !usados.has(k)).forEach((k) => w.objectStore('archivos').delete(k)));
}

// ---------- Copia completa ----------
const PRIVADOS = ['iaClave']; // la clave de IA nunca sale del móvil
export async function copia() {
  const archivos = await pedir(db.transaction('archivos').objectStore('archivos').getAll());
  return { app: 'orbita', version: VERSION_DATOS, fecha: new Date().toISOString(), items: Object.values(estado.t).flat(), ajustes: Object.fromEntries(Object.entries(estado.ajustes).filter(([k]) => !PRIVADOS.includes(k))), archivos };
}
export function revisarCopia(c) {
  if (c?.app !== 'orbita' || !Array.isArray(c.items)) throw new Error('Este archivo no es una copia de Órbita.');
  if (c.version > VERSION_DATOS) throw new Error('La copia es de una versión más nueva de Órbita.');
  if (!c.items.every((x) => x && typeof x.id === 'string' && typeof x.tipo === 'string')) throw new Error('La copia está dañada.');
  return c;
}
export async function restaurar(c) {
  revisarCopia(c);
  const clave = estado.ajustes.iaClave;
  await tx(['items', 'archivos', 'ajustes'], (w) => {
    for (const s of ['items', 'archivos', 'ajustes']) w.objectStore(s).clear();
    c.items.forEach((x) => w.objectStore('items').put(x));
    (c.archivos || []).forEach((x) => w.objectStore('archivos').put(x));
    Object.entries(c.ajustes || {}).filter(([k]) => !PRIVADOS.includes(k)).forEach(([k, v]) => w.objectStore('ajustes').put(v, k));
    if (clave) w.objectStore('ajustes').put(clave, 'iaClave');
  });
  estado = { ...estado, t: agrupar(c.items), ajustes: { ...c.ajustes, ...(clave && { iaClave: clave }) } };
  avisar();
}
export const vaciar = () => restaurar({ app: 'orbita', version: VERSION_DATOS, items: [], ajustes: {}, archivos: [] });
