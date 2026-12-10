// Piezas comunes: botones, paneles, avisos, cabeceras, estados vacíos.
import { Component, createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { cx, fmt, reducido, useAnimado, volver } from '../lib/util.js';
import { Icono } from './Icono.jsx';

export function Boton({ tono = 'pri', icono, children, className, peq, ancho, ...r }) {
  // El botón flotante sale del contenido para quedar fijo aunque la pantalla esté animándose.
  const b = <button type="button" className={cx('bt', `bt-${tono}`, peq && 'bt-peq', ancho && 'bt-ancho', className)} {...r}>{icono && <Icono n={icono} t={peq ? 17 : 20} />}{children && <span>{children}</span>}</button>;
  return className?.includes('flota') ? createPortal(b, document.body) : b;
}
export const BotonIcono = ({ n, l, className, t = 21, ...r }) => <button type="button" className={cx('bi', className)} aria-label={l} {...r}><Icono n={n} t={t} /></button>;

export const Cabecera = ({ titulo, sub, atras, acciones, children }) => (
  <header className={cx('cab', atras !== undefined && 'cab-det')}>
    {atras !== undefined && <BotonIcono n="atras" l="Volver" onClick={() => volver(atras)} />}
    <div className="cab-t"><h1>{titulo}</h1>{sub && <p>{sub}</p>}{children}</div>
    {acciones && <div className="cab-a">{acciones}</div>}
  </header>
);
export const Seccion = ({ t, accion, children, className }) => (
  <section className={cx('sec', className)}>{t && <div className="sec-t"><h2>{t}</h2>{accion}</div>}{children}</section>
);
export const Mas = ({ children = 'Ver todo', ...r }) => <button type="button" className="mas" {...r}>{children}<Icono n="sig" t={14} g={2.2} /></button>;

export const Vacio = ({ icono = 'orbita', t, children, accion }) => (
  <div className="vacio"><span className="vacio-i"><Icono n={icono} t={26} /></span><h3>{t}</h3>{children && <p>{children}</p>}{accion}</div>
);
export const Etiqueta = ({ color, children, className }) => <span className={cx('etq', className)} style={color && { '--c': color }}>{color && <i />}{children}</span>;
export const Dato = ({ l, v, u, sub, tono, corto = true }) => { const x = useAnimado(v ?? NaN); return <div className="dato"><span>{l}</span><b className={tono}>{fmt(v === null || v === undefined ? null : redondo(x, v), u, corto)}</b>{sub && <small>{sub}</small>}</div>; };
const redondo = (x, meta) => (Number.isInteger(meta) ? Math.round(x) : x);
export const Cifra = ({ v, u, corto }) => { const x = useAnimado(v); return fmt(redondo(x, v), u, corto); };

export const Segmentos = ({ ops, v, on, className }) => {
  const i = Math.max(0, ops.findIndex(([k]) => k === v));
  return (
    <div className={cx('seg', className)} role="tablist" style={{ '--n': ops.length, '--i': i }}>
      <span className="seg-m" aria-hidden="true" />
      {ops.map(([k, l]) => <button key={k} type="button" role="tab" aria-selected={k === v} onClick={() => on(k)}>{l}</button>)}
    </div>
  );
};
// Tira deslizable de opciones; mantiene a la vista la elegida.
export function Tira({ ops, v, on, className, tipo = 'fichas' }) {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current; const el = c?.querySelector('[aria-selected=true]');
    if (el) c.scrollTo({ left: el.offsetLeft - (c.clientWidth - el.offsetWidth) / 2, behavior: reducido() ? 'auto' : 'smooth' });
  }, [v]);
  return <div ref={ref} className={cx('tira', tipo, className)} role="tablist">{ops.map(([k, l, extra]) => <button key={k} type="button" role="tab" aria-selected={k === v} onClick={() => on(k)} style={extra?.color && { '--c': extra.color }}>{extra?.color && <i />}{l}{extra?.n !== undefined && <em>{extra.n}</em>}</button>)}</div>;
}

// ---------- Panel inferior ----------
const pila = [];
export function Panel({ abierto, cerrar, titulo, children, pie, alto }) {
  const [vivo, setVivo] = useState(abierto);
  const caja = useRef(null); const arr = useRef(null);
  const cerrarRef = useRef(cerrar); cerrarRef.current = cerrar;
  if (abierto && !vivo) setVivo(true);
  useEffect(() => {
    if (!abierto) { if (!vivo) return undefined; const t = setTimeout(() => setVivo(false), reducido() ? 0 : 260); return () => clearTimeout(t); }
    const foco = document.activeElement; const yo = {};
    pila.push(yo); document.documentElement.classList.add('con-panel');
    const tecla = (e) => {
      if (pila.at(-1) !== yo) return;
      if (e.key === 'Escape') cerrarRef.current();
      if (e.key === 'Tab') {
        const l = [...caja.current.querySelectorAll('button:not(:disabled),input,textarea,select,a[href]')].filter((x) => x.offsetParent);
        if (!l.length) return;
        if (e.shiftKey ? document.activeElement === l[0] : document.activeElement === l.at(-1)) { e.preventDefault(); (e.shiftKey ? l.at(-1) : l[0]).focus(); }
      }
    };
    document.addEventListener('keydown', tecla);
    caja.current?.focus({ preventScroll: true });
    return () => { document.removeEventListener('keydown', tecla); pila.splice(pila.indexOf(yo), 1); if (!pila.length) document.documentElement.classList.remove('con-panel'); foco?.focus?.({ preventScroll: true }); };
  }, [abierto]); // eslint-disable-line
  // Arrastrar hacia abajo desde la cabecera para cerrar.
  const tirar = {
    onPointerDown: (e) => { if (e.target.closest('button')) return; arr.current = { y: e.clientY, d: 0 }; e.currentTarget.setPointerCapture(e.pointerId); },
    onPointerMove: (e) => { if (!arr.current) return; arr.current.d = Math.max(0, e.clientY - arr.current.y); caja.current.style.transform = `translateY(${arr.current.d}px)`; caja.current.style.transition = 'none'; },
    onPointerUp: () => { if (!arr.current) return; const { d } = arr.current; arr.current = null; caja.current.style.transition = ''; caja.current.style.transform = ''; if (d > 110) cerrar(); },
    onPointerCancel: () => { arr.current = null; caja.current.style.transform = ''; caja.current.style.transition = ''; },
  };
  if (!vivo) return null;
  return createPortal(
    <div className={cx('panel', !abierto && 'sale')} role="presentation">
      <div className="panel-f" onClick={cerrar} />
      <div ref={caja} className={cx('panel-c', alto && 'alto')} role="dialog" aria-modal="true" aria-label={titulo} tabIndex={-1}>
        <div className="panel-h" {...tirar}><i /><h2>{titulo}</h2><BotonIcono n="cerrar" l="Cerrar" t={19} onClick={cerrar} /></div>
        <div className="panel-b">{children}</div>
        {pie && <div className="panel-p">{pie}</div>}
      </div>
    </div>, document.body);
}

// ---------- Avisos y confirmaciones ----------
const Ctx = createContext(null);
export const useAvisos = () => useContext(Ctx);
export function Avisos({ children }) {
  const [a, setA] = useState(null); const [c, setC] = useState(null); const t = useRef();
  const avisar = useCallback((texto, op = {}) => { clearTimeout(t.current); setA({ texto, k: Date.now(), ...op }); t.current = setTimeout(() => setA(null), op.deshacer ? 6000 : 2800); }, []);
  const confirmar = useCallback((op) => new Promise((ok) => setC({ ...op, ok, abierto: true })), []);
  const fin = (v) => { c.ok(v); setC({ ...c, abierto: false }); };
  const api = useMemo(() => ({ avisar, confirmar }), [avisar, confirmar]);
  return (
    <Ctx.Provider value={api}>
      {children}
      <div className="avisos" role="status" aria-live="polite">{a && <div key={a.k} className={cx('aviso', a.mal && 'mal')}><Icono n={a.mal ? 'alerta' : 'ok'} t={18} g={2.2} /><span>{a.texto}</span>{a.deshacer && <button type="button" onClick={() => { a.deshacer(); setA(null); }}>Deshacer</button>}</div>}</div>
      {c && <Panel abierto={c.abierto} cerrar={() => fin(false)} titulo={c.titulo} pie={<><Boton tono="sec" onClick={() => fin(false)}>Cancelar</Boton><Boton tono={c.peligro ? 'pel' : 'pri'} onClick={() => fin(true)}>{c.si || 'Aceptar'}</Boton></>}><p className="texto">{c.texto}</p></Panel>}
    </Ctx.Provider>
  );
}

// ---------- Menú de acciones (…) ----------
export function Menu({ ops, l = 'Más opciones' }) {
  const [ab, setAb] = useState(false);
  return (
    <>
      <BotonIcono n="puntos" l={l} onClick={() => setAb(true)} />
      <Panel abierto={ab} cerrar={() => setAb(false)} titulo="Opciones">
        <div className="menu">{ops.filter(Boolean).map((o) => <button key={o.l} type="button" className={cx(o.peligro && 'pel')} onClick={() => { setAb(false); o.on(); }}><Icono n={o.i} t={20} /><span>{o.l}</span></button>)}</div>
      </Panel>
    </>
  );
}

export class Red extends Component {
  state = { e: null };
  static getDerivedStateFromError(e) { return { e }; }
  componentDidUpdate(p) { if (p.clave !== this.props.clave && this.state.e) this.setState({ e: null }); }
  render() {
    if (!this.state.e) return this.props.children;
    return <div className="pag"><Vacio icono="alerta" t="Esta pantalla ha fallado" accion={<Boton tono="sec" onClick={() => location.reload()}>Volver a cargar</Boton>}>Tus datos siguen guardados. Vuelve a cargar la app; si se repite, guarda una copia en Ajustes.<br /><small>{String(this.state.e.message)}</small></Vacio></div>;
  }
}
// Texto con **negrita**
export const Rico = ({ t }) => String(t).split(/(\*\*[^*]+\*\*)/g).map((x, i) => (x.startsWith('**') && x.endsWith('**') && x.length > 4 ? <strong key={i}>{x.slice(2, -2)}</strong> : x));
export const Progreso = ({ v, color }) => <span className="prog" style={color && { '--c': color }}><i style={{ transform: `scaleX(${Math.min(1, Math.max(0, v))})` }} /></span>;
export const Anillo = ({ v, t = 44, g = 4, color = 'var(--a)', children }) => {
  const r = (t - g) / 2; const L = 2 * Math.PI * r;
  return <span className="anillo" style={{ width: t, height: t }}><svg width={t} height={t}><circle cx={t / 2} cy={t / 2} r={r} stroke="var(--l1)" strokeWidth={g} fill="none" /><circle cx={t / 2} cy={t / 2} r={r} stroke={color} strokeWidth={g} fill="none" strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - Math.min(1, v))} opacity={v > 0 ? 1 : 0} transform={`rotate(-90 ${t / 2} ${t / 2})`} /></svg><b>{children}</b></span>;
};
