// Música ambiental compuesta en el momento con Web Audio: acordes largos, bajo y notas sueltas
// que se abren a medida que avanza la experiencia. No descarga nada ni se repite igual.
const hz = (n) => 440 * 2 ** ((n - 69) / 12);
const TONOS = {
  claro: { ac: [[45, 52, 57, 61, 64], [42, 49, 57, 61, 66], [38, 50, 57, 62, 66], [40, 52, 56, 59, 64]], esc: [69, 71, 73, 76, 78, 81, 83], dur: 9 },
  hondo: { ac: [[38, 50, 53, 57, 60], [34, 50, 53, 58, 62], [41, 48, 53, 57, 60], [36, 48, 55, 58, 64]], esc: [62, 65, 67, 69, 72, 74, 77], dur: 8.5 },
  sereno: { ac: [[40, 52, 55, 59, 66], [36, 52, 55, 60, 64], [43, 50, 55, 59, 66], [38, 50, 57, 60, 66]], esc: [67, 71, 74, 76, 78, 79, 83], dur: 10 },
  tenso: { ac: [[43, 50, 55, 58, 62], [39, 51, 55, 58, 65], [46, 53, 58, 62, 65], [41, 53, 57, 60, 67]], esc: [67, 70, 72, 74, 77, 79, 82], dur: 8 },
};
export function crearMusica(tono) {
  const T = TONOS[tono] || TONOS.claro; const C = window.AudioContext || window.webkitAudioContext; if (!C) return null;
  try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch { /* no disponible */ } // suena aunque el iPhone esté en silencio
  const c = new C(); const salida = c.createGain(); salida.gain.value = 0; const comp = c.createDynamicsCompressor(); comp.threshold.value = -16; salida.connect(comp).connect(c.destination);
  // Sala grande: reverberación generada con ruido que se apaga
  const seg = 4.2; const ir = c.createBuffer(2, c.sampleRate * seg, c.sampleRate); for (let k = 0; k < 2; k++) { const d = ir.getChannelData(k); let y = 0; for (let i = 0; i < d.length; i++) { y += ((Math.random() * 2 - 1) - y) * 0.45; d[i] = y * (1 - i / d.length) ** 2.6; } }
  const rev = c.createConvolver(); rev.buffer = ir; const hum = c.createGain(); hum.gain.value = 0.75; rev.connect(hum).connect(salida);
  const filtro = c.createBiquadFilter(); filtro.type = 'lowpass'; filtro.frequency.value = 420; filtro.Q.value = 0.4; filtro.connect(salida); filtro.connect(rev);
  let vol = 1; let p = 0; let i = 0; let prox = 0; let timer; let vivo = true; const obj = () => 0.5 * vol;
  const nota = (n, t, dur, g, tipo, det, dest, att) => { const o = c.createOscillator(); const a = c.createGain(); o.type = tipo; o.frequency.value = hz(n); o.detune.value = det; a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(g, t + att); a.gain.setTargetAtTime(0, t + dur * 0.72, dur * 0.17); o.connect(a).connect(dest); o.start(t); o.stop(t + dur * 1.7); };
  const campana = (n, t, g) => { const o = c.createOscillator(); const m = c.createOscillator(); const mg = c.createGain(); const a = c.createGain(); o.frequency.value = hz(n); m.frequency.value = hz(n) * 2.001; mg.gain.setValueAtTime(hz(n) * 0.9, t); mg.gain.exponentialRampToValueAtTime(1, t + 1.1); a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(g, t + 0.012); a.gain.exponentialRampToValueAtTime(0.0001, t + 3.6); m.connect(mg).connect(o.frequency); o.connect(a); a.connect(rev); a.connect(salida); o.start(t); m.start(t); o.stop(t + 3.8); m.stop(t + 3.8); };
  const acorde = (t) => {
    const a = T.ac[i++ % T.ac.length]; const d = T.dur; filtro.frequency.setTargetAtTime(420 + 1900 * p ** 1.3, t, 3);
    a.forEach((n, k) => { if (k === 0) { nota(n, t, d, 0.17, 'sine', 0, salida, 2); nota(n, t, d, 0.035, 'sawtooth', 3, filtro, 2.5); } else for (const det of [-6, 6]) nota(n, t, d, 0.026, 'sawtooth', det + k, filtro, 3); });
    if (p > 0.35) nota(a[4] + 12, t, d, 0.022 * p, 'triangle', 0, rev, 4);
    const N = Math.round(1 + p * 4 + Math.random() * 1.5); for (let k = 0; k < N; k++) campana(T.esc[Math.floor(Math.random() * T.esc.length)] - (Math.random() < 0.35 ? 12 : 0), t + 0.6 + ((k + Math.random() * 0.4) / N) * (d - 1), 0.045 + 0.035 * p);
    if (p > 0.45) for (let k = 0; k < 4; k++) { const o = c.createOscillator(); const g = c.createGain(); const q = t + (k * d) / 4; o.frequency.setValueAtTime(74, q); o.frequency.exponentialRampToValueAtTime(38, q + 0.22); g.gain.setValueAtTime(0.0001, q); g.gain.linearRampToValueAtTime(0.2 * p, q + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, q + 0.7); o.connect(g).connect(salida); o.start(q); o.stop(q + 0.75); }
  };
  const ciclo = () => { if (!vivo || c.state !== 'running') return; while (prox < c.currentTime + 1.5) { if (prox < c.currentTime) prox = c.currentTime + 0.08; acorde(prox); prox += T.dur; } };
  return {
    iniciar() { c.resume(); salida.gain.setTargetAtTime(obj(), c.currentTime, 1.4); timer = setInterval(ciclo, 350); },
    avance(x) { p = x; }, volumen(v) { vol = v; salida.gain.setTargetAtTime(obj(), c.currentTime, 0.4); }, pausa() { c.suspend(); }, sigue() { c.resume(); },
    cerrar() { vivo = false; clearInterval(timer); if (c.state === 'closed') return; if (c.state === 'running') { salida.gain.setTargetAtTime(0, c.currentTime, 0.6); setTimeout(() => c.state !== 'closed' && c.close().catch(() => {}), 2600); } else c.close().catch(() => {}); },
  };
}

// ---------- Narración con la voz del dispositivo ----------
export function mejorVoz() {
  const l = (window.speechSynthesis?.getVoices() || []).filter((v) => v.lang?.toLowerCase().startsWith('es')); const nota = (v) => (/premium|enhanced|mejorada|natural|neural/i.test(v.name + v.voiceURI) ? 10 : 0) + (/es[-_]es/i.test(v.lang) ? 4 : 0) + (v.localService ? 1 : 0) + (/eloquence|compact/i.test(v.voiceURI) ? -3 : 0);
  return l.sort((a, b) => nota(b) - nota(a))[0] || null;
}
export const vozBuena = (v) => Boolean(v && /premium|enhanced|mejorada|natural|neural/i.test(v.name + v.voiceURI));
