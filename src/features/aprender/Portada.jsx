// La portada de cada artículo sale de su propio contenido: dibuja el esquema que vas a encontrar dentro.
import { useId } from 'react';
import { VISUALES } from '../../content/formato.js';
import { hash } from '../../lib/util.js';

const R = (h, i, a, b) => a + (((h >>> (i * 3)) % 97) / 96) * (b - a);
const M = {
  embudo: (b) => b[1].slice(0, 5).map((e, i, l) => { const w = 26 + 104 * Math.sqrt(e[1] / l[0][1]); return <rect key={i} x={100 - w / 2} y={16 + i * 18} width={w} height="13" rx="4" opacity={1 - i * 0.16} fill="var(--c)" />; }),
  barras: (b) => { const d = b[1].datos; const m = Math.max(...d.map((x) => x[1])) || 1; return d.slice(0, 6).map((x, i, l) => { const h = 10 + (x[1] / m) * 70; const w = 96 / l.length; return <rect key={i} x={52 + i * w} y={102 - h} width={w - 6} height={h} rx="4" fill="var(--c)" opacity={0.45 + (0.55 * x[1]) / m} />; }); },
  linea: (b) => b[1].series.map((s, j) => { const t = b[1].series.flatMap((q) => q.puntos); const a = Math.min(...t); const r = Math.max(...t) - a || 1; const p = s.puntos.map((v, i) => [34 + (i / (s.puntos.length - 1)) * 132, 98 - ((v - a) / r) * 74]); return <g key={j} opacity={j ? 0.45 : 1}><polyline points={p.join(' ')} fill="none" stroke="var(--c)" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" /><circle cx={p.at(-1)[0]} cy={p.at(-1)[1]} r="7" fill="var(--c)" /></g>; }),
  flujo: (b) => { const n = Math.min(5, b[1].length); return <><path d={Array.from({ length: n }, (_, i) => `${i ? 'L' : 'M'}${36 + (i * 128) / (n - 1)} ${i % 2 ? 44 : 78}`).join('')} stroke="var(--c)" strokeWidth="2.5" fill="none" opacity=".5" />{Array.from({ length: n }, (_, i) => <circle key={i} cx={36 + (i * 128) / (n - 1)} cy={i % 2 ? 44 : 78} r={i === n - 1 ? 13 : 9} fill={i === n - 1 ? 'var(--c)' : 'var(--p)'} stroke="var(--c)" strokeWidth="3" />)}</>; },
  ciclo: (b) => { const n = b[1].length; return <><circle cx="100" cy="60" r="36" fill="none" stroke="var(--c)" strokeWidth="3" strokeDasharray="150 30" opacity=".6" />{b[1].map((_, i) => { const a = ((i * 360) / n - 90) * (Math.PI / 180); return <circle key={i} cx={100 + Math.cos(a) * 36} cy={60 + Math.sin(a) * 36} r={i ? 8 : 12} fill="var(--c)" opacity={1 - i * 0.14} />; })}</>; },
  capas: (b) => b[1].map((_, i, l) => { const h = 80 / l.length; const w = 44 + (i * 88) / Math.max(1, l.length - 1); return <rect key={i} x={100 - w / 2} y={20 + i * h} width={w} height={h - 5} rx="5" fill="var(--c)" opacity={1 - i * 0.17} />; }),
  matriz: (b) => <><path d="M100 14V106M42 60H158" stroke="var(--c)" strokeWidth="2" opacity=".45" />{b[1].puntos.map((p, i) => <circle key={i} cx={48 + p.x * 1.04} cy={100 - p.y * 0.8} r={i ? 7 : 12} fill="var(--c)" opacity={i ? 0.55 : 1} />)}</>,
  reparto: (b) => { const t = b[1].partes.reduce((a, p) => a + p[1], 0); let x = 34; return b[1].partes.map((p, i) => { const w = (p[1] / t) * 132; const r = <rect key={i} x={x} y={i ? 46 : 34} width={Math.max(2, w - 3)} height={i ? 30 : 54} rx="4" fill="var(--c)" opacity={1 - i * 0.16} />; x += w; return r; }); },
  comparar: (_, h) => <><rect x="42" y={R(h, 1, 34, 58)} width="48" height="80" rx="9" fill="var(--c)" opacity=".4" /><rect x="110" y={R(h, 2, 14, 32)} width="48" height="110" rx="9" fill="var(--c)" /></>,
  calc: (_, h) => [0, 1, 2].map((i) => { const x = R(h, i, 60, 145); return <g key={i}><path d={`M38 ${34 + i * 26}H162`} stroke="var(--c)" strokeWidth="4" strokeLinecap="round" opacity=".3" /><path d={`M38 ${34 + i * 26}H${x}`} stroke="var(--c)" strokeWidth="4" strokeLinecap="round" /><circle cx={x} cy={34 + i * 26} r="8" fill="var(--c)" /></g>; }),
  sim: (_, h) => <><path d={`M36 22C80 ${R(h, 1, 30, 60)} 110 92 164 98`} stroke="var(--c)" strokeWidth="4" fill="none" strokeLinecap="round" /><path d={`M36 98C80 ${R(h, 2, 70, 95)} 120 50 164 20`} stroke="var(--c)" strokeWidth="4" fill="none" strokeLinecap="round" opacity=".5" /><circle cx="103" cy="66" r="10" fill="var(--c)" /></>,
};
export function Portada({ a, grande }) {
  const id = useId(); const h = hash(a.id); const vis = a.bloques.filter((b) => VISUALES.includes(b[0])); const b = vis.find((x) => !['calc', 'comparar', 'sim'].includes(x[0])) || vis[0] || ['comparar'];
  return (
    <svg className="portada" viewBox="0 0 200 120" preserveAspectRatio={grande ? 'xMidYMid meet' : 'xMidYMid slice'} aria-hidden="true">
      <defs><radialGradient id={id} cx={`${R(h, 3, 10, 90)}%`} cy={`${R(h, 4, -10, 30)}%`} r="95%"><stop stopColor="var(--c)" stopOpacity=".42" /><stop offset="1" stopColor="var(--c)" stopOpacity="0" /></radialGradient></defs>
      {!grande && <><rect width="200" height="120" fill="var(--p)" /><rect width="200" height="120" fill={`url(#${id})`} /></>}
      <g className="port-m">{M[b[0]](b, h)}</g>
    </svg>
  );
}
