// Evaluador de fórmulas sencillo y seguro: los artículos (también los generados) llevan fórmulas
// y nunca se ejecutan como código. Admite + - * / ^ ( ), comparaciones y min max round ceil floor sqrt if.
const FUNCS = {
  min: Math.min, max: Math.max, round: Math.round, ceil: Math.ceil, floor: Math.floor, sqrt: Math.sqrt,
  if: (c, a, b) => (c ? a : b),
};
const OPS = { '<': 1, '>': 1, '<=': 1, '>=': 1, '+': 2, '-': 2, '*': 3, '/': 3, '^': 4 };
const APPLY = {
  '<': (a, b) => +(a < b), '>': (a, b) => +(a > b), '<=': (a, b) => +(a <= b), '>=': (a, b) => +(a >= b),
  '+': (a, b) => a + b, '-': (a, b) => a - b, '*': (a, b) => a * b, '/': (a, b) => a / b, '^': (a, b) => a ** b,
};

const cache = new Map();

export function compile(src) {
  if (cache.has(src)) return cache.get(src);
  const tokens = String(src).match(/\d+\.?\d*|[A-Za-z_]\w*|<=|>=|[-+*/^(),<>]|\S/g) || [];
  let i = 0;
  const fail = (why) => { throw new Error(`Fórmula no válida «${src}»: ${why}`); };
  const eat = (t) => (tokens[i] === t ? ++i : fail(`falta ${t}`));
  const names = new Set();

  function primary() {
    const t = tokens[i++];
    if (t === undefined) fail('está incompleta');
    if (t === '-') { const v = binary(3); return (s) => -v(s); }
    if (t === '(') { const v = binary(1); eat(')'); return v; }
    if (/^\d/.test(t)) { const n = Number(t); return () => n; }
    if (/^[A-Za-z_]/.test(t)) {
      if (tokens[i] === '(') {
        if (!Object.hasOwn(FUNCS, t)) fail(`no existe la función ${t}`);
        const fn = FUNCS[t]; const args = [];
        i++;
        if (tokens[i] !== ')') do args.push(binary(1)); while (tokens[i] === ',' && ++i);
        eat(')');
        return (s) => fn(...args.map((a) => a(s)));
      }
      names.add(t);
      return (s) => (Object.hasOwn(s, t) ? Number(s[t]) : NaN);
    }
    return fail(`símbolo ${t}`);
  }
  function binary(min) {
    let left = primary();
    while (OPS[tokens[i]] >= min) {
      const op = tokens[i++]; const l = left;
      const r = binary(op === '^' ? 4 : OPS[op] + 1);
      left = (s) => APPLY[op](l(s), r(s));
    }
    return left;
  }
  const run = binary(1);
  if (i < tokens.length) fail(`sobra ${tokens[i]}`);
  const out = { run, names: [...names] };
  cache.set(src, out);
  return out;
}

export function evaluate(src, scope) {
  const v = compile(src).run(scope);
  return Number.isFinite(v) ? v : null;
}
