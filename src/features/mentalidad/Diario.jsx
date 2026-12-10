import { useEffect, useState } from 'react';
import { ajustar, guardar, lista, useDatos } from '../../data/store.js';
import { PREGUNTAS_DIARIO } from '../../data/catalogo.js';
import { cambiar, iso, mesLargo } from '../../lib/util.js';
import { Boton, Cabecera, Panel, Seccion, Tira, Vacio, useAvisos } from '../../ui/base.jsx';
import { Area } from '../../ui/formulario.jsx';
import { Icono } from '../../ui/Icono.jsx';
import { useBorrado } from '../comun/fichas.jsx';

// El diario queda fuera del buscador, de la actividad y de la IA.
export function Diario({ sub }) {
  const s = useDatos(); const [ed, setEd] = useState(null); const [f, setF] = useState('todas'); const { avisar } = useAvisos(); const quitar = useBorrado();
  const nueva = (pregunta) => { const b = s.ajustes.borrador; setEd({ pregunta, texto: b?.pregunta === pregunta ? b.texto : '' }); };
  useEffect(() => { if (sub) nueva(sub); }, [sub]); // eslint-disable-line
  // Borrador: si sales a medias, la respuesta te espera.
  useEffect(() => { if (!ed || ed.id) return undefined; const t = setTimeout(() => ed.texto.trim() && ajustar('borrador', { pregunta: ed.pregunta, texto: ed.texto }), 600); return () => clearTimeout(t); }, [ed]);
  const cerrar = () => { if (ed && !ed.id && ed.texto.trim()) { ajustar('borrador', { pregunta: ed.pregunta, texto: ed.texto }); avisar('Borrador guardado'); } setEd(null); if (sub) cambiar('diario'); };
  const ok = () => { if (!ed.texto.trim()) return; guardar('diario', { ...(ed.id && { id: ed.id }), pregunta: ed.pregunta, texto: ed.texto.trim() }); if (!ed.id) ajustar('borrador', undefined); setEd(null); if (sub) cambiar('diario'); avisar('Guardado en tu diario'); };
  const todas = [...lista(s, 'diario')].sort((a, b) => b.creado - a.creado); const cuenta = {}; todas.forEach((d) => { if (d.pregunta) cuenta[d.pregunta] = (cuenta[d.pregunta] || 0) + 1; }); const rep = Object.entries(cuenta).sort((a, b) => b[1] - a[1]).slice(0, 8); const l = f === 'todas' ? todas : todas.filter((d) => d.pregunta === f); const meses = [...new Set(l.map((d) => iso(new Date(d.creado)).slice(0, 7)))];
  return (
    <>
      <Cabecera titulo="Diario" sub={<span className="priv"><Icono n="candado" t={14} />Se guarda solo en este dispositivo</span>} atras="mentalidad" />
      <div className="preguntas">{PREGUNTAS_DIARIO.map((p) => <button key={p} type="button" onClick={() => nueva(p)}>{p}</button>)}</div>
      {todas.length > 0 && rep.length > 1 && <Tira className="sep" ops={[['todas', 'Todas'], ...rep.map(([p, n]) => [p, p, { n }])]} v={f} on={setF} />}
      {meses.map((m) => <Seccion key={m} t={<span className="mayus">{mesLargo(m)}</span>}><div className="diario">{l.filter((d) => iso(new Date(d.creado)).startsWith(m)).map((d) => <button key={d.id} type="button" onClick={() => setEd(d)}><time>{new Date(d.creado).getDate()}</time><span>{d.pregunta && <b>{d.pregunta}</b>}<p>{d.texto}</p></span></button>)}</div></Seccion>)}
      {!todas.length && <div className="sec"><Vacio icono="pluma" t="Escribe sin público">Elige una pregunta o empieza en blanco. Responder a la misma cada cierto tiempo enseña más que cualquier consejo.</Vacio></div>}
      <Boton className="flota" icono="pluma" onClick={() => nueva('')}>Escribir</Boton>
      <Panel abierto={Boolean(ed)} cerrar={cerrar} titulo={ed?.id ? 'Reflexión' : 'Nueva reflexión'} alto pie={<>{ed?.id && <Boton tono="pel" onClick={() => { const d = todas.find((x) => x.id === ed.id); setEd(null); quitar(d, { texto: 'Reflexión eliminada' }); }}>Eliminar</Boton>}<Boton disabled={!ed?.texto.trim()} onClick={ok}>Guardar</Boton></>}>
        {ed && <div className="escribe">{ed.pregunta && <h3>{ed.pregunta}</h3>}<Area aria-label={ed.pregunta || 'Tu reflexión'} value={ed.texto} on={(t) => setEd({ ...ed, texto: t })} ph="Con sinceridad, que no lo lee nadie más…" min={8} /></div>}
      </Panel>
    </>
  );
}
