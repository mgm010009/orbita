import { lista, uno, useDatos } from '../../data/store.js';
import { PREGUNTAS_DIARIO } from '../../data/catalogo.js';
import { hace, ir } from '../../lib/util.js';
import { lectura, revisados } from '../../content/index.js';
import { MATERIAS } from '../../content/formato.js';
import { BotonIcono, Cabecera, Mas, Seccion } from '../../ui/base.jsx';
import { Icono } from '../../ui/Icono.jsx';
import { EXPERIENCIAS } from './experiencias.js';
import { Horizonte } from './Horizonte.jsx';

const LEMA = { mentalidad: 'Ambición, disciplina y carácter', productividad: 'Por qué aplazas y cómo empezar', filosofia: 'Para pensar despacio', historias: 'Empresas reales, con sus errores' };
export function Mentalidad() {
  const s = useDatos(); const dia = Math.floor(Date.now() / 864e5); const arts = revisados(s).filter((a) => MATERIAS[a.materia].espacio === 'mentalidad'); const leido = (a) => ['leido', 'aprendido', 'aplicado'].includes(lectura(s, a.id)?.estado);
  const por = (m) => arts.filter((a) => a.materia === m); const lib = por('filosofia').concat(por('mentalidad')).filter((a) => !leido(a)); const hoy = lib[(dia * 5) % Math.max(1, lib.length)]; const preg = PREGUNTAS_DIARIO[dia % PREGUNTAS_DIARIO.length]; const d = lista(s, 'diario').length; const ult = [...lista(s, 'diario')].sort((a, b) => b.creado - a.creado)[0];
  return (
    <>
      <Cabecera titulo="Mentalidad" sub="Para pensar, empezar y no rendirse" acciones={<BotonIcono n="pluma" l="Diario" onClick={() => ir('diario')} />} />
      <h2 className="ment-t">Experiencias<small>{EXPERIENCIAS.length} de medio minuto, con voz</small></h2>
      <div className="carril cine">{[...EXPERIENCIAS.slice(dia % EXPERIENCIAS.length), ...EXPERIENCIAS.slice(0, dia % EXPERIENCIAS.length)].map((x) => <button key={x.id} type="button" onClick={() => ir(`experiencia/${x.id}`)}><Horizonte escena={x.escena} /><span><b>{x.titulo}</b><small>{x.lema}</small></span><i>{uno(s, 'vista', `v:${x.id}`) ? <Icono n="ok" t={16} g={2.4} /> : <Icono n="seguir" t={16} />}</i></button>)}</div>
      {hoy && <button type="button" className="reflex" onClick={() => ir(`articulo/${hoy.id}`)}><small>Para hoy, {hoy.min} min</small><h2>{hoy.titulo}</h2><p>{hoy.entrada}</p></button>}
      <div className="salas">{['mentalidad', 'productividad', 'filosofia'].map((m) => { const l = por(m); return <button key={m} type="button" style={{ '--c': MATERIAS[m].color }} onClick={() => ir(`materia/${m}`)}><span><b>{MATERIAS[m].nombre}</b><small>{LEMA[m]}</small></span><em>{l.filter(leido).length}/{l.length}</em><Icono n="sig" t={17} /></button>; })}</div>
      <button type="button" className="preg-dia" onClick={() => ir(`diario/${encodeURIComponent(preg)}`)}><small>Tu diario, solo para ti</small><p>{preg}</p><span><Icono n="pluma" t={17} />Responder</span></button>
      {d > 0 && <p className="flojo cen">{d === 1 ? '1 reflexión guardada' : `${d} reflexiones guardadas`}, la última {hace(ult.creado)}. <button type="button" className="mas" onClick={() => ir('diario')}>Ver diario</button></p>}
      <Seccion t="Historias de emprendedores" accion={<Mas onClick={() => ir('materia/historias')} />}><p className="flojo">De marcas de ropa que empezaron con 18 años a gigantes que casi quiebran. Ninguna es una receta.</p><div className="cronicas">{por('historias').slice(-10).reverse().map((a, i) => <button key={a.id} type="button" onClick={() => ir(`articulo/${a.id}`)}><em>{i + 1}</em><span><b>{a.titulo}</b><small>{a.min} min{leido(a) && ', leída'}</small></span></button>)}</div></Seccion>
    </>
  );
}
