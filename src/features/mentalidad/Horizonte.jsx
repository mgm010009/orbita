import { useEffect, useRef } from 'react';
import { ESCENAS, encajar } from './escenas.js';

// Un fotograma fijo de la escena: portada de las experiencias.
export function Horizonte({ escena, p = 0.72 }) {
  const ref = useRef(null);
  useEffect(() => {
    const pinta = () => { const [g, w, h] = encajar(ref.current); ESCENAS[escena](g, w, h, 12.4, p); };
    const ro = new ResizeObserver(pinta); ro.observe(ref.current); return () => ro.disconnect();
  }, [escena, p]);
  return <canvas ref={ref} className="horizonte" aria-hidden="true" />;
}
