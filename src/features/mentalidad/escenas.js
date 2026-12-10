// Escenas dibujadas en tiempo real. f(g, w, h, t, p): t = segundos, p = avance de 0 a 1.
// Sin vídeos: pesan unos pocos KB y funcionan sin conexión.
const TAU = Math.PI * 2;
const az = (n) => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
const mezcla = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
const rgb = (c, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
const cielo = (g, w, h, paradas) => { const l = g.createLinearGradient(0, 0, 0, h); paradas.forEach(([o, c]) => l.addColorStop(o, c)); g.fillStyle = l; g.fillRect(0, 0, w, h); };
const halo = (g, x, y, r, c, a) => { const l = g.createRadialGradient(x, y, 0, x, y, r); l.addColorStop(0, rgb(c, a)); l.addColorStop(0.35, rgb(c, a * 0.35)); l.addColorStop(1, rgb(c, 0)); g.fillStyle = l; g.fillRect(x - r, y - r, r * 2, r * 2); };
const estrellas = (g, w, h, n, t, a) => { for (let i = 0; i < n; i++) { const b = 0.35 + 0.65 * Math.abs(Math.sin(t * (0.2 + az(i) * 0.5) + i)); g.fillStyle = `rgba(255,246,230,${a * b * (0.3 + az(i + 50) * 0.7)})`; const r = 0.5 + az(i + 90) * 1.1; g.fillRect(az(i + 7) * w, az(i + 31) ** 1.5 * h, r, r); } };
const perfil = (g, w, h, base, amp, sem, dx, color) => { g.fillStyle = color; g.beginPath(); g.moveTo(0, h); for (let i = 0; i <= 60; i++) { const x = (i / 60) * w; const u = (x + dx) / w; g.lineTo(x, base - amp * (0.5 + 0.5 * Math.sin(u * 3.1 + sem)) - amp * 0.45 * Math.abs(Math.sin(u * 7.3 + sem * 2)) - amp * 0.12 * Math.sin(u * 23 + sem * 5)); } g.lineTo(w, h); g.fill(); };

function amanecer(g, w, h, t, p) {
  const k = Math.min(1, p * 1.15); const n = [9, 10, 24];
  cielo(g, w, h, [[0, rgb(mezcla(n, [38, 56, 110], k))], [0.42, rgb(mezcla([16, 16, 38], [138, 84, 110], k))], [0.64, rgb(mezcla([38, 24, 40], [248, 158, 84], k))], [0.75, rgb(mezcla([60, 32, 36], [255, 206, 132], k))], [1, '#0a0706']]);
  estrellas(g, w, h * 0.6, 110, t, 1 - k); const sy = h * (0.79 - 0.2 * k); halo(g, w * 0.62, sy, h * 0.55, [255, 168, 84], 0.18 + 0.42 * k);
  g.fillStyle = rgb([255, 236, 200], Math.min(1, k * 1.6)); g.beginPath(); g.arc(w * 0.62, sy, Math.min(w, h) * 0.07, 0, TAU); g.fill();
  [[0.72, 0.1, 1.2, 5, [92, 58, 74]], [0.77, 0.12, 3.1, 9, [60, 38, 52]], [0.84, 0.13, 5.3, 15, [33, 22, 31]], [0.94, 0.12, 8.2, 24, [12, 9, 13]]].forEach(([b, a, s, v, c]) => { perfil(g, w, h, h * b, h * a, s, t * v * 0.4, rgb(mezcla(mezcla(c, [8, 8, 16], 0.55), c, k))); const l = g.createLinearGradient(0, h * (b - 0.09), 0, h * (b + 0.05)); l.addColorStop(0, 'rgba(255,170,110,0)'); l.addColorStop(1, `rgba(255,170,110,${0.07 * k})`); g.fillStyle = l; g.fillRect(0, h * (b - 0.09), w, h * 0.14); });
}
function mar(g, w, h, t, p) {
  cielo(g, w, h, [[0, '#05060f'], [0.45, '#0f1730'], [0.56, '#2a3350'], [0.57, '#0d1424'], [1, '#040509']]); estrellas(g, w, h * 0.52, 130, t, 0.9);
  const mx = w * 0.5; const my = h * (0.34 - 0.08 * p); const r = Math.min(w, h) * 0.085; halo(g, mx, my, h * 0.42, [255, 214, 160], 0.34); g.fillStyle = '#fff0d8'; g.beginPath(); g.arc(mx, my, r, 0, TAU); g.fill();
  const y0 = h * 0.57; const brava = 1 + 1.5 * Math.sin(Math.min(1, p * 1.1) * Math.PI);
  for (let i = 0; i < 34; i++) {
    const k = i / 33; const y = y0 + k ** 1.7 * (h - y0); const amp = (1 + k * 13) * brava; g.beginPath();
    for (let j = 0; j <= 44; j++) { const x = (j / 44) * w; const o = Math.sin(j * (0.85 - k * 0.6) + t * (0.9 - k * 0.3) + i * 1.9) * amp * 0.5 + Math.sin(j * 0.31 - t * 0.6 + i) * amp * 0.5; j ? g.lineTo(x, y + o) : g.moveTo(x, y + o); }
    const l = g.createLinearGradient(0, 0, w, 0); const a = 0.1 + 0.5 * (1 - k); const s = 0.06 + k * 0.28; l.addColorStop(0, 'rgba(120,150,215,.07)'); l.addColorStop(Math.max(0.01, 0.5 - s), 'rgba(150,170,220,.1)'); l.addColorStop(0.5, `rgba(255,222,170,${a})`); l.addColorStop(Math.min(0.99, 0.5 + s), 'rgba(150,170,220,.1)'); l.addColorStop(1, 'rgba(120,150,215,.07)'); g.strokeStyle = l; g.lineWidth = 1 + k * 2.4; g.stroke();
  }
  const bx = w * (0.24 + 0.4 * p); const by = y0 + h * 0.075 + Math.sin(t * 0.9) * 3 * brava; const e = Math.min(w, h) / 400; g.save(); g.translate(bx, by); g.rotate(Math.sin(t * 0.8) * 0.06 * brava); g.scale(e, e); g.fillStyle = '#07080d'; g.beginPath(); g.moveTo(-26, 0); g.quadraticCurveTo(0, 17, 28, -2); g.closePath(); g.fill(); g.fillRect(-1, -48, 2, 48); g.fillStyle = 'rgba(244,222,188,.88)'; g.beginPath(); g.moveTo(3, -46); g.quadraticCurveTo(24, -22, 22, -6); g.lineTo(3, -6); g.fill(); g.restore();
}
function ciudad(g, w, h, t, p) {
  cielo(g, w, h, [[0, '#06070f'], [0.5, '#161733'], [0.8, '#4a2e3f'], [1, '#150d10']]); estrellas(g, w, h * 0.4, 60, t, 0.6); halo(g, w * 0.5, h * 0.92, h * 0.6, [255, 150, 84], 0.12 + 0.24 * p);
  [[0.5, 0.2, 15, 30, '#151629', 0.5], [0.62, 0.22, 12, 60, '#0f0f1d', 0.8], [0.78, 0.2, 9, 100, '#08080f', 1]].forEach(([base, amp, n, s, col, br], capa) => {
    const an = w / (n - 2); const dx = -((t * (1.2 + capa * 1.3)) % an); const salto = Math.floor((t * (1.2 + capa * 1.3)) / an);
    for (let i = 0; i < n; i++) {
      const q = i + salto + s; const x = dx + (i - 1) * an; const y = h * (base - amp * az(q)); const bw = an * (0.8 + az(q + 3) * 0.2); g.fillStyle = col; g.fillRect(x, y, bw + 1, h - y); if (az(q + 9) > 0.72) g.fillRect(x + bw * 0.48, y - h * 0.035, 1.5, h * 0.035);
      const cw = 5 + capa * 2.2; const ch = cw * 1.35; const gx = cw * 1.75; const gy = ch * 1.75;
      for (let yy = y + gy * 0.7, f = 0; yy < h * 0.97 && f < 42; yy += gy, f++) for (let xx = x + gx * 0.5, c = 0; xx < x + bw - cw; xx += gx, c++) { const z = az(q * 91 + f * 13.7 + c * 5.3); const on = z < 0.05 + p * 0.5; if (on) { g.fillStyle = z < 0.03 ? 'rgba(176,204,255,.75)' : `rgba(255,${190 + Math.round(az(z * 99) * 38)},120,${br * (0.55 + 0.35 * Math.sin(t * 0.4 + z * 60) ** 2)})`; g.fillRect(xx, yy, cw, ch); } else if (capa > 0) { g.fillStyle = 'rgba(255,255,255,.022)'; g.fillRect(xx, yy, cw, ch); } }
    }
  });
}
function forja(g, w, h, t, p) {
  cielo(g, w, h, [[0, '#080505'], [0.55, '#1c0c08'], [1, '#34130a']]); const lat = 0.82 + 0.12 * Math.sin(t * 1.7) + 0.06 * Math.sin(t * 5.1); halo(g, w * 0.5, h * 1.02, h * 0.82, [255, 104, 34], 0.55 * lat); halo(g, w * 0.5, h * 0.74, h * 0.38, [255, 150, 62], (0.12 + 0.4 * p) * lat);
  // La pieza pasa de barra tosca a hoja
  const cx = w * 0.5; const cy = h * 0.74; const L = Math.min(w * 0.36, h * 0.24); const gr = L * 0.2; const k = p ** 1.2; const pt = [[-L, -gr * (1 - 0.55 * k)], [-L * 0.2, -gr * (1 - 0.25 * k)], [L * 0.6, -gr * (1 - 0.35 * k)], [L, -gr * (1 - k)], [L, gr * (1 - k)], [L * 0.6, gr * (1 - 0.35 * k)], [-L * 0.2, gr * (1 - 0.25 * k)], [-L, gr * (1 - 0.55 * k)]];
  g.save(); g.translate(cx, cy); g.rotate(-0.42); const l = g.createLinearGradient(-L, 0, L, 0); l.addColorStop(0, '#59200f'); l.addColorStop(0.35, '#d8541b'); l.addColorStop(0.75, '#ffb050'); l.addColorStop(1, '#fff2cf'); g.shadowColor = 'rgba(255,130,50,.9)'; g.shadowBlur = 34 * lat; g.fillStyle = l; g.beginPath(); pt.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fill(); g.shadowBlur = 0; g.strokeStyle = 'rgba(255,246,220,.5)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(-L * 0.9, 0); g.lineTo(L * (1 - 0.1), 0); g.stroke(); g.restore();
  for (let i = 0; i < 95; i++) { const v = 0.045 + az(i) * 0.1; const f = (t * v + az(i + 40)) % 1; const x = w * (0.08 + az(i + 80) * 0.84) + Math.sin(t * 0.8 + i) * 16 * f; const y = h * (1.04 - f * 1.1); const a = Math.sin(f * Math.PI) * (0.35 + az(i + 5) * 0.65); const r = 0.7 + az(i + 21) * 1.9; g.fillStyle = `rgba(255,${130 + Math.round(az(i) * 90)},60,${a})`; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
  const gol = t % 5.5; if (gol < 0.7) { const a = 1 - gol / 0.7; for (let i = 0; i < 26; i++) { const an = az(i + Math.floor(t / 5.5) * 7) * TAU; const d = gol * (120 + az(i + 3) * 190); g.strokeStyle = `rgba(255,222,150,${a})`; g.lineWidth = 1.3; const x = cx + Math.cos(an) * d; const y = cy + Math.sin(an) * d * 0.7 + gol * gol * 130; g.beginPath(); g.moveTo(x, y); g.lineTo(x - Math.cos(an) * 9, y - Math.sin(an) * 7); g.stroke(); } }
}
function camino(g, w, h, t, p) {
  const k = p; cielo(g, w, h, [[0, '#070713'], [0.4, rgb(mezcla([22, 19, 46], [52, 42, 84], k))], [0.6, rgb(mezcla([64, 38, 60], [222, 130, 92], k))], [0.605, '#17100f'], [1, '#060505']]); estrellas(g, w, h * 0.55, 150, t, 1 - 0.55 * k);
  const hy = h * 0.6; const fx = w * 0.5 + Math.sin(t * 0.07) * w * 0.07; halo(g, fx, hy, h * 0.34, [255, 178, 110], 0.28 + 0.4 * k); perfil(g, w, hy + 1, hy, h * 0.055, 2.2, t * 1.5, '#1a1220');
  const px = (z, x) => { const d = 1 / z; return [fx + Math.sin(z * 0.16 + t * 0.1) * 30 * (1 - d) + (x * w * 0.9) * d, hy + (h - hy) * d]; };
  g.beginPath(); for (let z = 1; z < 60; z *= 1.16) { const [x, y] = px(z, -0.62); z === 1 ? g.moveTo(x, y) : g.lineTo(x, y); } for (let z = 60; z >= 1; z /= 1.16) g.lineTo(...px(z, 0.62)); g.closePath(); const l = g.createLinearGradient(0, hy, 0, h); l.addColorStop(0, '#9c6248'); l.addColorStop(0.2, '#4a3029'); l.addColorStop(1, '#17100e'); g.fillStyle = l; g.fill();
  const av = t * 1.1; for (let i = 0; i < 26; i++) { const z = 1 + ((i * 1.6 - av) % 41.6 + 41.6) % 41.6; const [x1, y1] = px(z, 0); const [x2, y2] = px(z + 0.55, 0); g.strokeStyle = `rgba(255,226,180,${0.75 * Math.min(1, 6 / z)})`; g.lineWidth = Math.max(0.6, 7 / z); g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); for (const s of [-1, 1]) { const [bx, by] = px(z, s * 0.82); const a = 46 / z; g.fillStyle = `rgba(12,9,10,${Math.min(1, 9 / z)})`; g.fillRect(bx, by - a, Math.max(0.7, 4.5 / z), a); g.fillStyle = `rgba(255,190,110,${Math.min(0.95, 5 / z)})`; g.fillRect(bx, by - a, Math.max(0.7, 4.5 / z), Math.max(0.8, 7 / z)); } }
}
export const ESCENAS = { amanecer, mar, ciudad, forja, camino };
export function encajar(c, max = 2) { const r = c.getBoundingClientRect(); const d = Math.min(max, devicePixelRatio || 1); const w = Math.max(1, c.clientWidth || r.width); const h = Math.max(1, c.clientHeight || r.height); if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } const g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); return [g, w, h]; }
