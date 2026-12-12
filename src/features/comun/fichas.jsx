// Formularios y piezas que comparten varias pantallas.
import { useMemo, useState } from 'react';
import { borrar, guardar, lista, uno, useDatos } from '../../data/store.js';
import { apuntes } from '../../data/calculos.js';
import { CANALES, CATEGORIAS, CLASES_IDEA, ESTADOS, ESTADOS_MEJORA, ORDEN_ESTADOS, PRIORIDADES, SECTORES, TINTES, TIPOS_MEJORA, TIPOS_RECURSO } from '../../data/catalogo.js';
import { cx, dominio, enlace, hash, hoy, ir, norm } from '../../lib/util.js';
import { articulos, cursos, modelo, MODELOS } from '../../content/index.js';
import { BotonIcono, Panel, Seccion, useAvisos } from '../../ui/base.jsx';
import { Formulario } from '../../ui/formulario.jsx';
import { Icono } from '../../ui/Icono.jsx';

// Canales con los que suele empezar cada tipo de negocio. Se pueden borrar o añadir después.
const CANALES_TIPO = { app: ['tiktok', 'instagram', 'seo'], saas: ['seo', 'googleAds', 'email'], ecommerce: ['instagramAds', 'tiktok', 'email'], ropa: ['instagram', 'tiktok', 'influencers'], marca: ['instagram', 'tiktok', 'email'], youtube: ['youtube', 'colaboraciones'], redes: ['tiktok', 'instagram'], agencia: ['directa', 'seo', 'colaboraciones'], servicios: ['directa', 'seo'], automatizacion: ['directa', 'seo'], ia: ['directa', 'seo'], fisico: ['instagram', 'directa'], digital: ['instagram', 'email', 'afiliacion'] };
export const colorDe = (n) => n?.color || TINTES[hash(n?.id || '') % 8];
export const Insignia = ({ n, t = 44 }) => <span className="insig" style={{ '--c': colorDe(n), width: t, height: t, borderRadius: t * 0.31 }}>{n.imagen ? <img src={n.imagen} alt="" /> : <Icono n={CATEGORIAS[n.categoria]?.icono} t={t * 0.5} />}</span>;

const ops = (o) => Object.entries(o).map(([k, v]) => [k, v.nombre || v, v.color]);
const titulo = (l = 'Título', ph) => ({ k: 'titulo', l, t: 'texto', req: true, ph, largo: 120 });

export const FORMS = {
  negocio: [
    { k: 'nombre', l: 'Nombre', t: 'texto', req: true, largo: 60 },
    { k: 'categoria', l: 'Qué tipo de negocio es', t: 'lista', req: true, def: 'app', ops: ops(CATEGORIAS) },
    { k: 'estado', l: 'En qué punto está', t: 'opciones', req: true, def: 'idea', ops: ORDEN_ESTADOS.map((k) => [k, ESTADOS[k].nombre, ESTADOS[k].color]) },
    { k: 'descripcion', l: 'De qué va', t: 'area', ph: 'En una o dos frases' },
    { k: 'imagen', l: 'Imagen', t: 'imagen', mas: true }, { k: 'color', l: 'Color', t: 'color', mas: true },
    { k: 'inicio', l: 'Fecha de inicio', t: 'fecha', mas: true },
    { k: 'objetivos', l: 'Objetivos', t: 'area', mas: true, ph: 'Uno por línea' },
    { k: 'modelo', l: 'Modelo de negocio', t: 'area', mas: true, ph: '¿Cómo gana dinero?' },
    { k: 'publico', l: 'Público objetivo', t: 'area', mas: true, ph: '¿Para quién es?' },
    { k: 'propuesta', l: 'Propuesta de valor', t: 'area', mas: true, ph: '¿Por qué te elegirían a ti?' },
    { k: 'notas', l: 'Notas', t: 'area', mas: true },
  ],
  idea: [
    titulo('Tu idea'), { k: 'descripcion', l: 'Explícala un poco', t: 'area' },
    { k: 'sector', l: 'Sector', t: 'opciones', ops: ops(SECTORES), si: (v) => !v.negocioId },
    { k: 'negocioId', l: '¿Es para un negocio que ya tienes?', t: 'negocio', mas: true },
    { k: 'clase', l: 'Tipo de idea', t: 'opciones', ops: ops(CLASES_IDEA), si: (v) => Boolean(v.negocioId) },
    { k: 'enlaces', l: 'Enlaces', t: 'enlaces', mas: true },
  ],
  investigacion: [titulo('Qué oportunidad quieres estudiar'), { k: 'sector', l: 'Sector', t: 'opciones', ops: ops(SECTORES) }, { k: 'idea', l: 'La idea', t: 'area', ph: '¿Qué has visto y por qué te ha llamado la atención?' }, { k: 'enlaces', l: 'Enlaces', t: 'enlaces', mas: true }],
  recurso: [
    { k: 'clase', l: 'Qué es', t: 'opciones', req: true, def: 'enlace', ops: ops(TIPOS_RECURSO) },
    { k: 'url', l: 'Enlace', t: 'url', ph: 'https://', si: (v) => !['nota', 'documento'].includes(v.clase), valida: (x) => (x && !enlace(x) ? 'Ese enlace no parece correcto' : null) },
    titulo('Título'), { k: 'autor', l: 'Autor', t: 'texto', si: (v) => ['libro', 'curso', 'video'].includes(v.clase) },
    { k: 'nota', l: 'Notas', t: 'area', ph: '¿Por qué lo guardas? ¿Qué has sacado de aquí?' },
    { k: 'adjuntos', l: 'Archivos', t: 'adjuntos', si: (v) => ['documento', 'nota', 'libro'].includes(v.clase) },
    { k: 'negocioId', l: 'Negocio relacionado', t: 'negocio', mas: true },
  ],
  mejora: [
    { k: 'clase', l: 'Qué quieres apuntar', t: 'opciones', req: true, def: 'problema', ops: ops(TIPOS_MEJORA) }, titulo(),
    { k: 'descripcion', l: 'Qué pasa', t: 'area' },
    { k: 'prioridad', l: 'Prioridad', t: 'opciones', req: true, def: 'media', ops: ops(PRIORIDADES) },
    { k: 'estado', l: 'Estado', t: 'opciones', req: true, def: 'pendiente', ops: ops(ESTADOS_MEJORA) },
    { k: 'solucion', l: 'Solución o prueba propuesta', t: 'area', mas: true }, { k: 'resultado', l: 'Resultado', t: 'area', mas: true, ph: '¿Qué cambió?' },
    { k: 'fecha', l: 'Fecha', t: 'fecha', req: true, mas: true }, { k: 'notas', l: 'Notas', t: 'area', mas: true },
  ],
};
const NOMBRE = { negocio: ['Nuevo negocio', 'Editar negocio', 'Negocio guardado'], idea: ['Nueva idea', 'Editar idea', 'Idea guardada'], investigacion: ['Nueva oportunidad', 'Editar oportunidad', 'Oportunidad guardada'], recurso: ['Guardar un recurso', 'Editar recurso', 'Recurso guardado'], mejora: ['Nuevo apunte', 'Editar apunte', 'Apunte guardado'] };

// Crea o edita cualquiera de las fichas anteriores.
export function Ficha({ tipo, abierto, cerrar, item, base, luego, extra }) {
  const { avisar } = useAvisos(); const [nuevo, editar, hecho] = NOMBRE[tipo];
  return <Formulario abierto={abierto} cerrar={cerrar} titulo={item?.id ? editar : nuevo} campos={FORMS[tipo]} inicial={item || base} extra={extra} guardar={(v) => {
    const d = { ...base, ...item, ...v };
    if (tipo === 'negocio' && !d.metricas) d.metricas = CATEGORIAS[d.categoria].metricas;
    // Al cambiar de categoría se añaden sus indicadores sin quitar los que ya usabas.
    if (tipo === 'negocio' && item?.id && item.categoria !== d.categoria) d.metricas = [...new Set([...item.metricas, ...CATEGORIAS[d.categoria].metricas])];
    if (tipo === 'idea') d.estado ||= 'nueva';
    if (tipo === 'recurso' && d.url) d.url = enlace(d.url);
    const x = guardar(tipo, d);
    if (tipo === 'negocio' && !item?.id) { const cs = CANALES_TIPO[d.categoria] || []; cs.forEach((c) => guardar('canal', { negocioId: x.id, clase: c, nombre: CANALES[c].nombre })); avisar(cs.length ? `Negocio creado con ${cs.length} canales habituales` : hecho); } else avisar(hecho);
    luego?.(x);
  }} />;
}

export function useBorrado() {
  const { avisar, confirmar } = useAvisos();
  return async (x, { texto, pregunta, luego } = {}) => {
    if (pregunta && !await confirmar({ titulo: '¿Eliminar?', texto: pregunta, si: 'Eliminar', peligro: true })) return;
    luego?.(); avisar(texto || 'Eliminado', { deshacer: borrar(x) });
  };
}

// Cuentas de uno o de todos los negocios.
export function useApuntes(negocioId) {
  const s = useDatos(); const movs = lista(s, 'mov'); const regs = lista(s, 'registro');
  return useMemo(() => { const f = (x) => !negocioId || x.negocioId === negocioId; return apuntes(movs.filter(f), regs.filter(f), hoy()); }, [movs, regs, negocioId]);
}

// ---------- Relaciones entre elementos ----------
const TIPOS_REL = {
  negocio: { l: 'Negocio', i: 'orbita', ruta: 'negocio/' }, articulo: { l: 'Artículo', i: 'libro', ruta: 'articulo/' }, curso: { l: 'Minicurso', i: 'curso', ruta: 'curso/' }, modelo: { l: 'Modelo', i: 'capas', ruta: 'modelo/' },
  investigacion: { l: 'Investigación', i: 'lupa', ruta: 'investigacion/' }, idea: { l: 'Idea', i: 'bombilla', ruta: 'oportunidades/ideas' }, simulacion: { l: 'Simulación', i: 'matraz', ruta: 'simulador/' }, recurso: { l: 'Recurso', i: 'marca', ruta: 'aprender/biblioteca' }, campana: { l: 'Campaña', i: 'megafono', ruta: 'canal/' },
};
export function resolver(s, ref) {
  const [tipo, ...r] = ref.split(':'); const id = r.join(':'); const T = TIPOS_REL[tipo]; if (!T) return null;
  const x = tipo === 'articulo' ? articulos(s).find((a) => a.id === id) : tipo === 'curso' ? cursos(s).find((c) => c.id === id) : tipo === 'modelo' ? modelo(id) : uno(s, tipo, id);
  if (!x) return null;
  return { ref, tipo, i: T.i, l: T.l, t: x.nombre || x.titulo, ruta: T.ruta.endsWith('/') ? T.ruta + (tipo === 'campana' ? x.canalId : id) : T.ruta };
}
export function Relaciones({ de, tipos = ['negocio', 'articulo', 'investigacion', 'idea'] }) {
  const s = useDatos(); const [ab, setAb] = useState(false); const [q, setQ] = useState('');
  const ya = lista(s, 'vinculo').filter((v) => v.a === de || v.b === de).map((v) => ({ v, x: resolver(s, v.a === de ? v.b : v.a) })).filter((r) => r.x);
  const todos = useMemo(() => {
    if (!ab) return [];
    const p = (tipo, l) => (tipos.includes(tipo) ? l.map((x) => resolver(s, `${tipo}:${x.id}`)) : []);
    return [...p('negocio', lista(s, 'negocio')), ...p('campana', lista(s, 'campana')), ...p('investigacion', lista(s, 'investigacion')), ...p('idea', lista(s, 'idea')), ...p('simulacion', lista(s, 'simulacion')), ...p('recurso', lista(s, 'recurso')), ...p('modelo', MODELOS), ...p('articulo', articulos(s))].filter((x) => x && x.ref !== de);
  }, [s, ab, de]); // eslint-disable-line
  const hechos = new Set(ya.map((r) => r.x.ref)); const ver = todos.filter((x) => !hechos.has(x.ref) && norm(x.t).includes(norm(q))).slice(0, 40);
  return (
    <Seccion t="Relacionado" accion={<BotonIcono n="mas" l="Relacionar con algo" t={18} className="bi-peq" onClick={() => setAb(true)} />}>
      {ya.length ? <div className="rels">{ya.map(({ v, x }) => <span key={v.id}><button type="button" onClick={() => ir(x.ruta)}><Icono n={x.i} t={16} /><span>{x.t}</span></button><button type="button" aria-label={`Quitar relación con ${x.t}`} onClick={() => borrar(v)}><Icono n="cerrar" t={13} /></button></span>)}</div>
        : <p className="flojo">Conecta esto con un negocio, un artículo o una idea para encontrarlo desde los dos sitios.</p>}
      <Panel abierto={ab} cerrar={() => setAb(false)} titulo="Relacionar con…" alto>
        <input className="entrada" type="search" placeholder="Buscar" value={q} onChange={(e) => setQ(e.target.value)} />
        <div className="pila rels-l">{ver.map((x) => <button key={x.ref} type="button" className="fila" onClick={() => { guardar('vinculo', { a: de, b: x.ref }); setAb(false); setQ(''); }}><span className="ic"><Icono n={x.i} t={18} /></span><div><b>{x.t}</b><small>{x.l}</small></div></button>)}{!ver.length && <p className="flojo">Nada coincide con la búsqueda.</p>}</div>
      </Panel>
    </Seccion>
  );
}

// Favoritos de cualquier cosa, también de artículos y modelos incluidos.
export const esFavorito = (s, ref) => lista(s, 'favorito').some((f) => f.ref === ref);
export function Favorito({ de }) {
  const s = useDatos(); const f = lista(s, 'favorito').find((x) => x.ref === de);
  return <button type="button" className="bi fav" aria-label="Favorito" aria-pressed={Boolean(f)} onClick={() => (f ? borrar(f) : guardar('favorito', { ref: de }))}><Icono n="estrella" t={21} lleno={Boolean(f)} /></button>;
}
export const Enlaces = ({ l }) => (l?.length ? <div className="rels">{l.map((u) => <span key={u}><a href={enlace(u)} target="_blank" rel="noopener noreferrer"><Icono n="fuera" t={15} /><span>{dominio(u)}</span></a></span>)}</div> : null);
export const Punto = ({ c, children }) => <span className={cx('etq')} style={{ '--c': c }}><i />{children}</span>;
