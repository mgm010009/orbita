import { lista, uno, useDatos } from '../../data/store.js';
import { PREGUNTAS_DIARIO } from '../../data/catalogo.js';
import { hace, ir } from '../../lib/util.js';
import { lectura, revisados } from '../../content/index.js';
import { MATERIAS } from '../../content/formato.js';
import { BotonIcono, Cabecera, Progreso } from '../../ui/base.jsx';
import { Icono } from '../../ui/Icono.jsx';
import { EXPERIENCIAS } from './experiencias.js';
import { Horizonte } from './Horizonte.jsx';

export const TEMAS = ['ambicion', 'autodisciplina', 'constancia', 'emprendedora', 'decisiones'];
const LEMA = { ambicion: 'Apuntar alto sin perderte', autodisciplina: 'Hacer lo que toca aunque no apetezca', constancia: 'Seguir cuando baja la motivación', emprendedora: 'Pensar como quien construye', decisiones: 'Frenar el impulso y elegir mejor' };

// Mentalidad en pequeño: experiencias de medio minuto, cápsulas de 2 minutos con ejercicio y el diario.
export function Mentalidad() {
  const s = useDatos(); const dia = Math.floor(Date.now() / 864e5); const caps = revisados(s).filter((a) => TEMAS.includes(a.materia)); const hecho = (a) => ['leido', 'aprendido', 'aplicado'].includes(lectura(s, a.id)?.estado);
  const pendientes = caps.filter((a) => !hecho(a)); const hoy = pendientes.find((a) => lectura(s, a.id)?.pantalla > 0) || pendientes[(dia * 7) % Math.max(1, pendientes.length)];
  const preg = PREGUNTAS_DIARIO[dia % PREGUNTAS_DIARIO.length]; const d = lista(s, 'diario').length; const ult = [...lista(s, 'diario')].sort((a, b) => b.creado - a.creado)[0];
  return (
    <>
      <Cabecera titulo="Mentalidad" sub="Poco, práctico y para hoy" acciones={<BotonIcono n="pluma" l="Diario" onClick={() => ir('diario')} />} />
      {hoy && <button type="button" className="hoy-cap" style={{ '--c': MATERIAS[hoy.materia].color }} onClick={() => ir(`articulo/${hoy.id}`)}><small>{lectura(s, hoy.id)?.pantalla > 0 ? 'Continúa' : 'Para hoy'}, {hoy.min} min</small><h2>{hoy.titulo}</h2><p>{hoy.entrada}</p><span><Icono n="seguir" t={16} />{lectura(s, hoy.id)?.pantalla > 0 ? 'Seguir' : 'Empezar'}</span></button>}
      <h2 className="ment-t">Cinco claves<small>{caps.filter(hecho).length} de {caps.length} cápsulas hechas</small></h2>
      <div className="temas">{TEMAS.map((t) => { const l = caps.filter((a) => a.materia === t); const h = l.filter(hecho).length; const M = MATERIAS[t]; return <button key={t} type="button" style={{ '--c': M.color }} onClick={() => ir(`materia/${t}`)}><span className="tema-i"><Icono n={M.icono} t={22} /></span><div><b>{M.nombre}</b><small>{LEMA[t]}</small><span className="tema-p"><Progreso v={l.length ? h / l.length : 0} color={M.color} /><em>{h}/{l.length}</em></span></div></button>; })}</div>
      <h2 className="ment-t">Experiencias<small>Medio minuto, con voz</small></h2>
      <div className="carril cine">{[...EXPERIENCIAS.slice(dia % EXPERIENCIAS.length), ...EXPERIENCIAS.slice(0, dia % EXPERIENCIAS.length)].map((x) => <button key={x.id} type="button" onClick={() => ir(`experiencia/${x.id}`)}><Horizonte escena={x.escena} /><span><b>{x.titulo}</b><small>{x.lema}</small></span><i>{uno(s, 'vista', `v:${x.id}`) ? <Icono n="ok" t={16} g={2.4} /> : <Icono n="seguir" t={16} />}</i></button>)}</div>
      <button type="button" className="preg-dia" onClick={() => ir(`diario/${encodeURIComponent(preg)}`)}><small>Tu diario, solo para ti</small><p>{preg}</p><span><Icono n="pluma" t={17} />Responder</span></button>
      {d > 0 && <p className="flojo cen">{d === 1 ? '1 reflexión guardada' : `${d} reflexiones guardadas`}, la última {hace(ult.creado)}. <button type="button" className="mas" onClick={() => ir('diario')}>Ver diario</button></p>}
      <div className="lect"><span>Lecturas largas</span>{['mentalidad', 'productividad', 'filosofia'].map((m) => <button key={m} type="button" onClick={() => ir(`materia/${m}`)}>{MATERIAS[m].nombre}<Icono n="sig" t={14} /></button>)}</div>
    </>
  );
}
