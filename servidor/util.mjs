// Utilerías del servidor. Todo lo que llega de fuera se lee con tope, se limpia y se valida aquí.
export const SITIO = 'sistemas-digitales';

export const CABECERAS = {
  'cache-control': 'no-store', 'x-content-type-options': 'nosniff', 'referrer-policy': 'no-referrer',
  'content-security-policy': "default-src 'none'; frame-ancestors 'none'",
};
export const json = (datos, estado = 200, extra = {}) =>
  new Response(JSON.stringify(datos), { status: estado, headers: { 'content-type': 'application/json; charset=utf-8', ...CABECERAS, ...extra } });

export class Falla extends Error {
  constructor(codigo, estado = 400, campos) { super(codigo); this.codigo = codigo; this.estado = estado; this.campos = campos; }
}

/** Solo acepta envíos hechos desde esta misma página. */
export function mismoSitio(request) {
  if (request.headers.get('origin') !== new URL(request.url).origin) throw new Falla('origen', 403);
}

/** Lee el cuerpo sin pasar del tope, aunque Content-Length mienta. */
export async function leerTexto(request, maximo) {
  if (Number(request.headers.get('content-length')) > maximo) throw new Falla('grande', 413);
  if (!request.body) return '';
  const lector = request.body.getReader(), partes = []; let total = 0;
  for (;;) {
    const { done, value } = await lector.read(); if (done) break;
    total += value.byteLength;
    if (total > maximo) { await lector.cancel().catch(() => {}); throw new Falla('grande', 413); }
    partes.push(value);
  }
  const todo = new Uint8Array(total); let i = 0;
  for (const p of partes) { todo.set(p, i); i += p.byteLength; }
  return new TextDecoder().decode(todo);
}

export async function leerDatos(request) {
  const tipo = (request.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
  const cuerpo = await leerTexto(request, 12 * 1024);
  if (tipo === 'application/json') {
    let d; try { d = JSON.parse(cuerpo); } catch { throw new Falla('solicitud'); }
    if (typeof d !== 'object' || d === null || Array.isArray(d)) throw new Falla('solicitud');
    return { datos: d, plano: false };
  }
  if (tipo === 'application/x-www-form-urlencoded') return { datos: Object.fromEntries(new URLSearchParams(cuerpo)), plano: true };
  throw new Falla('tipo', 415);
}

const cortar = (t, max) => [...t].slice(0, max).join('').trim();
/** Una línea, sin caracteres de control ni marcas invisibles que cambian el orden del texto. */
export const linea = (v, max) => typeof v === 'string' ? cortar(v.replace(/[\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g, '').replace(/[\s\p{Cc}]+/gu, ' ').trim(), max) : '';
export const parrafo = (v, max) => typeof v === 'string' ? cortar(v.replace(/[\u202a-\u202e\u2066-\u2069\ufeff]/g, '').replace(/\r\n?/g, '\n').replace(/[^\P{Cc}\n]+/gu, ' ').replace(/\n{3,}/g, '\n\n').trim(), max) : '';

export const esCorreo = c => c.length <= 200 && /^(?!\.|.*(?:\.\.|\.@))[^\s@<>()[\]\\,;:"]+@(?:[\p{L}\d](?:[\p{L}\d-]*[\p{L}\d])?\.)+[\p{L}\d-]{2,}$/u.test(c);
/** Llave para limitar envíos. En IPv6 cada casa tiene una red /64 completa, así que cuenta la red y no la dirección. */
export function red(ip) {
  if (!ip.includes(':') || ip.includes('.')) return ip.split(':').pop();
  const [a, b] = ip.toLowerCase().split('::'), x = a ? a.split(':') : [], y = b ? b.split(':') : [];
  return [...x, ...Array(b === undefined ? 0 : Math.max(0, 8 - x.length - y.length)).fill('0'), ...y].slice(0, 4).map(g => g.replace(/^0+(?=.)/, '')).join(':');
}
/** Devuelve el teléfono en dígitos, con 52 si son diez. Vacío si no parece teléfono. */
export function telefono(v) {
  if (!/^[+\d\s().-]+$/.test(v)) return '';
  const n = v.replace(/\D/g, '');
  if (n.length === 10) return `52${n}`;
  return n.length >= 11 && n.length <= 15 ? n : '';
}

const LETRAS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';   // sin I, L, O, 0 ni 1, para dictarlo por teléfono
export function folio() {
  let f = '';
  while (f.length < 8) for (const b of crypto.getRandomValues(new Uint8Array(12))) if (b < 248 && f.length < 8) f += LETRAS[b % LETRAS.length];
  return `SD-${f}`;
}
export async function huella(t) {
  const h = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t));
  return [...new Uint8Array(h)].map(b => b.toString(16).padStart(2, '0')).join('');
}
export const ahora = () => new Date().toISOString();
export const hace = ms => new Date(Date.now() - ms).toISOString();
