import { useEffect, useMemo, useRef, useState } from 'react';
import { lista, useDatos } from '../../data/store.js';
import { CATEGORIAS, ESTADOS } from '../../data/catalogo.js';
import { ir, norm } from '../../lib/util.js';
import { MODELOS, articulos, cursos, lectura } from '../../content/index.js';
import { CATEGORIAS_MODELO, MATERIAS } from '../../content/formato.js';
import { Cabecera, Seccion, Vacio } from '../../ui/base.jsx';
import { Icono } from '../../ui/Icono.jsx';

let ultima = '';
export function Buscar() {
  const s = useDatos(); const [q, setQ] = useState(ultima); const ref = useRef(null); const [mas, setMas] = useState(null); ultima = q;
  useEffect(() => { ref.current?.focus(); }, []);
  const indice = useMemo(() => {
    const nom = Object.fromEntries(lista(s, 'negocio').map((n) => [n.id, n.nombre])); const f = (g, i, l) => ({ g, i, l: l.map((x) => ({ ...x, n: norm(`${x.t} ${x.x || ''}`), nt: norm(x.t) })) });
    return [
      f('Negocios', 'orbita', lista(s, 'negocio').map((n) => ({ t: n.nombre, d: `${CATEGORIAS[n.categoria].nombre}, ${ESTADOS[n.estado].nombre.toLowerCase()}`, x: [n.descripcion, n.objetivos, n.publico, n.propuesta, n.notas].join(' '), r: `negocio/${n.id}` }))),
      f('Canales y campañas', 'megafono', [...lista(s, 'canal').map((c) => ({ t: c.nombre, d: nom[c.negocioId], x: `${c.estrategia} ${c.observaciones}`, r: `canal/${c.id}` })), ...lista(s, 'campana').map((c) => ({ t: c.nombre, d: nom[c.negocioId], x: `${c.estrategia} ${c.observaciones} ${c.resultados}`, r: `canal/${c.canalId}` }))]),
      f('Problemas y mejoras', 'llave', lista(s, 'mejora').map((m) => ({ t: m.titulo, d: nom[m.negocioId], x: `${m.descripcion} ${m.solucion} ${m.resultado}`, r: `negocio/${m.negocioId}/mejoras` }))),
      f('Ideas', 'bombilla', lista(s, 'idea').map((i) => ({ t: i.titulo, d: nom[i.negocioId] || 'Banco de ideas', x: i.descripcion, r: i.negocioId ? `negocio/${i.negocioId}/ideas` : 'oportunidades/ideas' }))),
      f('Investigaciones', 'lupa', lista(s, 'investigacion').map((i) => ({ t: i.titulo, d: 'Investigación', x: Object.values(i).filter((v) => typeof v === 'string').join(' '), r: `investigacion/${i.id}` }))),
      f('Simulaciones', 'matraz', lista(s, 'simulacion').map((i) => ({ t: i.nombre, d: 'Simulación', x: i.notas, r: `simulador/${i.id}` }))),
      f('Artículos', 'libro', articulos(s).map((a) => ({ t: a.titulo, d: `${MATERIAS[a.materia].nombre}, ${a.min} min`, x: `${a.entrada} ${MATERIAS[a.materia].largo} ${lectura(s, a.id)?.nota || ''} ${a.id.replace(/-/g, ' ')}`, r: `articulo/${a.id}` }))),
      f('Minicursos', 'curso', cursos(s).map((c) => ({ t: c.titulo, d: 'Minicurso', x: c.resumen, r: `curso/${c.id}` }))),
      f('Modelos de negocio', 'capas', MODELOS.map((m) => ({ t: m.nombre, d: CATEGORIAS_MODELO[m.categoria].nombre, x: `${m.resumen} ${m.que}`, r: `modelo/${m.id}` }))),
      f('Recursos', 'marca', lista(s, 'recurso').map((r) => ({ t: r.titulo, d: r.autor || 'Mi biblioteca', x: `${r.nota} ${r.url}`, r: 'aprender/biblioteca' }))),
    ];
  }, [s]);
  const ps = norm(q.trim()).split(/\s+/).filter(Boolean); const res = ps.length ? indice.map((g) => ({ ...g, l: g.l.filter((x) => ps.every((p) => x.n.includes(p))).sort((a, b) => Number(ps.every((p) => b.nt.includes(p))) - Number(ps.every((p) => a.nt.includes(p)))) })).filter((g) => g.l.length) : [];
  return (
    <>
      <Cabecera titulo="Buscar" atras="inicio" />
      <label className="busca grande"><Icono n="buscar" t={20} /><input ref={ref} type="search" aria-label="Buscar en toda la app" placeholder="Negocios, ideas, artículos…" value={q} onChange={(e) => { setQ(e.target.value); setMas(null); }} enterKeyHint="search" /></label>
      {res.map((g) => <Seccion key={g.g} t={g.g} accion={g.l.length > 4 && mas !== g.g && <button type="button" className="mas" onClick={() => setMas(g.g)}>Ver los {g.l.length}</button>}><div className="lista">{g.l.slice(0, mas === g.g ? 60 : 4).map((x, i) => <button key={x.r + x.t + i} type="button" className="fila" onClick={() => ir(x.r)}><span className="ic"><Icono n={g.i} t={18} /></span><div><b>{x.t}</b><small>{x.d}</small></div><Icono n="sig" t={16} /></button>)}</div></Seccion>)}
      {ps.length > 0 && !res.length && <div className="sec"><Vacio icono="buscar" t="Sin resultados">Nada contiene «{q}». El diario no aparece aquí: es privado.</Vacio></div>}
      {!ps.length && <div className="sug sep">{['embudo', 'precio', 'primeros clientes', 'n8n', 'suscripción', 'margen', 'procrastinar'].map((t) => <button key={t} type="button" onClick={() => setQ(t)}>{t}</button>)}</div>}
    </>
  );
}
