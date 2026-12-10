// Iconografía propia: trazo de 1,7 sobre rejilla de 24. Lo que va en «R» lleva un relleno tenue.
const T = {
  mas: 'M12 5v14M5 12h14', menos: 'M5 12h14', cerrar: 'M6.5 6.5l11 11M17.5 6.5l-11 11', atras: 'M14.5 5.5L8 12l6.5 6.5', sig: 'M9.5 5.5L16 12l-6.5 6.5', abajo: 'M5.5 9.5L12 16l6.5-6.5',
  ok: 'M5 12.5l4.5 4.5L19 7.5', buscar: 'M10.8 17.1a6.3 6.3 0 100-12.6 6.3 6.3 0 000 12.6zM15.4 15.4L20 20', puntos: 'M5.5 12h.01M12 12h.01M18.5 12h.01',
  ajustes: 'M4 7h9M17 7h3M4 12h3M11 12h9M4 17h7M15 17h5M15 5v4M9 10v4M13 15v4',
  editar: 'M4.5 19.5l.8-4L15.8 5a2 2 0 012.9 0l.3.3a2 2 0 010 2.9L8.5 18.7l-4 .8z', papelera: 'M5 7h14M10 4h4M7 7l.8 12.3h8.4L17 7M10.3 11v5M13.7 11v5',
  archivar: 'M4 5h16v4H4zM5.5 9v10h13V9M10 13h4', recuperar: 'M5 11a7 7 0 112 6M5 5.5V11h5.5', compartir: 'M12 15V4M8 7.5L12 3.5l4 4M6 12H5v8h14v-8h-1', copiar: 'M9 9h10.5v11H9zM5 15H4.5V4H15v1',
  enlace: 'M10 14l4-4M8.5 11L6 13.5a3.2 3.2 0 004.5 4.5L13 15.5M11 8.5L13.5 6a3.2 3.2 0 014.5 4.5L15.5 13',
  fuera: 'M9 5H5v14h14v-4M13 5h6v6M19 5l-8 8', foto: 'M4 6h16v13H4zM4 16l4.5-4.5 4 4 2.5-2.5 5 5M15 9.7h.01', clip: 'M18.5 11l-7 7a4 4 0 01-5.7-5.7l7.4-7.4a2.7 2.7 0 013.8 3.8l-7.3 7.3a1.3 1.3 0 01-1.9-1.9l6.3-6.3',
  estrella: 'M12 4l2.4 5.1 5.6.7-4.1 3.9 1 5.5L12 16.5l-4.9 2.7 1-5.5L4 9.8l5.6-.7z', marca: 'M6.5 4h11v16L12 15.8 6.5 20z', reloj: 'M12 20a8 8 0 100-16 8 8 0 000 16zM12 7.5V12l3 2', alerta: 'M12 4.5L21 19.5H3zM12 10v4.5M12 17h.01',
  bombilla: 'M9.5 17.5h5M10.5 20.5h3M9 15c-1.8-1.2-3-3-3-5.2a6 6 0 0112 0c0 2.2-1.2 4-3 5.2v2.5H9z', matraz: 'M9.5 4h5M10.5 4v6L5 19.5h14L13.5 10V4M8 15h8', lupa: 'M5 4h9l5 5v3M5 4v16h6M14 4v5h5M15.5 19a3 3 0 100-6 3 3 0 000 6zM17.7 18.2L20 20.5', libro: 'M12 7c-2-1.6-4.7-2-8-2v13c3.3 0 6 .4 8 2 2-1.6 4.7-2 8-2V5c-3.3 0-6 .4-8 2zM12 7v13', megafono: 'M4 10v4h3l8 4.5v-13L7 10zM18 9.5c1.3 1.2 1.3 3.8 0 5M8 14l1.5 5.5',
  grafico: 'M4 20h16M7 16.5v-4M12 16.5V6M17 16.5V9.5', linea: 'M4 17l5-6 4 3 7-8M15.5 6H20v4.5', euro: 'M17 7.2A6.3 6.3 0 007.2 12 6.3 6.3 0 0017 16.8M4.5 10.5h8M4.5 13.5h7', llave: 'M14.8 5.2a4.6 4.6 0 00-5.6 6L4 16.4 7.6 20l5.2-5.2a4.6 4.6 0 006-5.6L15.9 12l-3.2-.7-.7-3.2z', diana: 'M12 20a8 8 0 100-16 8 8 0 000 16zM12 15.5a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM12 12h.01', capas: 'M12 4l8.5 4.5L12 13 3.5 8.5zM4 12.5L12 17l8-4.5M4 16.5L12 21l8-4.5',
  movil: 'M8 3.5h8v17H8zM11 17.5h2', nube: 'M7.5 18a4 4 0 01-.5-8 5.5 5.5 0 0110.5 1.2A3.5 3.5 0 0117 18z', nodos: 'M6 8.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5zM18 14.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5zM6 20.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5zM8.3 7l7.4 4M8.3 17l7.4-4', chispa: 'M12 3.5c.8 5 3 7.5 8 8.5-5 1-7.2 3.5-8 8.5-.8-5-3-7.5-8-8.5 5-1 7.2-3.5 8-8.5z',
  bolsa: 'M5.5 8.5h13l1 11.5h-15zM9 11V7a3 3 0 016 0v4', camiseta: 'M9 4.5L4 7l1.5 4.5L8 10.5V20h8v-9.5l2.5 1L20 7l-5-2.5a3 3 0 01-6 0z', persona: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4.5 20.5c.7-4 3.7-6 7.5-6s6.8 2 7.5 6', play: 'M4 6h16v12.5H4zM10.5 9.5v5.5l4.5-2.8z', ondas: 'M12 13.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM8.5 8.5a5 5 0 000 7M15.5 8.5a5 5 0 010 7M5.7 5.7a9 9 0 000 12.6M18.3 5.7a9 9 0 010 12.6',
  equipo: 'M9 11.5a3.3 3.3 0 100-6.6 3.3 3.3 0 000 6.6zM3 19.5c.5-3.4 2.8-5.2 6-5.2s5.5 1.8 6 5.2M15.5 5.2a3.3 3.3 0 010 6M17 14.7c2.3.5 3.7 2.1 4 4.8', maletin: 'M4 8h16v11.5H4zM9 8V5h6v3M4 13h16M12 12v2', tienda: 'M5 10v10h14V10M3.5 9l2-5h13l2 5a2.8 2.8 0 01-5.6 0 2.9 2.9 0 01-5.8 0 2.8 2.8 0 01-5.6 0zM10 20v-5h4v5', archivo: 'M6 3.5h8l4.5 4.5v12.5H6zM14 3.5V8h4.5M9 13h6M9 16.5h4', orbita: 'M12 14a2 2 0 100-4 2 2 0 000 4zM4.2 16.5C2.5 13.5 5 8.7 9.8 6s10-2.4 10.8 1-2 7.7-6.7 10.4-8.5 2.5-9.7-.9z',
  audio: 'M4 10v4h3.5L12 18V6L7.5 10zM15.5 9a4 4 0 010 6M18 6.5a7.5 7.5 0 010 11', mudo: 'M4 10v4h3.5L12 18V6L7.5 10zM16 10l4 4M20 10l-4 4', voz: 'M12 14.5a3 3 0 003-3v-5a3 3 0 00-6 0v5a3 3 0 003 3zM6 11.5a6 6 0 0012 0M12 17.5v3', pausa: 'M8.5 5.5v13M15.5 5.5v13', seguir: 'M7.5 4.8v14.4L19 12z', pluma: 'M19.5 4.5C12 4.5 7.5 9 6.5 16l-2 3.5M6.5 16c6 .5 11-2 13-11.5M9 13h6', cuna: 'M4 12a8 8 0 018-8v8h8a8 8 0 11-16 0z', candado: 'M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 017 0v3', descarga: 'M12 4v11M8 11.5l4 4 4-4M5 20h14', historial: 'M4.5 12a7.5 7.5 0 102.5-5.5L4.5 8.7M4.5 4.5v4.2h4.2M12 8v4.3l3 1.7', relacion: 'M7 12a3 3 0 100-6 3 3 0 000 6zM17 18a3 3 0 100-6 3 3 0 000 6zM9.7 10.5l4.6 3', curso: 'M3.5 9L12 5l8.5 4L12 13zM7 11v5c2.5 2 7.5 2 10 0v-5M20.5 9v6', filtro: 'M4 7h16M7 12h10M10 17h4', comparar: 'M8 5v14M16 5v14M4.5 15.5L8 19l3.5-3.5M12.5 8.5L16 5l3.5 3.5',
};
const LLENO = new Set(['seguir']);
export function Icono({ n, t = 22, g = 1.7, lleno, ...r }) {
  return (
    <svg width={t} height={t} viewBox="0 0 24 24" fill={lleno || LLENO.has(n) ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={n === 'puntos' ? 2.8 : g} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...r}>
      <path d={T[n] || T.orbita} />
    </svg>
  );
}

// Iconos del menú: dos capas, la segunda se enciende cuando la pestaña está activa.
const NAV = {
  inicio: [<path key="a" d="M4.5 15.5c-2-3.5.6-8.3 5.3-11 4.6-2.6 9.6-2.3 10.7.8" />, <><circle cx="12" cy="12" r="3.6" /><path d="M19.5 8.5c2 3.5-.6 8.3-5.3 11-4.6 2.6-9.6 2.3-10.7-.8" fill="none" /></>],
  negocios: [<path key="a" d="M3.5 20.5h17M5 20.5V11l6-3v12.5" />, <path key="b" d="M11 20.5V5.5l8-2v17zM14 8.5h2M14 12h2M14 15.5h2" />],
  oportunidades: [<path key="a" d="M12 21a9 9 0 110-18 9 9 0 010 18z" />, <path key="b" d="M16 8l-2.3 5.7L8 16l2.3-5.7z" />],
  aprender: [<path key="a" d="M4 19.5V6c0-1.1.9-2 2-2h13.5v13H6.5A2.5 2.5 0 004 19.5zm0 0c0 .8.7 1.5 1.5 1.5h14" />, <path key="b" d="M9 8h6.5v4.5H9z" />],
  mentalidad: [<path key="a" d="M3 19.5h18" />, <path key="b" d="M4.5 19.5L11 7l3 5 1.7-2.5 4.8 10zM17.5 5.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />],
};
export const IconoNav = ({ n, on }) => (
  <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <g opacity={on ? 0.75 : 1}>{NAV[n][0]}</g>
    <g className="nav-luz" fill={on ? 'currentColor' : 'none'} fillOpacity=".28">{NAV[n][1]}</g>
  </svg>
);

export const Logo = ({ t = 28 }) => (
  <svg width={t} height={t} viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <defs><linearGradient id="lg" x1="6" y1="6" x2="42" y2="42"><stop stopColor="#8fd4ff" /><stop offset=".55" stopColor="#3d7bff" /><stop offset="1" stopColor="#1b3fd0" /></linearGradient></defs>
    <path d="M39.6 15.2A18 18 0 1124 6" stroke="url(#lg)" strokeWidth="5" strokeLinecap="round" />
    <circle cx="24" cy="24" r="6.5" fill="url(#lg)" /><circle cx="33.5" cy="8.5" r="3.6" fill="#d9efff" />
  </svg>
);
