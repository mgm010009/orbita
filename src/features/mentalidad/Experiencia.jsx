import { useCallback, useEffect, useRef, useState } from 'react';
import { ajustar, guardar, uno, useDatos } from '../../data/store.js';
import { cx, ir, reducido, volver } from '../../lib/util.js';
import { Boton, BotonIcono, Cabecera, Vacio } from '../../ui/base.jsx';
import { Icono } from '../../ui/Icono.jsx';
import { EXPERIENCIAS } from './experiencias.js';
import { ESCENAS, encajar } from './escenas.js';
import { crearMusica } from './musica.js';
import { VOZ } from './voz.js';

const INTRO = 2.2; const CIERRE = 2.8; // segundos de escena sin voz al empezar y al terminar

export function Experiencia({ id }) {
  const x = EXPERIENCIAS.find((e) => e.id === id);
  if (!x) return <div className="pag"><Cabecera titulo="Experiencia" atras="mentalidad" /><Vacio t="No encuentro esta experiencia" /></div>;
  return <Sala key={id} x={x} />;
}

// Una frase que aparece palabra a palabra.
const Frase = ({ t, quieta }) => <p className={cx('frase', quieta && 'quieta')} aria-live="polite">{t.split(' ').map((w, k) => <span key={k} style={{ animationDelay: `${k * 90}ms` }}>{w} </span>)}</p>;

function Sala({ x }) {
  const s = useDatos(); const marcas = VOZ[x.id]; const [fase, setFase] = useState('umbral'); const [i, setI] = useState(-1); const [pausa, setPausa] = useState(false); const [mandos, setMandos] = useState(false);
  const [son, setSon] = useState(s.ajustes.sonido !== false); const [voz, setVoz] = useState(Boolean(marcas) && s.ajustes.voz !== false); const [cargando, setCargando] = useState(false);
  const lienzo = useRef(null); const mus = useRef(null); const av = useRef(0); const est = useRef({}); const aud = useRef(null); const candado = useRef(null); const reloj = useRef({ t: 0, ult: 0 });
  est.current = { fase, pausa, i };
  const lineasT = x.lineas.reduce((a, l) => a + l[1], 0);
  // Inicio de cada línea en segundos: con voz, los del audio; sin voz, el tiempo de lectura.
  const inicios = voz && marcas ? marcas.map((m) => m + INTRO) : x.lineas.map((_, k) => INTRO + x.lineas.slice(0, k).reduce((a, l) => a + l[1], 0));
  const duracion = voz && marcas ? (aud.current?.duration || lineasT) + INTRO : INTRO + lineasT;

  // Escena: se dibuja siempre; el paisaje avanza con la experiencia y la cámara se acerca despacio.
  useEffect(() => {
    let raf; let t = 12; let ant = 0; const quieto = reducido(); const [p0, p1] = x.p || [0, 1];
    const pinta = (ms) => {
      const { fase: f, pausa: q } = est.current;
      if (ms - ant > 30) {
        const dt = Math.min(0.1, (ms - ant) / 1000); ant = ms; if (!q) t += quieto ? 0 : dt;
        const meta = p0 + (p1 - p0) * (f === 'umbral' ? 0.25 : f === 'fin' ? 1 : av.current);
        pinta.p = pinta.p === undefined ? meta : pinta.p + (meta - pinta.p) * (quieto ? 1 : Math.min(1, dt * 0.8));
        const [g, w, h] = encajar(lienzo.current, 1.75); ESCENAS[x.escena](g, w, h, t, pinta.p);
      }
      raf = requestAnimationFrame(pinta);
    };
    raf = requestAnimationFrame(pinta); return () => cancelAnimationFrame(raf);
  }, [x.escena, x.p]);

  const parar = useCallback(() => { aud.current?.pause(); mus.current?.cerrar(); mus.current = null; candado.current?.release?.().catch(() => {}); candado.current = null; }, []);
  useEffect(() => parar, [parar]);
  useEffect(() => { const f = () => { if (document.hidden && est.current.fase === 'viva') setPausa(true); }; document.addEventListener('visibilitychange', f); return () => document.removeEventListener('visibilitychange', f); }, []);

  // Reloj de la experiencia: lo marca el audio si hay voz; si no, el tiempo real.
  useEffect(() => {
    if (fase !== 'viva' || pausa) return undefined;
    let raf; let cerrando = false; reloj.current.ult = performance.now();
    const tic = (ms) => {
      const r = reloj.current; const a = aud.current;
      if (a && voz && r.t >= INTRO && !a.ended) { if (a.paused) a.play().catch(() => {}); r.t = INTRO + a.currentTime; } else r.t += (ms - r.ult) / 1000;
      r.ult = ms;
      if (a && voz && r.t < INTRO) a.currentTime = 0;
      const k = inicios.findLastIndex((m) => m <= r.t); if (k !== est.current.i) setI(k);
      av.current = Math.min(1, r.t / duracion); mus.current?.avance(av.current);
      const fin = voz && a ? a.ended : r.t >= duracion;
      if (fin && !cerrando) { cerrando = true; setTimeout(() => { if (est.current.fase !== 'viva') return; setFase('fin'); guardar('vista', { id: `v:${x.id}`, veces: (uno(s, 'vista', `v:${x.id}`)?.veces || 0) + 1 }); setTimeout(() => est.current.fase === 'fin' && mus.current?.cerrar(), 7000); }, CIERRE * 1000); }
      raf = requestAnimationFrame(tic);
    };
    raf = requestAnimationFrame(tic);
    return () => { cancelAnimationFrame(raf); aud.current?.pause(); };
  }, [fase, pausa, voz]); // eslint-disable-line
  useEffect(() => { if (pausa) mus.current?.pausa(); else mus.current?.sigue(); }, [pausa]);
  useEffect(() => { if (!mandos || pausa || fase !== 'viva') return undefined; const t = setTimeout(() => setMandos(false), 3500); return () => clearTimeout(t); }, [mandos, pausa, fase]);

  const empezar = async () => {
    parar(); av.current = 0; reloj.current.t = 0; setI(-1); setPausa(false); setMandos(false);
    if (voz && marcas) {
      // El audio se crea dentro del toque para que el iPhone deje reproducirlo.
      const a = new Audio(`./voz/${x.id}.mp3`); a.preload = 'auto'; a.playbackRate = 0.94; aud.current = a; setCargando(true);
      try { await a.play(); a.pause(); a.currentTime = 0; } catch { /* sin audio: seguirá con el texto */ }
      setCargando(false);
    }
    if (son) { mus.current = crearMusica(x.tono); mus.current?.iniciar(); if (voz) mus.current?.volumen(0.6); }
    navigator.wakeLock?.request('screen').then((l) => { candado.current = l; }).catch(() => {});
    setFase('viva');
  };
  const saltar = (k) => { const t = inicios[Math.max(0, Math.min(inicios.length - 1, k))]; reloj.current.t = t; if (aud.current && voz) aud.current.currentTime = Math.max(0, t - INTRO); setI(Math.max(0, k)); };
  const cambiaSon = () => { const n = !son; setSon(n); ajustar('sonido', n); if (n && fase === 'viva' && !mus.current) { mus.current = crearMusica(x.tono); mus.current?.avance(av.current); mus.current?.iniciar(); } mus.current?.volumen(n ? (voz ? 0.6 : 1) : 0); };
  const cambiaVoz = () => { ajustar('voz', !voz); setVoz(!voz); if (voz) aud.current?.pause(); };
  const salir = () => { parar(); volver('mentalidad'); };
  const opVoz = marcas && <button type="button" aria-pressed={voz} disabled={fase === 'viva'} onClick={cambiaVoz}><Icono n="voz" t={19} />Voz</button>;
  return (
    <div className={cx('sala', `f-${fase}`)} style={{ '--dur': `${duracion + CIERRE}s` }}>
      <canvas ref={lienzo} aria-hidden="true" /><div className="sala-v" /><i className="sala-cine" aria-hidden="true" />
      {fase === 'umbral' && <div className="sala-u"><BotonIcono n="atras" l="Volver" onClick={salir} /><div><small>{x.lema}</small><h1>{x.titulo}</h1><p>Medio minuto. Mejor con auriculares.</p><div className="sala-o"><button type="button" aria-pressed={son} onClick={cambiaSon}><Icono n={son ? 'audio' : 'mudo'} t={19} />Música</button>{opVoz}</div><Boton icono="seguir" ancho disabled={cargando} onClick={empezar}>{cargando ? 'Preparando…' : 'Empezar'}</Boton></div></div>}
      {fase === 'viva' && <>
        <button type="button" className="sala-t" aria-label={mandos ? 'Ocultar controles' : 'Mostrar controles'} onClick={() => setMandos(!mandos)}>{i < 0 ? <h2 key="t" className="sala-tit">{x.titulo}</h2> : <Frase key={i} t={x.lineas[i][0]} quieta={pausa} />}</button>
        <div className={cx('sala-c', (mandos || pausa) && 'on')}><div><BotonIcono n="cerrar" l="Salir" onClick={salir} /></div><div className="sala-o"><BotonIcono n="atras" l="Frase anterior" onClick={() => saltar(i - 1)} /><button type="button" className="sala-p" aria-label={pausa ? 'Seguir' : 'Pausa'} onClick={() => setPausa(!pausa)}><Icono n={pausa ? 'seguir' : 'pausa'} t={28} g={3} /></button><BotonIcono n="sig" l="Frase siguiente" onClick={() => saltar(i + 1)} /></div><div className="sala-o"><button type="button" aria-pressed={son} onClick={cambiaSon}><Icono n={son ? 'audio' : 'mudo'} t={19} />Música</button></div></div>
        <i className="sala-b"><s style={{ transform: `scaleX(${av.current})` }} /></i>
      </>}
      {fase === 'fin' && <div className="sala-u sala-f"><div><small>Antes de irte</small><h2>{x.pregunta}</h2><Boton ancho icono="pluma" onClick={() => { parar(); ir(`diario/${encodeURIComponent(x.pregunta)}`); }}>Responder en el diario</Boton><div className="sala-o"><button type="button" onClick={empezar}><Icono n="recuperar" t={18} />Repetir</button><button type="button" onClick={salir}><Icono n="cerrar" t={18} />Salir</button></div></div></div>}
    </div>
  );
}
