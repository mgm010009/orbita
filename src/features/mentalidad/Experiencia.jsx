import { useCallback, useEffect, useRef, useState } from 'react';
import { ajustar, guardar, uno, useDatos } from '../../data/store.js';
import { cx, ir, reducido, volver } from '../../lib/util.js';
import { Boton, BotonIcono, Cabecera, Vacio } from '../../ui/base.jsx';
import { Icono } from '../../ui/Icono.jsx';
import { EXPERIENCIAS } from './experiencias.js';
import { ESCENAS, encajar } from './escenas.js';
import { crearMusica, mejorVoz, vozBuena } from './musica.js';

export function Experiencia({ id }) {
  const x = EXPERIENCIAS.find((e) => e.id === id);
  if (!x) return <div className="pag"><Cabecera titulo="Experiencia" atras="mentalidad" /><Vacio t="No encuentro esta experiencia" /></div>;
  return <Sala key={id} x={x} />;
}
function Sala({ x }) {
  const s = useDatos(); const [fase, setFase] = useState('umbral'); const [i, setI] = useState(0); const [pausa, setPausa] = useState(false); const [mandos, setMandos] = useState(false);
  const [son, setSon] = useState(s.ajustes.sonido !== false); const [hayVoz, setHayVoz] = useState(null); const [voz, setVoz] = useState(Boolean(x.audio));
  const lienzo = useRef(null); const mus = useRef(null); const av = useRef(0); const est = useRef({}); const aud = useRef(null); const candado = useRef(null); est.current = { fase, pausa, i };
  const total = x.lineas.reduce((a, l) => a + l[1], 0); const hasta = x.lineas.slice(0, i).reduce((a, l) => a + l[1], 0);

  useEffect(() => { const f = () => { const v = mejorVoz(); setHayVoz(v); if (vozBuena(v) && s.ajustes.voz !== false) setVoz(true); else if (s.ajustes.voz) setVoz(true); }; f(); window.speechSynthesis?.addEventListener?.('voiceschanged', f); return () => window.speechSynthesis?.removeEventListener?.('voiceschanged', f); }, []); // eslint-disable-line
  // Escena: sigue el avance con suavidad. Con movimiento reducido se redibuja solo al cambiar de frase.
  useEffect(() => {
    let raf; let t = 12; let ant = 0; const quieto = reducido();
    const pinta = (ms) => { const { fase: f, pausa: q } = est.current; if (ms - ant > 30) { const dt = Math.min(0.1, (ms - ant) / 1000); ant = ms; if (!q) t += quieto ? 0 : dt; const meta = f === 'umbral' ? 0.3 : f === 'fin' ? 1 : av.current; pinta.p = pinta.p === undefined ? meta : pinta.p + (meta - pinta.p) * (quieto ? 1 : Math.min(1, dt * 0.5)); const [g, w, h] = encajar(lienzo.current, 1.75); ESCENAS[x.escena](g, w, h, t, pinta.p); } raf = requestAnimationFrame(pinta); };
    raf = requestAnimationFrame(pinta); return () => cancelAnimationFrame(raf);
  }, [x.escena]);
  const parar = useCallback(() => { window.speechSynthesis?.cancel(); aud.current?.pause(); mus.current?.cerrar(); mus.current = null; candado.current?.release?.().catch(() => {}); candado.current = null; }, []);
  useEffect(() => parar, [parar]);
  useEffect(() => { const f = () => { if (document.hidden && est.current.fase === 'viva') setPausa(true); }; document.addEventListener('visibilitychange', f); return () => document.removeEventListener('visibilitychange', f); }, []);

  const empezar = () => {
    parar(); av.current = 0; setI(0); setPausa(false); setFase('viva'); setMandos(false);
    if (son) { mus.current = crearMusica(x.tono); mus.current?.iniciar(); }
    navigator.wakeLock?.request('screen').then((l) => { candado.current = l; }).catch(() => {});
  };
  // Pasa de frase al acabar la narración o su tiempo en pantalla, lo que tarde más.
  useEffect(() => {
    if (fase !== 'viva' || pausa) return undefined;
    av.current = (hasta + x.lineas[i][1]) / total; mus.current?.avance(av.current); let vivo = true; const t = []; const [texto, seg] = x.lineas[i];
    const sigue = () => { if (!vivo) return; if (i + 1 < x.lineas.length) setI(i + 1); else { setFase('fin'); guardar('vista', { id: `v:${x.id}`, veces: (uno(s, 'vista', `v:${x.id}`)?.veces || 0) + 1 }); setTimeout(() => est.current.fase === 'fin' && parar(), 5000); } };
    if (voz && (x.audio || hayVoz)) {
      let listoT = false; let listoV = false; const ok = () => listoT && listoV && t.push(setTimeout(sigue, 500)); const hecho = () => { if (!listoV) { listoV = true; ok(); } };
      t.push(setTimeout(() => { listoT = true; ok(); }, Math.min(seg, 4.2) * 1000)); t.push(setTimeout(hecho, seg * 1000 + 9000));
      t.push(setTimeout(() => { if (x.audio) { const a = new Audio(x.audio[i]); aud.current = a; a.onended = hecho; a.onerror = hecho; a.play().catch(hecho); } else { const u = new SpeechSynthesisUtterance(texto); u.voice = hayVoz; u.lang = hayVoz.lang; u.rate = 0.86; u.pitch = 0.92; u.onend = hecho; u.onerror = hecho; speechSynthesis.speak(u); } }, 650));
    } else t.push(setTimeout(sigue, seg * 1000));
    return () => { vivo = false; t.forEach(clearTimeout); window.speechSynthesis?.cancel(); aud.current?.pause(); };
  }, [fase, pausa, i, voz]); // eslint-disable-line
  useEffect(() => { if (pausa) mus.current?.pausa(); else mus.current?.sigue(); }, [pausa]);
  useEffect(() => { if (!mandos || pausa || fase !== 'viva') return undefined; const t = setTimeout(() => setMandos(false), 3500); return () => clearTimeout(t); }, [mandos, pausa, fase]);
  const cambiaSon = () => { const n = !son; setSon(n); ajustar('sonido', n); if (n && fase === 'viva' && !mus.current) { mus.current = crearMusica(x.tono); mus.current?.avance(av.current); mus.current?.iniciar(); } else mus.current?.volumen(n ? 1 : 0); };
  const cambiaVoz = () => { ajustar('voz', !voz); setVoz(!voz); }; const salir = () => { parar(); volver('mentalidad'); };
  const opVoz = (x.audio || hayVoz) && <button type="button" aria-pressed={voz} onClick={cambiaVoz}><Icono n="voz" t={19} />Voz</button>;
  return (
    <div className={cx('sala', `f-${fase}`)}>
      <canvas ref={lienzo} aria-hidden="true" /><div className="sala-v" />
      {fase === 'umbral' && <div className="sala-u"><BotonIcono n="atras" l="Volver" onClick={salir} /><div><small>{x.lema}</small><h1>{x.titulo}</h1><p>Dos minutos. Mejor con auriculares y sin prisa.</p><div className="sala-o"><button type="button" aria-pressed={son} onClick={cambiaSon}><Icono n={son ? 'audio' : 'mudo'} t={19} />Música</button>{opVoz}</div>{!x.audio && hayVoz && voz && <p className="sala-n">La narración usa la voz de tu dispositivo.</p>}<Boton icono="seguir" ancho onClick={empezar}>Empezar</Boton></div></div>}
      {fase === 'viva' && <>
        <button type="button" className="sala-t" aria-label={mandos ? 'Ocultar controles' : 'Mostrar controles'} onClick={() => setMandos(!mandos)}><p key={i} className={cx(pausa && 'quieta')} aria-live="polite">{x.lineas[i][0]}</p></button>
        <div className={cx('sala-c', (mandos || pausa) && 'on')}><div><BotonIcono n="cerrar" l="Salir" onClick={salir} /></div><div className="sala-o"><BotonIcono n="atras" l="Frase anterior" onClick={() => setI(Math.max(0, i - 1))} /><button type="button" className="sala-p" aria-label={pausa ? 'Seguir' : 'Pausa'} onClick={() => setPausa(!pausa)}><Icono n={pausa ? 'seguir' : 'pausa'} t={28} g={3} /></button><BotonIcono n="sig" l="Frase siguiente" onClick={() => setI(Math.min(x.lineas.length - 1, i + 1))} /></div><div className="sala-o"><button type="button" aria-pressed={son} onClick={cambiaSon}><Icono n={son ? 'audio' : 'mudo'} t={19} />Música</button>{opVoz}</div></div>
        <i className="sala-b"><s style={{ transform: `scaleX(${av.current})`, transitionDuration: `${x.lineas[i][1]}s` }} /></i>
      </>}
      {fase === 'fin' && <div className="sala-u sala-f"><div><small>Antes de irte</small><h2>{x.pregunta}</h2><Boton ancho icono="pluma" onClick={() => { parar(); ir(`diario/${encodeURIComponent(x.pregunta)}`); }}>Responder en el diario</Boton><div className="sala-o"><button type="button" onClick={empezar}><Icono n="recuperar" t={18} />Repetir</button><button type="button" onClick={salir}><Icono n="cerrar" t={18} />Salir</button></div></div></div>}
    </div>
  );
}
