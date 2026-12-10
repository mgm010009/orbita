// Formularios declarativos: cada pantalla describe sus campos y aquí se pintan, validan y guardan.
import { useEffect, useId, useRef, useState } from 'react';
import { cx, enlace, fmt, hoy, leerDataURL, parseNum, reducirImagen } from '../lib/util.js';
import { guardarArchivo, lista, useDatos } from '../data/store.js';
import { TINTES } from '../data/catalogo.js';
import { Boton, BotonIcono, Panel, useAvisos } from './base.jsx';
import { Icono } from './Icono.jsx';

// Campo: { k, l, t, req, ops, ph, ayuda, si: (v) => bool, mas: true (va en «Más detalles»), min, u }
// t: texto | area | num | fecha | opciones | lista | color | imagen | si | enlaces | adjuntos | duracion | negocio
export function Formulario({ abierto, cerrar, titulo, campos, inicial, guardar, texto = 'Guardar', extra }) {
  return <Cuerpo key={abierto ? 'a' : 'c'} {...{ abierto, cerrar, titulo, campos, inicial, guardar, texto, extra }} />;
}
function Cuerpo({ abierto, cerrar, titulo, campos, inicial, guardar, texto, extra }) {
  const ini = useRef(preparar(campos, inicial));
  const [v, setV] = useState(ini.current);
  const [err, setErr] = useState({}); const [mas, setMas] = useState(false); const [ocupado, setOcupado] = useState(false);
  const { confirmar } = useAvisos(); const ref = useRef(null);
  const visibles = campos.filter((c) => !c.si || c.si(v));
  const pon = (k, x) => { setV((a) => { const n = { ...a, [k]: x }; const c = campos.find((y) => y.k === k); return c?.alCambiar ? { ...n, ...c.alCambiar(n, a) } : n; }); setErr((e) => ({ ...e, [k]: null })); };
  const salir = async () => {
    const tocado = JSON.stringify(v) !== JSON.stringify(ini.current);
    if (!tocado || await confirmar({ titulo: '¿Salir sin guardar?', texto: 'Perderás lo que has escrito en este formulario.', si: 'Salir', peligro: true })) cerrar();
  };
  const enviar = (e) => {
    e?.preventDefault(); const er = {}; const out = { ...v };
    for (const c of campos) {
      if (c.si && !c.si(v)) { if (c.limpia !== false) out[c.k] = c.t === 'enlaces' || c.t === 'adjuntos' ? [] : null; continue; }
      let x = v[c.k];
      if (c.t === 'num') {
        x = parseNum(x);
        if (x === null && String(v[c.k] ?? '').trim()) er[c.k] = 'Escribe un número, por ejemplo 12,50';
        else if (x !== null && x < (c.min ?? 0)) er[c.k] = `No puede ser menor que ${c.min ?? 0}`;
        else if (x !== null && c.max !== undefined && x > c.max) er[c.k] = `No puede ser mayor que ${c.max}`;
      } else if (typeof x === 'string') x = x.trim();
      if (c.t === 'fecha' && x && !/^\d{4}-\d\d-\d\d$/.test(x)) er[c.k] = 'Fecha no válida';
      if (c.req && (x === null || x === undefined || x === '' || (c.t === 'duracion' && !x))) er[c.k] = er[c.k] || 'Falta este dato';
      const propio = !er[c.k] && c.valida?.(x, v); if (propio) er[c.k] = propio;
      out[c.k] = x;
    }
    setErr(er);
    const malo = campos.find((c) => er[c.k]);
    if (malo) { if (malo.mas) setMas(true); setTimeout(() => ref.current?.querySelector('.c-mal')?.scrollIntoView({ block: 'center', behavior: 'smooth' }), 60); return; }
    guardar(out); cerrar();
  };
  const ctx = { v, pon, err, setOcupado };
  const det = visibles.filter((c) => c.mas);
  return (
    <Panel abierto={abierto} cerrar={salir} titulo={titulo} pie={<><Boton tono="sec" onClick={salir}>Cancelar</Boton><Boton onClick={enviar} disabled={ocupado}>{ocupado ? 'Cargando…' : texto}</Boton></>}>
      <form ref={ref} className="form" onSubmit={enviar} noValidate>
        {visibles.filter((c) => !c.mas).map((c) => <Campo key={c.k} c={c} {...ctx} />)}
        {det.length > 0 && <button type="button" className={cx('masdet', mas && 'on')} aria-expanded={mas} onClick={() => setMas(!mas)}>Más detalles<small>{det.length}, opcionales</small><Icono n="abajo" t={17} /></button>}
        {mas && det.map((c) => <Campo key={c.k} c={c} {...ctx} />)}
        {extra?.(v, pon)}
        <button type="submit" hidden />
      </form>
    </Panel>
  );
}
const preparar = (campos, ini = {}) => Object.fromEntries(campos.map((c) => {
  let x = ini[c.k] ?? c.def ?? (['enlaces', 'adjuntos'].includes(c.t) ? [] : c.t === 'fecha' && c.req ? hoy() : c.t === 'si' ? false : '');
  if (c.t === 'num' && typeof x === 'number') x = String(x).replace('.', ',');
  return [c.k, x];
}));

export function Campo({ c, v, pon, err = {}, setOcupado }) {
  const id = useId(); const x = v[c.k]; const set = (y) => pon(c.k, y); const e = err[c.k];
  const grupo = ['opciones', 'color', 'imagen', 'enlaces', 'adjuntos', 'duracion'].includes(c.t);
  if (c.t === 'si') return <label className="c-si"><span>{c.l}{c.ayuda && <small>{c.ayuda}</small>}</span><input type="checkbox" role="switch" checked={Boolean(x)} onChange={(ev) => set(ev.target.checked)} /></label>;
  return (
    <div className={cx('campo', e && 'c-mal', c.medio && 'medio')} role={grupo ? 'group' : undefined} aria-labelledby={grupo ? `${id}l` : undefined}>
      {grupo ? <span className="c-l" id={`${id}l`}>{c.l}</span> : <label className="c-l" htmlFor={id}>{c.l}</label>}
      {c.t === 'area' ? <Area id={id} value={x} ph={c.ph} on={set} />
        : c.t === 'num' ? <div className="c-num"><input id={id} inputMode="decimal" autoComplete="off" value={x} placeholder={c.ph || '0'} onChange={(ev) => set(ev.target.value)} />{c.u && c.u !== 'n' && <em>{c.u}</em>}</div>
          : c.t === 'fecha' ? <input id={id} type="date" value={x || ''} onChange={(ev) => set(ev.target.value)} />
            : c.t === 'opciones' ? <div className="c-ops">{c.ops.map(([k, l, color]) => <button key={k} type="button" aria-pressed={x === k} onClick={() => set(x === k && !c.req ? '' : k)} style={color && { '--c': color }}>{color && <i />}{l}</button>)}</div>
              : c.t === 'lista' ? <Lista id={id} c={c} x={x} set={set} />
                : c.t === 'negocio' ? <Negocios id={id} c={c} x={x} set={set} />
                  : c.t === 'color' ? <div className="c-col">{TINTES.map((k, i) => <button key={k} type="button" aria-label={`Color ${i + 1}`} aria-pressed={x === k} onClick={() => set(k)} style={{ '--c': k }} />)}</div>
                    : c.t === 'imagen' ? <Imagen x={x} set={set} setOcupado={setOcupado} />
                      : c.t === 'enlaces' ? <Enlaces x={x} set={set} />
                        : c.t === 'adjuntos' ? <Adjuntos x={x} set={set} setOcupado={setOcupado} />
                          : c.t === 'duracion' ? <Duracion x={x} set={set} />
                            : <input id={id} type={c.t === 'url' ? 'url' : 'text'} autoCapitalize={c.t === 'url' ? 'none' : 'sentences'} value={x} placeholder={c.ph} maxLength={c.largo || 300} onChange={(ev) => set(ev.target.value)} />}
      {e ? <small className="c-e">{e}</small> : c.ayuda && <small>{c.ayuda}</small>}
    </div>
  );
}
export function Area({ id, value, on, ph, min = 2, ...r }) {
  const ref = useRef(null);
  useEffect(() => { const t = ref.current; t.style.height = 'auto'; t.style.height = `${t.scrollHeight + 2}px`; }, [value]);
  return <textarea ref={ref} id={id} rows={min} value={value || ''} placeholder={ph} onChange={(e) => on(e.target.value)} {...r} />;
}
const Lista = ({ id, c, x, set }) => <div className="c-sel"><select id={id} value={x || ''} onChange={(e) => set(e.target.value)}>{!c.req && <option value="">{c.vacio || 'Sin elegir'}</option>}{c.ops.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select><Icono n="abajo" t={17} /></div>;
function Negocios({ id, c, x, set }) {
  const s = useDatos(); const l = lista(s, 'negocio').filter((n) => !n.archivado || n.id === x);
  return l.length ? <Lista id={id} c={{ ...c, vacio: 'Ninguno', ops: l.map((n) => [n.id, n.nombre]) }} x={x} set={set} /> : <p className="c-nada">Aún no tienes negocios.</p>;
}
function Imagen({ x, set, setOcupado }) {
  const { avisar } = useAvisos();
  const leer = async (f) => { if (!f) return; setOcupado(true); try { set(await reducirImagen(f, 280, 0.86, true)); } catch { avisar('No se ha podido leer esa imagen', { mal: true }); } setOcupado(false); };
  return <div className="c-img">{x ? <img src={x} alt="" /> : <span><Icono n="foto" t={24} /></span>}<label className="bt bt-sec bt-peq"><input type="file" accept="image/*" onChange={(e) => leer(e.target.files[0])} />{x ? 'Cambiar' : 'Elegir imagen'}</label>{x && <BotonIcono n="papelera" l="Quitar imagen" t={18} onClick={() => set('')} />}</div>;
}
function Enlaces({ x = [], set }) {
  const [t, setT] = useState(''); const [mal, setMal] = useState(false);
  const add = () => { const u = enlace(t.trim()); if (!t.trim()) return; if (!u || !u.includes('.')) { setMal(true); return; } set([...x, u]); setT(''); setMal(false); };
  return <div className="c-enl">{x.map((u, i) => <div key={u + i}><Icono n="enlace" t={16} /><span>{u.replace(/^https?:\/\/(www\.)?/, '')}</span><BotonIcono n="cerrar" l="Quitar enlace" t={15} onClick={() => set(x.filter((_, j) => j !== i))} /></div>)}<div className="c-add"><input aria-label="Añadir enlace" type="url" inputMode="url" autoCapitalize="none" placeholder="Pega un enlace" value={t} onChange={(e) => setT(e.target.value)} onBlur={add} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); add(); } }} /><BotonIcono n="mas" l="Añadir enlace" t={18} onClick={add} /></div>{mal && <small className="c-e">Ese enlace no parece correcto</small>}</div>;
}
const MAX = 8 * 1024 * 1024;
function Adjuntos({ x = [], set, setOcupado }) {
  const { avisar } = useAvisos();
  const leer = async (files) => {
    setOcupado?.(true); const l = [...x];
    for (const f of files) {
      try {
        const foto = f.type.startsWith('image/') && f.type !== 'image/svg+xml';
        if (!foto && f.size > MAX) { avisar(`«${f.name}» pesa más de 8 MB`, { mal: true }); continue; }
        const data = foto ? await reducirImagen(f) : await leerDataURL(f);
        l.push({ id: await guardarArchivo({ nombre: f.name, mime: foto ? 'image/jpeg' : f.type, data }), nombre: f.name, mime: foto ? 'image/jpeg' : f.type });
      } catch { avisar(`No se ha podido guardar «${f.name}»`, { mal: true }); }
    }
    set(l); setOcupado?.(false);
  };
  return <div className="c-enl">{x.map((a) => <div key={a.id}><Icono n={a.mime?.startsWith('image/') ? 'foto' : 'archivo'} t={16} /><span>{a.nombre}</span><BotonIcono n="cerrar" l={`Quitar ${a.nombre}`} t={15} onClick={() => set(x.filter((y) => y.id !== a.id))} /></div>)}<label className="bt bt-sec bt-peq"><input type="file" multiple onChange={(e) => { leer([...e.target.files]); e.target.value = ''; }} /><Icono n="clip" t={17} /><span>Añadir foto o documento</span></label></div>;
}
function Duracion({ x, set }) {
  const m = Number(x) || 0; const mas = (d) => set(Math.min(1440, Math.max(0, m + d)));
  return <div className="c-dur"><div><BotonIcono n="menos" l="Quitar 15 minutos" onClick={() => mas(-15)} /><output>{fmt(m, 'min')}</output><BotonIcono n="mas" l="Añadir 15 minutos" onClick={() => mas(15)} /></div><div className="c-ops">{[30, 60, 90, 120, 240].map((d) => <button key={d} type="button" aria-pressed={m === d} onClick={() => set(d)}>{fmt(d, 'min')}</button>)}</div></div>;
}

// Deslizador con relleno y valor editable al tocarlo.
export function Deslizador({ l, v, on, min, max, paso, u, nota }) {
  const id = useId(); const [txt, setTxt] = useState(null);
  const fin = () => { const n = parseNum(txt); if (n !== null) on(Math.min(Math.max(min, n), u === '%' ? Math.min(100, max * 4) : max * 10)); setTxt(null); };
  const k = Math.min(1, Math.max(0, (v - min) / (max - min)));
  // Los rangos muy amplios avanzan en curva para poder afinar los valores pequeños.
  const curva = min >= 0 && max / Math.max(paso, min || paso) > 400; const pos = curva ? Math.sqrt(k) * 1000 : v;
  const mover = (x) => { if (!curva) { on(x); return; } const r = min + (x / 1000) ** 2 * (max - min); const p = r > max / 10 ? Math.max(paso, 10 ** Math.floor(Math.log10(max)) / 100) : paso; on(Math.max(min, Number((Math.round(r / p) * p).toFixed(4)))); };
  return (
    <div className="desl">
      <label htmlFor={id}>{l}</label>
      {txt === null ? <button type="button" aria-label={`Escribir ${l}`} onClick={() => setTxt(String(Number(v.toFixed(2))).replace('.', ','))}>{fmt(v, u)}</button>
        : <input className="desl-n" aria-label={l} autoFocus inputMode="decimal" value={txt} onChange={(e) => setTxt(e.target.value)} onBlur={fin} onFocus={(e) => e.target.select()} onKeyDown={(e) => e.key === 'Enter' && fin()} />}
      <input id={id} type="range" min={curva ? 0 : min} max={curva ? 1000 : max} step={curva ? 1 : paso} value={pos} aria-valuetext={fmt(v, u)} style={{ '--k': `${(curva ? Math.sqrt(k) : k) * 100}%` }} onChange={(e) => mover(Number(e.target.value))} />
      {nota && <small>{nota}</small>}
    </div>
  );
}
