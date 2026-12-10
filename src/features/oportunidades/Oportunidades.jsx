import { useState } from 'react';
import { lista, useDatos } from '../../data/store.js';
import { PASOS_INVESTIGACION, SECTORES } from '../../data/catalogo.js';
import { cambiar, hace, ir } from '../../lib/util.js';
import { Anillo, Boton, BotonIcono, Cabecera, Segmentos, Tira, Vacio } from '../../ui/base.jsx';
import { Icono } from '../../ui/Icono.jsx';
import { Ficha } from '../comun/fichas.jsx';
import { DetalleIdea, Rapida, TarjetaIdea } from '../negocios/Ideas.jsx';
import { Explorar } from './Explorar.jsx';
import { Laboratorio } from './Simulador.jsx';

const TABS = [['explorar', 'Explorar'], ['investigar', 'Investigar'], ['laboratorio', 'Simular'], ['ideas', 'Ideas']];
export function Oportunidades({ sub }) {
  const tab = TABS.some(([k]) => k === sub) ? sub : 'explorar'; const V = { explorar: Explorar, investigar: Investigar, laboratorio: Laboratorio, ideas: Banco }[tab];
  return <><Cabecera titulo="Oportunidades" acciones={<BotonIcono n="buscar" l="Buscar" onClick={() => ir('buscar')} />} /><Segmentos ops={TABS} v={tab} on={(k) => cambiar(`oportunidades/${k}`)} /><div key={tab} className="vista"><V /></div></>;
}

export const avance = (i) => PASOS_INVESTIGACION.filter((p) => i[p.k]?.trim()).length / PASOS_INVESTIGACION.length;
function Investigar() {
  const s = useDatos(); const [form, setForm] = useState(false); const l = [...lista(s, 'investigacion')].sort((a, b) => b.editado - a.editado);
  return (
    <>
      <div className="pila">{l.map((i) => <button key={i.id} type="button" className="tar inv" onClick={() => ir(`investigacion/${i.id}`)}><Anillo v={avance(i)} t={50}>{Math.round(avance(i) * 10)}/10</Anillo><div><h3>{i.titulo}</h3><small>{[SECTORES[i.sector], i.negocioId ? 'Ya es un negocio' : null, hace(i.editado)].filter(Boolean).join(', ')}</small></div><Icono n="sig" t={16} /></button>)}
        {!l.length && <Vacio icono="lupa" t="Estudia antes de invertir">Cada investigación te guía por diez preguntas: problema, público, competencia, costes… Puedes guardar enlaces, fotos y documentos, y convertirla en negocio si convence.</Vacio>}
      </div>
      <Boton className="flota" icono="mas" onClick={() => setForm(true)}>Nueva oportunidad</Boton>
      <Ficha tipo="investigacion" abierto={form} cerrar={() => setForm(false)} luego={(x) => ir(`investigacion/${x.id}`)} />
    </>
  );
}

function Banco() {
  const s = useDatos(); const [f, setF] = useState('vivas'); const [ver, setVer] = useState(null); const [form, setForm] = useState(false);
  const todas = lista(s, 'idea').filter((i) => !i.negocioId).sort((a, b) => b.creado - a.creado);
  const G = { vivas: ['Todas', (i) => ['nueva', 'interesante'].includes(i.estado)], interesante: ['Interesantes', (i) => i.estado === 'interesante'], ...Object.fromEntries(Object.entries(SECTORES).filter(([k]) => todas.some((i) => i.sector === k && i.estado !== 'descartada')).map(([k, n]) => [k, [n, (i) => i.sector === k && i.estado !== 'descartada']])), usadas: ['En marcha', (i) => ['investigada', 'negocio'].includes(i.estado)], descartada: ['Descartadas', (i) => i.estado === 'descartada'] };
  const ops = Object.entries(G).map(([k, [n, fn]]) => [k, n, { n: todas.filter(fn).length }]).filter(([k, , x]) => k === 'vivas' || x.n); const act = G[f] && ops.some(([k]) => k === f) ? f : 'vivas'; const l = todas.filter(G[act][1]);
  return (
    <>
      <div className="fila-r"><Rapida ph="¿Qué se te ha ocurrido?" /><BotonIcono n="editar" l="Idea con detalles" onClick={() => setForm(true)} /></div>
      {todas.length > 0 && <Tira className="sep" ops={ops} v={act} on={setF} />}
      <div className="pila sep">{l.map((i) => <TarjetaIdea key={i.id} i={i} abrir={setVer} />)}{!l.length && <Vacio icono="bombilla" t={todas.length ? 'No queda ninguna idea aquí' : 'Tu banco de ideas'}>Escribe una línea y sigue con lo tuyo. Luego podrás investigarla, convertirla en negocio o descartarla sin perderla.</Vacio>}</div>
      <DetalleIdea id={ver} cerrar={() => setVer(null)} /><Ficha tipo="idea" abierto={form} cerrar={() => setForm(false)} />
    </>
  );
}
