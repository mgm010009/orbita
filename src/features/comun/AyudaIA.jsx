import { useEffect, useRef, useState } from 'react';
import { borrar, guardar, uno, useDatos } from '../../data/store.js';
import { fechaCorta, hoy, ir } from '../../lib/util.js';
import { MODELOS_IA, hayIA, pedir } from '../../ia/cliente.js';
import { TAREAS } from '../../ia/prompts.js';
import { Boton, Panel, Rico, useAvisos } from '../../ui/base.jsx';
import { Area } from '../../ui/formulario.jsx';
import { Icono } from '../../ui/Icono.jsx';
import { Refs } from '../oportunidades/Explorar.jsx';

export async function copiar(t, avisar) { try { await navigator.clipboard.writeText(t); avisar('Copiado. Pégalo en tu asistente de IA'); } catch { avisar('No se ha podido copiar', { mal: true }); } }
export const Texto = ({ t }) => <div className="ia-t">{t.split(/\n+/).filter((l) => l.trim()).map((l, i) => (/^#+\s/.test(l) ? <h3 key={i}><Rico t={l.replace(/^#+\s*/, '')} /></h3> : /^\s*[-•*]\s/.test(l) ? <p key={i} className="li"><Rico t={l.replace(/^\s*[-•*]\s*/, '')} /></p> : <p key={i}><Rico t={l} /></p>))}</div>;

// Una consulta concreta, bajo demanda. La respuesta se guarda y se reutiliza: no se vuelve a pagar por verla.
export function AyudaIA({ titulo, texto, tarea, refId, contexto }) {
  const s = useDatos(); const [ab, setAb] = useState(false); const [est, setEst] = useState({}); const [pega, setPega] = useState(null); const ctl = useRef(null); const { avisar } = useAvisos(); const T = TAREAS[tarea]; const id = `ia:${refId}`; const g = uno(s, 'ia', id); const con = hayIA();
  useEffect(() => () => ctl.current?.abort(), []);
  const lanzar = async () => {
    ctl.current = new AbortController(); setEst({ va: true, t: '' });
    try { const r = await pedir(id, { sistema: T.sistema, mensaje: T.pide(contexto()), buscar: T.buscar, senal: ctl.current.signal, alEscribir: (t) => setEst({ va: true, t }) }); guardar('ia', { id, tarea, texto: r.texto, refs: r.fuentes.slice(0, 10).map((f) => ({ ...f, fecha: hoy() })), coste: r.coste, modelo: r.modelo, dia: hoy() }); setEst({}); } catch (e) { setEst(e.cancelado ? {} : { mal: e.message }); }
  };
  return (
    <>
      <button type="button" className="ia sep" onClick={() => setAb(true)}><span><Icono n="chispa" t={20} /></span><div><b>{titulo}</b><small>{g ? `Guardado el ${fechaCorta(g.dia)}` : texto}</small></div><Icono n="sig" t={16} /></button>
      <Panel abierto={ab} cerrar={() => setAb(false)} titulo={titulo} alto={Boolean(g || est.va)} pie={est.va ? <Boton tono="sec" onClick={() => ctl.current?.abort()}>Cancelar</Boton> : pega !== null ? <><Boton tono="sec" onClick={() => setPega(null)}>Volver</Boton><Boton disabled={!pega.trim()} onClick={() => { guardar('ia', { id, tarea, texto: pega.trim().slice(0, 20000), refs: [], modelo: 'manual', dia: hoy() }); setPega(null); }}>Guardar respuesta</Boton></> : con ? <Boton icono="chispa" tono={g ? 'sec' : 'pri'} onClick={lanzar}>{g ? 'Generar de nuevo' : 'Generar'}</Boton> : <Boton icono="copiar" onClick={() => copiar(`${T.sistema}\n\n${T.pide(contexto())}`, avisar)}>Copiar la petición</Boton>}>
        {est.va ? <div aria-live="polite"><p className="piensa"><i /><i /><i />{est.t ? 'Escribiendo' : T.buscar ? 'Buscando y leyendo fuentes' : 'Pensando'}</p>{est.t && <Texto t={est.t} />}</div>
          : pega !== null ? <div className="campo"><label className="c-l" htmlFor="pega">Pega aquí la respuesta</label><Area id="pega" value={pega} on={setPega} min={8} /></div>
            : <>
              {est.mal && <p className="error" role="alert">{est.mal}</p>}
              {g ? <><Texto t={g.texto} /><Refs refs={g.refs} /><p className="flojo sep">{g.modelo === 'manual' ? 'Respuesta pegada a mano.' : `${MODELOS_IA[g.modelo]?.nombre || 'IA'}, ${g.coste ? `coste aproximado ${(g.coste * 100).toFixed(1).replace('.', ',')} céntimos de dólar. ` : ''}`}Puede equivocarse: contrasta antes de decidir.</p><button type="button" className="mas" onClick={() => borrar(g)}>Borrar respuesta</button></>
                : <div className="pila"><p className="texto">{texto}</p><p className="flojo">{con ? `Se enviarán a la IA solo los datos de esta ficha. La respuesta queda guardada y no se vuelve a pagar por leerla. ${T.buscar ? 'Incluye búsquedas en internet, así que cuesta algo más.' : ''}` : 'No tienes la IA conectada, y no hace falta: copia la petición con tus datos, pégala en el asistente que uses y trae aquí la respuesta.'}</p></div>}
              {!con && <div className="bts sep"><Boton tono="sec" peq onClick={() => setPega('')}>Pegar respuesta</Boton><Boton tono="ter" peq onClick={() => ir('ajustes')}>Conectar la IA</Boton></div>}
            </>}
      </Panel>
    </>
  );
}
