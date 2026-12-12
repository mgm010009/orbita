// node --test tests/contenido.test.js            → comprueba toda la biblioteca
// SOLO=marketing,m-comercio node --test tests/contenido.test.js   → solo esas materias (m- para categorías de modelo)
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { MATERIAS, validarArticulo, validarDentro, validarModelo, VISUALES } from '../src/content/formato.js';
import { PLAN, PLAN_MODELOS, ids } from '../src/content/plan.js';
import { evaluate } from '../src/lib/expr.js';

const solo = process.env.SOLO?.split(',');
const load = async (dir, k) => {
  const url = new URL(`../src/content/${dir}/${k}.js`, import.meta.url);
  return existsSync(url) ? (await import(url)).default : [];
};
const todos = new Set(ids(PLAN).map(([, id]) => id));

for (const [k, lista] of Object.entries(PLAN)) {
  if (solo && !solo.includes(k)) continue;
  test(`artículos: ${k}`, async () => {
    const items = await load('articulos', k);
    const errores = [];
    for (const a of items) {
      for (const e of validarArticulo(a)) errores.push(`${a.id}: ${e}`);
      if (a.materia !== k) errores.push(`${a.id}: materia debería ser ${k}`);
      if (!(a.bloques || []).some((b) => VISUALES.includes(b[0]))) errores.push(`${a.id}: necesita al menos un bloque visual`);
      if (MATERIAS[k].espacio === 'mentalidad') { if (a.bloques.length > 9 || a.min > 3) errores.push(`${a.id}: una cápsula tiene como mucho 9 bloques y 3 minutos`); if (!a.bloques.some((b) => ['aplica', 'pregunta', 'quiz'].includes(b[0]))) errores.push(`${a.id}: la cápsula necesita un ejercicio`); }
      for (const b of a.bloques || []) if (b[0] === 'calc') {
        const scope = Object.fromEntries(b[1].vars.map((v) => [v.id, v.valor]));
        for (const s of b[1].salidas) if (evaluate(s.formula, scope) === null) errores.push(`${a.id}: «${s.nombre}» no da un número`);
      }
    }
    assert.deepEqual(errores, []);
    assert.deepEqual(items.map((a) => a.id), lista.split(' '), 'faltan artículos o están en otro orden');
  });
}
for (const [k, lista] of Object.entries(PLAN_MODELOS)) {
  if (solo && !solo.includes(`m-${k}`)) continue;
  test(`modelos: ${k}`, async () => {
    const items = await load('modelos', k);
    const errores = [];
    for (const m of items) {
      for (const e of validarModelo(m)) errores.push(`${m.id}: ${e}`);
      for (const e of validarDentro(m.dentro)) errores.push(`${m.id}: ${e}`);
      if (m.categoria !== k) errores.push(`${m.id}: categoría`);
      for (const id of m.articulos || []) if (!todos.has(id)) errores.push(`${m.id}: no existe el artículo ${id}`);
    }
    assert.deepEqual(errores, []);
    assert.deepEqual(items.map((m) => m.id), lista.split(' '));
  });
}

test('los minicursos enlazan artículos que existen', async () => {
  const { CURSOS } = await import('../src/content/cursos.js');
  const { readdirSync } = await import('node:fs'); const pr = new Set(); for (const f of readdirSync(new URL('../src/content/practica/', import.meta.url))) { const x = await import(new URL(`../src/content/practica/${f}`, import.meta.url)); [...x.TESTS, ...x.CASOS].forEach((y) => pr.add(y.id)); }
  const mal = CURSOS.flatMap((c) => c.modulos.flatMap((m) => [...m.articulos.filter((a) => !todos.has(a)), ...(m.practica || []).filter((p) => !pr.has(p))].map((a) => `${c.id}: ${a}`)));
  assert.deepEqual(mal, []);
});

test('práctica: tests y casos', async () => {
  const { validarPractica } = await import('../src/content/formato.js');
  const { readdirSync } = await import('node:fs');
  const dir = new URL('../src/content/practica/', import.meta.url); const vistos = new Set(); const mal = [];
  for (const f of (await import('node:fs')).existsSync(dir) ? readdirSync(dir) : []) {
    const m = await import(new URL(f, dir)); for (const x of [...(m.TESTS || []), ...(m.CASOS || [])]) { if (vistos.has(x.id)) mal.push(`${x.id}: repetido`); vistos.add(x.id); for (const e of validarPractica(x)) mal.push(`${f} ${x.id}: ${e}`); }
  }
  assert.deepEqual(mal, []);
});
