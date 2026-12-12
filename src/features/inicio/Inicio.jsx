import { useEffect, useMemo, useRef, useState } from 'react';
import { lista, useDatos } from '../../data/store.js';
import { cuentas, derivadas, porMes, totalesPub } from '../../data/calculos.js';
import { ESTADOS } from '../../data/catalogo.js';
import { cx, fmt, hash, hoy, ir, masDias, mesCorto, mesDe, mesLargo, reducido, ultimosMeses, useAnimado } from '../../lib/util.js';
import { Chispa } from '../../ui/graficos.jsx';
import { cursos, lectura, revisados } from '../../content/index.js';
import { MATERIAS } from '../../content/formato.js';
import { BotonIcono, Cifra, Mas, Progreso, Seccion } from '../../ui/base.jsx';
import { Icono, Logo } from '../../ui/Icono.jsx';
import { Ficha, Insignia, colorDe, useApuntes } from '../comun/fichas.jsx';
import { FilasActividad } from '../comun/Actividad.jsx';
import { Portada } from '../aprender/Portada.jsx';
import { progresoCurso } from '../aprender/Cursos.jsx';
import { EXPERIENCIAS } from '../mentalidad/experiencias.js';
import { Horizonte } from '../mentalidad/Horizonte.jsx';

const RX = [0, 80, 120, 152]; const RY = [0, 50, 86, 122]; const MAX = 9;

function Mapa({ negocios }) {
  const [on, setOn] = useState(0); const k = useAnimado(on, 1600); const [giroT, setGiroT] = useState(0); const caja = useRef(null);
  useEffect(() => { setOn(1); }, []);
  // Giro continuo y lento: una vuelta cada 3 minutos. Se para fuera de pantalla y con movimiento reducido.
  useEffect(() => {
    if (reducido()) return undefined; let raf; let ant = 0; let ver = true;
    const o = new IntersectionObserver(([e]) => { ver = e.isIntersecting; }); o.observe(caja.current);
    const f = (t) => { if (ver && !document.hidden && t - ant > 50) { ant = t; setGiroT(t / 1000); } raf = requestAnimationFrame(f); };
    raf = requestAnimationFrame(f); return () => { cancelAnimationFrame(raf); o.disconnect(); };
  }, []);
  const l = useMemo(() => {
    const por = [1, 2, 3].map((o) => negocios.filter((n) => ESTADOS[n.estado].orbita === o));
    const mix = []; for (let i = 0; por.some((p) => p[i]); i++) por.forEach((p) => p[i] && mix.push(p[i]));
    return mix.slice(0, MAX);
  }, [negocios]);
  const activos = negocios.filter((n) => n.estado === 'activo').length; const giro = l.length ? (hash(l[0].id) % 40) + 200 : 0;
  const pos = (i, o, extra = 0) => { const a = ((giro + (i * 360) / Math.max(l.length, 1) - (1 - k) * (110 + o * 25) + giroT * 2 + extra) * Math.PI) / 180; return [180 + Math.cos(a) * RX[o], 142 + Math.sin(a) * RY[o]]; };
  return (
    <div className="mapa" ref={caja}>
      <svg viewBox="0 0 360 290" aria-hidden="true">
        <defs><radialGradient id="nuc"><stop stopColor="#2f66f5" /><stop offset=".72" stopColor="#1c48d8" /><stop offset="1" stopColor="#6ea4ff" /></radialGradient><radialGradient id="aura"><stop stopColor="#3d7bff" stopOpacity=".5" /><stop offset=".6" stopColor="#2a4fd6" stopOpacity=".14" /><stop offset="1" stopColor="#3d7bff" stopOpacity="0" /></radialGradient><linearGradient id="orbg" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#9fd0ff" stopOpacity=".55" /><stop offset=".5" stopColor="#6d9bff" stopOpacity=".12" /><stop offset="1" stopColor="#9fd0ff" stopOpacity=".4" /></linearGradient></defs>
        <ellipse cx="180" cy="142" rx="150" ry="112" fill="url(#aura)" className="mapa-aura" />
        {[3, 2, 1].map((o) => <g key={o}><ellipse cx="180" cy="142" rx={RX[o]} ry={RY[o]} className="mapa-o" stroke="url(#orbg)" /><ellipse cx="180" cy="142" rx={RX[o]} ry={RY[o]} pathLength="100" className="mapa-luz" style={{ '--d': `${o * 7 + 9}s` }} /></g>)}
        <circle cx="180" cy="142" r="38" className="mapa-pulso" /><circle cx="180" cy="142" r="30" fill="url(#nuc)" /><circle cx="171" cy="133" r="9" fill="#fff" opacity=".18" />
      </svg>
      <div className="mapa-n"><b>{activos}</b><span>{activos === 1 ? 'activo' : 'activos'}</span></div>
      {l.map((n, i) => { const o = ESTADOS[n.estado].orbita; const [x, y] = pos(i, o); return <button key={n.id} type="button" className={cx('astro', `o${o}`, n.estado === 'pausado' && 'quieto')} style={{ left: `${x / 3.6}%`, top: `${y / 2.9}%`, '--c': colorDe(n) }} onClick={() => ir(`negocio/${n.id}`)} aria-label={`${n.nombre}, ${ESTADOS[n.estado].nombre}`}><Insignia n={n} t={o === 1 ? 46 : o === 2 ? 40 : 34} /><span>{n.nombre}</span></button>; })}
      {negocios.length > MAX && <button type="button" className="mapa-mas" onClick={() => ir('negocios')}>y {negocios.length - MAX} más</button>}
    </div>
  );
}

// Señales que merecen atención, sacadas solo de datos anotados.
function senales(s, negocios, hoyS) {
  const out = []; const vivos = new Set(negocios.map((n) => n.id)); const nom = Object.fromEntries(negocios.map((n) => [n.id, n.nombre]));
  const altos = lista(s, 'mejora').filter((m) => vivos.has(m.negocioId) && m.prioridad === 'alta' && ['problema', 'debilidad', 'error'].includes(m.clase) && ['pendiente', 'investigando'].includes(m.estado));
  altos.slice(0, 2).forEach((m) => out.push({ k: m.id, i: 'alerta', c: 'var(--mal)', t: m.titulo, d: `Prioridad alta en ${nom[m.negocioId]}`, r: `negocio/${m.negocioId}/mejoras` }));
  const r30 = { desde: masDias(hoyS, -30) };
  for (const c of lista(s, 'canal').filter((x) => vivos.has(x.negocioId))) {
    const d = derivadas(totalesPub(lista(s, 'registro').filter((r) => r.canalId === c.id && r.fecha >= r30.desde)));
    if (d.roas && d.roas.v < 1) out.push({ k: c.id, i: 'megafono', c: 'var(--ojo)', t: `${c.nombre} gasta más de lo que vende`, d: `${fmt(d.roas.v, '€')} por cada euro, últimos 30 días`, r: `canal/${c.id}` });
  }
  for (const n of negocios.filter((x) => x.estado === 'activo')) {
    const ult = ['dato', 'registro', 'mov', 'sesion'].flatMap((t) => lista(s, t)).filter((x) => x.negocioId === n.id).reduce((m, x) => Math.max(m, x.creado), n.creado);
    const dias = Math.floor((Date.now() - ult) / 864e5);
    if (dias >= 21) out.push({ k: n.id, i: 'reloj', c: 'var(--t2)', t: `${n.nombre}: ${dias} días sin datos nuevos`, d: 'Anota cómo va para no decidir a ciegas', r: `negocio/${n.id}/cifras` });
  }
  return out.slice(0, 3);
}

export function Inicio() {
  const s = useDatos(); const [form, setForm] = useState(null); const h = hoy(); const mes = mesDe(h);
  const negocios = lista(s, 'negocio').filter((n) => !n.archivado && n.estado !== 'finalizado').sort((a, b) => b.editado - a.editado);
  const ap = useApuntes(); const c = cuentas(ap, { desde: `${mes}-01`, hasta: `${mes}-31` });
  const dev = negocios.filter((n) => ['desarrollo', 'lanzamiento'].includes(n.estado)).length;
  const ideas = lista(s, 'idea').filter((i) => ['nueva', 'interesante'].includes(i.estado) && !i.negocioId).length + negocios.filter((n) => ['idea', 'investigacion'].includes(n.estado)).length;
  const avisos = senales(s, negocios, h); const nuevo = !lista(s, 'negocio').length;
  const hora = new Date().getHours(); const saludo = hora < 6 ? 'Buenas noches' : hora < 14 ? 'Buenos días' : hora < 21 ? 'Buenas tardes' : 'Buenas noches';
  const fecha = new Date().toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' }); const seis = ultimosMeses(6); const serie = useMemo(() => porMes(ap, seis).map((m) => m.beneficio), [ap]); // eslint-disable-line

  // Sigue por lo empezado; si no hay nada, una propuesta distinta cada día.
  const arts = revisados(s).filter((a) => MATERIAS[a.materia].espacio === 'aprender'); const dia = Math.floor(Date.now() / 864e5);
  const pend = arts.filter((a) => lectura(s, a.id)?.estado === 'pendiente').slice(0, 2);
  const libres = arts.filter((a) => !lectura(s, a.id)?.estado); const sug = [...pend]; for (let i = 0; sug.length < 3 && i < libres.length; i++) { const a = libres[(dia * 7 + i * 31) % libres.length]; if (!sug.includes(a)) sug.push(a); }
  // Lo último que dejaste a medias: una lección o un curso, con su porcentaje exacto.
  const empezadas = revisados(s).map((a) => ({ a, l: lectura(s, a.id) })).filter(({ l }) => l?.pantalla > 0 && l.total && !['leido', 'aprendido', 'aplicado'].includes(l.estado)).sort((x, y) => (y.l.visto || 0) - (x.l.visto || 0));
  const medias = empezadas[0]; const cur = cursos(s).map((x) => ({ x, p: progresoCurso(s, x), pos: lista(s, 'cursoPos').find((c) => c.id === `cp:${x.id}`) })).filter((x) => x.p > 0 && x.p < 1).sort((a, b) => (b.pos?.editado || 0) - (a.pos?.editado || 0))[0];
  const ex = EXPERIENCIAS[dia % EXPERIENCIAS.length];

  return (
    <div className="inicio">
      <header className="cab marca-cab"><Logo t={30} /><div className="cab-t"><small className="fecha">{fecha}</small><h1>{saludo}</h1></div><div className="cab-a"><BotonIcono n="buscar" l="Buscar" onClick={() => ir('buscar')} /><BotonIcono n="ajustes" l="Ajustes" onClick={() => ir('ajustes')} /></div></header>
      <div className="hero"><Mapa negocios={negocios} />
      {nuevo ? <div className="estreno"><h2>Pon en órbita tu primer negocio</h2><p>Cuanto más avanzado esté, más cerca del centro girará.</p><button type="button" className="bt bt-pri" onClick={() => setForm('negocio')}><Icono n="mas" t={20} />Añadir negocio</button></div>
        : <div className="tres"><button type="button" onClick={() => ir('negocios/activo')}><i className="o1" /><b>{negocios.filter((n) => n.estado === 'activo').length}</b>Activos</button><button type="button" onClick={() => ir('negocios/camino')}><i className="o2" /><b>{dev}</b>En desarrollo</button><button type="button" onClick={() => ir('oportunidades/ideas')}><i className="o3" /><b>{ideas}</b>Por investigar</button></div>}</div>

      {avisos.length > 0 && <Seccion t="Merece tu atención"><div className="lista">{avisos.map((a) => <button key={a.k} type="button" className="fila" onClick={() => ir(a.r)}><span className="ic" style={{ '--c': a.c }}><Icono n={a.i} t={19} /></span><div><b>{a.t}</b><small>{a.d}</small></div><Icono n="sig" t={16} /></button>)}</div></Seccion>}

      <Seccion t="Añadir"><div className="rapidos">{[['negocio', 'orbita', 'Negocio', '#6d9bff'], ['investigacion', 'lupa', 'Oportunidad', '#33c9de'], ['idea', 'bombilla', 'Idea', '#f4c15d'], ['sim', 'matraz', 'Simulación', '#45d6ad'], ['recurso', 'marca', 'Recurso', '#a5a9ff']].map(([k, i, l, col]) => <button key={k} type="button" style={{ '--c': col }} onClick={() => (k === 'sim' ? ir('oportunidades/laboratorio') : setForm(k))}><span><Icono n={i} t={22} /></span>{l}</button>)}</div></Seccion>

      {(ap.length > 0 || !nuevo) && <button type="button" className="dinero" onClick={() => ir('panorama')}><span className="dinero-t"><span className="mayus">{mesLargo(mes)}</span><Icono n="sig" t={15} /></span><span><small>Ingresos</small><b><Cifra v={c.ingresos} u="€" corto /></b></span><span><small>Costes</small><b><Cifra v={c.costes} u="€" corto /></b></span><span><small>Resultado</small><b className={c.beneficio < 0 ? 'mal' : c.beneficio > 0 ? 'bien' : ''}><Cifra v={c.beneficio} u="€" corto /></b></span>{serie.some((v) => v) && <span className="dinero-g"><Chispa puntos={serie} w={300} h={38} color="#45d6ad" /><small>Resultado de {mesCorto(seis[0])} a {mesCorto(seis[5])}</small></span>}</button>}

      <Seccion t={pend.length || cur || medias ? 'Sigue aprendiendo' : 'Para aprender hoy'} accion={<Mas onClick={() => ir('aprender')}>Biblioteca</Mas>}>
        {medias && <button type="button" className="tar cur-mini" style={{ '--c': MATERIAS[medias.a.materia].color }} onClick={() => ir(`articulo/${medias.a.id}`)}><span className="ic"><Icono n="seguir" t={20} /></span><div><small className="flojo">Continúa la lección</small><h3>{medias.a.titulo}</h3><Progreso v={medias.l.pantalla / (medias.l.total - 1)} /></div><em>{Math.round((medias.l.pantalla / (medias.l.total - 1)) * 100)} %</em></button>}
        {cur && <button type="button" className="tar cur-mini" onClick={() => ir(`curso/${cur.x.id}`)}><span className="ic"><Icono n="curso" t={20} /></span><div><small className="flojo">Tu curso</small><h3>{cur.x.titulo}</h3><Progreso v={cur.p} /></div><em>{Math.round(cur.p * 100)} %</em></button>}
        <div className="carril">{sug.map((a) => <button key={a.id} type="button" className="pieza" style={{ '--c': MATERIAS[a.materia].color }} onClick={() => ir(`articulo/${a.id}`)}><Portada a={a} /><b>{a.titulo}</b><small>{MATERIAS[a.materia].nombre}, {a.min} min</small></button>)}</div>
      </Seccion>

      {ex && <button type="button" className="umbral" data-zona="mentalidad" onClick={() => ir(`experiencia/${ex.id}`)}><Horizonte escena={ex.escena} /><span><small>Mentalidad, medio minuto</small><b>{ex.titulo}</b><em>{ex.lema}</em></span><i><Icono n="seguir" t={20} /></i></button>}

      {lista(s, 'evento').length > 0 && <Seccion t="Actividad reciente" accion={<Mas onClick={() => ir('actividad')} />}><FilasActividad max={4} /></Seccion>}

      {['negocio', 'investigacion', 'idea', 'recurso'].map((t) => <Ficha key={t} tipo={t} abierto={form === t} cerrar={() => setForm(null)} luego={(x) => { if (t === 'negocio') ir(`negocio/${x.id}`); if (t === 'investigacion') ir(`investigacion/${x.id}`); }} />)}
    </div>
  );
}
