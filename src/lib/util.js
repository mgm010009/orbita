import { useEffect, useRef, useState, useSyncExternalStore } from 'react';

// ---------- Números y textos ----------
const nf = (o) => new Intl.NumberFormat('es-ES', { useGrouping: 'always', ...o });
const F0 = nf({ maximumFractionDigits: 0 });
const F1 = nf({ maximumFractionDigits: 1 });
const F2 = nf({ maximumFractionDigits: 2 });
const E0 = nf({ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
const E2 = nf({ style: 'currency', currency: 'EUR' });

export const n0 = (v) => F0.format(v || 0);
export const n1 = (v) => F1.format(v || 0);
export const eur = (v) => (Math.abs(v) < 100 && Math.abs(v % 1) > 0.004 ? E2 : E0).format(v || 0);
export const pct = (v) => `${F1.format(v || 0)} %`;
export const compact = (v) => {
  const a = Math.abs(v);
  if (a >= 1e6) return `${F1.format(v / 1e6)} M`;
  if (a >= 1e4) return `${F1.format(v / 1e3)} mil`;
  return a < 10 && v % 1 ? F2.format(v) : F0.format(v);
};
export const horas = (min) => {
  const h = Math.floor(min / 60); const m = Math.round(min % 60);
  return h ? (m ? `${n0(h)} h ${m} min` : `${n0(h)} h`) : `${m} min`;
};
const plural = (v, uno, varios) => `${F1.format(v)} ${v === 1 ? uno : varios}`;
// Formatea según la unidad que usan métricas, simuladores y artículos.
export const fmt = (v, u = 'n', corto = false) => {
  if (v === null || v === undefined || !Number.isFinite(v)) return '—';
  if (u === '€') return corto && Math.abs(v) >= 1e4 ? `${compact(v)} €` : eur(v);
  if (u === '%') return pct(v);
  if (u === 'h') return `${F1.format(v)} h`;
  if (u === 'x') return `${F1.format(v)}×`;
  if (u === 'meses') return plural(v, 'mes', 'meses');
  if (u === 'mes') return `Mes ${F0.format(v)}`;
  if (u === 'días') return plural(v, 'día', 'días');
  if (u === 'min') return horas(v);
  if (u === 'pts') return `${F1.format(v)} pts`;
  return corto ? compact(v) : F2.format(v);
};
export const parseNum = (s) => {
  if (typeof s === 'number') return s;
  let t = String(s ?? '').replace(/[\s€%]/g, '');
  if (!t) return null;
  // «1.234,5» y «1234.5» son válidos: si hay coma, los puntos separan miles.
  if (t.includes(',')) t = t.replace(/\./g, '').replace(',', '.');
  else if (/^-?\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, '');
  const v = Number(t);
  return Number.isFinite(v) ? v : null;
};
export const norm = (s) => String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
export const cx = (...a) => a.filter(Boolean).join(' ');
export const suma = (l, f = (x) => x) => l.reduce((t, x) => t + (f(x) || 0), 0);
export const hash = (s) => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };

// ---------- Fechas (siempre 'AAAA-MM-DD' en hora local) ----------
const p2 = (n) => String(n).padStart(2, '0');
export const iso = (d) => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
export const hoy = () => iso(new Date());
export const toDate = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d || 1); };
export const masDias = (s, n) => { const d = toDate(s); d.setDate(d.getDate() + n); return iso(d); };
export const masMeses = (s, n) => {
  const d = toDate(s); const dia = d.getDate();
  d.setDate(1); d.setMonth(d.getMonth() + n);
  d.setDate(Math.min(dia, new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate()));
  return iso(d);
};
export const mesDe = (s) => s.slice(0, 7);
export const ultimosMeses = (n, hasta = hoy()) => Array.from({ length: n }, (_, i) => mesDe(masMeses(`${mesDe(hasta)}-01`, i - n + 1)));
export const mesCorto = (m) => toDate(`${m.slice(0, 7)}-01`).toLocaleDateString('es-ES', { month: 'short' }).replace('.', '');
export const mesLargo = (m) => toDate(`${m.slice(0, 7)}-01`).toLocaleDateString('es-ES', { month: 'long', year: 'numeric' });
export const fechaCorta = (s) => toDate(s).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', ...(s.slice(0, 4) !== hoy().slice(0, 4) && { year: 'numeric' }) }).replace('.', '');
export const hace = (t) => {
  const d = Math.round((toDate(hoy()) - toDate(iso(new Date(t)))) / 864e5);
  if (d <= 0) { const m = Math.max(0, Math.round((Date.now() - t) / 6e4)); return m < 2 ? 'ahora' : m < 60 ? `hace ${m} min` : `hace ${Math.round(m / 60)} h`; }
  return d === 1 ? 'ayer' : d < 7 ? `hace ${d} días` : fechaCorta(iso(new Date(t)));
};

// ---------- Rutas con # (funciona en cualquier alojamiento y con el gesto «atrás») ----------
const leer = () => (location.hash.replace(/^#\/?/, '') || 'inicio');
const oir = (fn) => { addEventListener('hashchange', fn); return () => removeEventListener('hashchange', fn); };
export const useRuta = () => useSyncExternalStore(oir, leer);
export const ir = (r) => { location.hash = `/${r}`; };
export const cambiar = (r) => { history.replaceState(history.state, '', `#/${r}`); dispatchEvent(new HashChangeEvent('hashchange')); };
let pasos = 0;
addEventListener?.('hashchange', (e) => { if (e.oldURL) pasos++; });
export const volver = (alt) => { if (pasos > 0 && history.length > 1) history.back(); else ir(alt); };

// ---------- Hooks ----------
export const reducido = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// Número que se desliza hasta su nuevo valor.
export function useAnimado(valor, ms = 420) {
  const [v, setV] = useState(valor);
  const ref = useRef(valor);
  useEffect(() => {
    const de = ref.current;
    if (!Number.isFinite(valor) || !Number.isFinite(de) || reducido() || document.hidden) { ref.current = valor; setV(valor); return undefined; }
    const t0 = performance.now(); let raf;
    const paso = (t) => {
      const k = Math.min(1, Math.max(0, (t - t0) / ms));
      ref.current = de + (valor - de) * (1 - (1 - k) ** 3);
      setV(ref.current);
      if (k < 1) raf = requestAnimationFrame(paso);
    };
    raf = requestAnimationFrame(paso);
    return () => cancelAnimationFrame(raf);
  }, [valor, ms]);
  return v;
}

export function useAncho() {
  const ref = useRef(null);
  const [w, setW] = useState(0);
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setW(Math.round(e.contentRect.width)));
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);
  return [ref, w];
}

// ---------- Archivos ----------
export const leerDataURL = (f) => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = () => no(r.error); r.readAsDataURL(f); });

export async function reducirImagen(file, max = 1400, calidad = 0.82, cuadrada = false) {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    await new Promise((ok, no) => { img.onload = ok; img.onerror = () => no(new Error('No se ha podido leer la imagen')); img.src = url; });
    const lado = Math.min(img.width, img.height);
    const [sx, sy, sw, sh] = cuadrada ? [(img.width - lado) / 2, (img.height - lado) / 2, lado, lado] : [0, 0, img.width, img.height];
    const k = Math.min(1, max / Math.max(sw, sh));
    const c = document.createElement('canvas');
    c.width = Math.round(sw * k); c.height = Math.round(sh * k);
    const g = c.getContext('2d');
    g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height);
    g.drawImage(img, sx, sy, sw, sh, 0, 0, c.width, c.height);
    return c.toDataURL('image/jpeg', calidad);
  } finally { URL.revokeObjectURL(url); }
}

// Comparte (iPhone) o descarga (ordenador) un archivo de texto.
export async function entregar(nombre, contenido, tipo = 'text/plain') {
  const f = new File([contenido], nombre, { type: tipo });
  if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [f] })) {
    try { await navigator.share({ files: [f] }); return true; } catch (e) { if (e.name === 'AbortError') return false; }
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(f); a.download = nombre; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  return true;
}
// Solo enlaces web: evita que una dirección pegada ejecute código.
export const enlace = (u) => { try { const x = new URL(/^[a-z]+:/i.test(u) ? u : `https://${u}`); return ['http:', 'https:'].includes(x.protocol) ? x.href : null; } catch { return null; } };
export const dominio = (u) => { try { return new URL(enlace(u)).hostname.replace(/^www\./, ''); } catch { return ''; } };
