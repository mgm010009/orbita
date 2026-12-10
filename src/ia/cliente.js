// Única puerta a la IA. El resto de la app funciona igual sin este archivo configurado.
// Para usar otro proveedor basta con escribir aquí otra función con la misma forma que `pedir`.
import { datos } from '../data/store.js';

export const MODELOS_IA = {
  'claude-opus-5-5': { nombre: 'Claude Opus 5.5', nota: 'El más cuidadoso', ent: 4, sal: 20 },
  'claude-sonnet-5-5': { nombre: 'Claude Sonnet 5.5', nota: 'Más rápido, la mitad de precio', ent: 2, sal: 10 },
  'claude-haiku-5-5': { nombre: 'Claude Haiku 5.5', nota: 'El más barato, textos más simples', ent: 0.1, sal: 0.5 },
};
export const hayIA = () => Boolean(datos().ajustes.iaClave);
const enCurso = new Map();

// Evita dos peticiones iguales a la vez: la segunda espera a la primera.
export function pedir(clave, op) {
  if (enCurso.has(clave)) return enCurso.get(clave);
  const p = llamar(op).finally(() => enCurso.delete(clave)); enCurso.set(clave, p); return p;
}

async function llamar({ sistema, mensaje, buscar = false, alEscribir, senal }) {
  const { iaClave, iaModelo = 'claude-opus-5-5' } = datos().ajustes;
  if (!iaClave) throw new Error('Falta la clave de IA. Añádela en Ajustes.');
  if (!navigator.onLine) throw new Error('Sin conexión. Lo demás sigue funcionando.');
  const { default: Anthropic } = await import('@anthropic-ai/sdk');
  // La clave es de quien usa la app y solo vive en su dispositivo: por eso se llama desde el navegador.
  const c = new Anthropic({ apiKey: iaClave, dangerouslyAllowBrowser: true, maxRetries: 1 });
  const base = {
    model: iaModelo, max_tokens: 24000, system: sistema, output_config: { effort: 'medium' },
    ...(buscar && { tools: [{ type: 'web_search_20260318', name: 'web_search', max_uses: 6, user_location: { type: 'approximate', country: 'ES' } }] }),
    ...(!iaModelo.includes('haiku') && { betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' }),
  };
  const messages = [{ role: 'user', content: mensaje }]; const uso = { ent: 0, sal: 0, busq: 0 }; const fuentes = new Map(); let texto = '';
  try {
    for (let v = 0; v < 4; v++) {
      const st = c.beta.messages.stream({ ...base, messages }, { signal: senal });
      st.on('text', (_, todo) => alEscribir?.(texto + todo));
      const r = await st.finalMessage();
      uso.ent += r.usage.input_tokens + (r.usage.cache_creation_input_tokens || 0); uso.sal += r.usage.output_tokens; uso.busq += r.usage.server_tool_use?.web_search_requests || 0;
      for (const b of r.content) {
        if (b.type === 'text') { texto += b.text; for (const q of b.citations || []) if (q.url) fuentes.set(q.url, q.title || q.url); }
        if (b.type === 'web_search_tool_result' && Array.isArray(b.content)) for (const q of b.content) if (q.url) fuentes.set(q.url, q.title || q.url);
      }
      if (r.stop_reason === 'refusal') throw new Error('La IA ha rechazado esta petición. Prueba a plantearla de otra forma.');
      if (r.stop_reason === 'max_tokens') throw new Error('La respuesta se ha quedado a medias. Prueba con un tema más concreto.');
      if (r.stop_reason !== 'pause_turn') break;
      messages.push({ role: 'assistant', content: r.content });
    }
  } catch (e) {
    if (e instanceof Anthropic.APIUserAbortError) throw Object.assign(new Error('Cancelado'), { cancelado: true });
    if (e instanceof Anthropic.AuthenticationError) throw new Error('La clave de IA no es válida. Revísala en Ajustes.');
    if (e instanceof Anthropic.RateLimitError) throw new Error('Has llegado al límite de peticiones. Espera un minuto.');
    if (e instanceof Anthropic.APIConnectionError) throw new Error('No se ha podido conectar con la IA. Revisa tu conexión.');
    if (e instanceof Anthropic.APIError) throw new Error(/credit|billing/i.test(e.message) ? 'Tu cuenta de IA no tiene saldo.' : `La IA ha devuelto un error (${e.status || 'desconocido'}).`);
    throw e;
  }
  if (!texto.trim()) throw new Error('La IA no ha devuelto texto. Vuelve a intentarlo.');
  const M = MODELOS_IA[iaModelo]; const dolares = M ? (uso.ent * M.ent + uso.sal * M.sal) / 1e6 + uso.busq * 0.01 : null;
  return { texto: texto.trim(), fuentes: [...fuentes].map(([url, t]) => ({ url, t })), coste: dolares, modelo: iaModelo };
}
