import { useEffect, useLayoutEffect, useRef } from 'react';
import { useDatos } from './data/store.js';
import { cx, useRuta } from './lib/util.js';
import { Boton, Red, Vacio } from './ui/base.jsx';
import { IconoNav, Logo } from './ui/Icono.jsx';
import { Inicio } from './features/inicio/Inicio.jsx';
import { Negocios, Panorama } from './features/negocios/Negocios.jsx';
import { Negocio } from './features/negocios/Negocio.jsx';
import { Canal } from './features/negocios/Marketing.jsx';
import { Oportunidades } from './features/oportunidades/Oportunidades.jsx';
import { Modelo } from './features/oportunidades/Explorar.jsx';
import { Investigacion } from './features/oportunidades/Investigar.jsx';
import { Simulador } from './features/oportunidades/Simulador.jsx';
import { Aprender, Materia } from './features/aprender/Aprender.jsx';
import { Articulo } from './features/aprender/Articulo.jsx';
import { Curso } from './features/aprender/Cursos.jsx';
import { Redaccion } from './features/aprender/Redaccion.jsx';
import { Caso, Test } from './features/aprender/Practica.jsx';
import { Mentalidad } from './features/mentalidad/Mentalidad.jsx';
import { Diario } from './features/mentalidad/Diario.jsx';
import { Experiencia } from './features/mentalidad/Experiencia.jsx';
import { Buscar } from './features/comun/Buscar.jsx';
import { Ajustes } from './features/comun/Ajustes.jsx';
import { Actividad } from './features/comun/Actividad.jsx';
import { articulo } from './content/index.js';
import { MATERIAS } from './content/formato.js';

const NAV = [['inicio', 'Inicio'], ['negocios', 'Negocios'], ['oportunidades', 'Oportunidades'], ['aprender', 'Aprendizaje'], ['mentalidad', 'Mentalidad']];
const zonaDe = (e) => (e === 'lecturas' ? 'mentalidad' : e || 'aprender');
const zonaArticulo = (id, s) => zonaDe(MATERIAS[articulo(id, s)?.materia]?.espacio);

// ruta → [componente, zona, ¿es pantalla principal?]
const PANTALLAS = {
  inicio: [Inicio, 'inicio', true], negocios: [Negocios, 'negocios', true], panorama: [Panorama, 'negocios'], negocio: [Negocio, 'negocios'], canal: [Canal, 'negocios'],
  oportunidades: [Oportunidades, 'oportunidades', true], modelo: [Modelo, 'oportunidades'], investigacion: [Investigacion, 'oportunidades'], simulador: [Simulador, 'oportunidades'],
  aprender: [Aprender, 'aprender', true], materia: [Materia, (id) => zonaDe(MATERIAS[id]?.espacio)], articulo: [Articulo, zonaArticulo], curso: [Curso, 'aprender'], test: [Test, 'aprender'], caso: [Caso, 'aprender'], redaccion: [Redaccion, 'aprender'],
  mentalidad: [Mentalidad, 'mentalidad', true], diario: [Diario, 'mentalidad'], experiencia: [Experiencia, 'mentalidad'],
  buscar: [Buscar, 'inicio'], ajustes: [Ajustes, 'inicio'], actividad: [Actividad, 'inicio'],
};
// Las subpestañas no son otra pantalla: no repiten la animación ni mueven el desplazamiento.
const CON_ID = new Set(['negocio', 'canal', 'modelo', 'investigacion', 'simulador', 'materia', 'articulo', 'curso', 'experiencia', 'test', 'caso']);
const posiciones = new Map();
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

export function App() {
  const s = useDatos(); const ruta = useRuta();
  const partes = ruta.split('/').map(decodeURIComponent);
  const nombre = PANTALLAS[partes[0]] ? partes[0] : 'inicio';
  const [Pantalla, z, raiz] = PANTALLAS[nombre];
  const id = CON_ID.has(nombre) ? partes[1] : undefined; const sub = CON_ID.has(nombre) ? partes[2] : partes[1];
  const zona = typeof z === 'function' ? z(id, s) : z;
  const clave = id ? `${nombre}/${id}` : nombre;
  const previa = useRef([]); const dir = useRef('');
  if (previa.current.at(-1) !== clave) {
    const p = previa.current; const vuelve = p.at(-2) === clave;
    dir.current = raiz ? (vuelve && !PANTALLAS[p.at(-1)?.split('/')[0]]?.[2] ? 'vuelve' : '') : vuelve ? 'vuelve' : 'det';
    if (p.length) posiciones.set(p.at(-1), scrollY);
    if (vuelve) p.pop(); else p.push(clave);
    if (p.length > 60) p.shift();
  }
  useLayoutEffect(() => { document.documentElement.dataset.zona = zona; document.querySelector('meta[name=theme-color]')?.setAttribute('content', zona === 'mentalidad' ? '#0a0807' : '#060912'); }, [zona]);
  useLayoutEffect(() => { if (s.listo) window.scrollTo(0, dir.current === 'vuelve' ? posiciones.get(clave) || 0 : 0); }, [clave, s.listo]);
  useEffect(() => { const b = (e) => { if (e.target.closest?.('button,a')) navigator.userActivation?.hasBeenActive && navigator.vibrate?.(4); }; addEventListener('click', b); return () => removeEventListener('click', b); }, []);

  if (!s.listo) return <div className="arranque"><Logo t={64} /></div>;
  if (s.error) return <div className="app"><div className="pag"><Vacio icono="alerta" t="No se pueden abrir tus datos" accion={<Boton onClick={() => location.reload()}>Volver a intentarlo</Boton>}>El navegador no deja guardar información. Suele pasar en navegación privada o sin espacio libre.</Vacio></div></div>;
  const inmersiva = nombre === 'experiencia'; const sinMenu = inmersiva || ['articulo', 'test', 'caso'].includes(nombre);
  return (
    <>
      <div className="luz"><i className="luz-o" /><i className="luz-r" /></div>
      <div className="app">
        <Red clave={clave}><main key={clave} className={cx(!inmersiva && 'pag', dir.current, `p-${nombre}`)}><Pantalla id={id} sub={sub} /></main></Red>
      </div>
      {!sinMenu && (
        <nav className="nav" aria-label="Principal" style={{ '--i': Math.max(0, NAV.findIndex(([k]) => k === zona)) }}>
          <div><span className="nav-arco" />{NAV.map(([k, l]) => <a key={k} href={`#/${k}`} aria-current={k === zona ? 'page' : undefined} onClick={() => nombre === k && window.scrollTo({ top: 0, behavior: 'smooth' })}><IconoNav n={k} on={k === zona} />{l}</a>)}</div>
        </nav>
      )}
    </>
  );
}
