// Entorno falso para probar el servidor sin internet: base SQLite en memoria con la forma de D1, correo y Stripe simulados.
import { DatabaseSync } from 'node:sqlite';
import { readFileSync, readdirSync } from 'node:fs';
import { createHmac } from 'node:crypto';

export function base() {
  const db = new DatabaseSync(':memory:'); for (const f of readdirSync(new URL('../datos/', import.meta.url)).sort()) db.exec(readFileSync(new URL(`../datos/${f}`, import.meta.url), 'utf8'));
  const prepare = sql => { let v = []; const s = db.prepare(sql); const o = {
    bind(...x) { v = x; return o; }, async first() { return s.get(...v) ?? null; }, async all() { return { results: s.all(...v) }; },
    async run() { return { meta: { changes: Number(s.run(...v).changes) } }; } }; return o; };
  return { prepare, async batch(l) { const r = []; for (const x of l) r.push(await x.run()); return r; }, crudo: db };
}
export const limite = n => { const c = {}; return { async limit({ key }) { c[key] = (c[key] || 0) + 1; return { success: c[key] <= n }; } }; };
export function entorno(extra = {}) {
  const correos = [];
  return { DB: base(), LIMITE: limite(5), CONSULTA: limite(30), correos, CORREO: { async send(m) { if (extra.correoCaido) throw Object.assign(new Error('x'), { code: 'E_X' }); correos.push(m); return { messageId: '1' }; } },
    AVISO_A: 'aviso@ejemplo.mx', AVISO_DE: 'pagina@ejemplo.mx', ...extra };
}
export const conStripe = () => ({ STRIPE_SECRET_KEY: 'sk_test_simulada', STRIPE_WEBHOOK_SECRET: 'whsec_simulado', DOMICILIO_PRUEBA: '1' });
export const espera = () => { const t = []; return { waitUntil: p => t.push(p), fin: () => Promise.all(t) }; };
export const firmar = (cuerpo, secreto = 'whsec_simulado', t = Math.floor(Date.now() / 1000)) => `t=${t},v1=${createHmac('sha256', secreto).update(`${t}.${cuerpo}`).digest('hex')}`;
export const buenos = { nombre: 'Ana Pérez', contacto: '55 1234 5678', negocio: 'Panadería', plan: 'conversion', mensaje: 'Quiero agenda', acepto: 'si', ms: 9000 };
export const O = 'https://sitio.ejemplo';
export const post = (ruta, cuerpo, h = {}) => new Request(O + ruta, { method: 'POST', headers: { origin: O, 'content-type': 'application/json', 'cf-connecting-ip': '1.1.1.1', ...h }, body: typeof cuerpo === 'string' ? cuerpo : JSON.stringify(cuerpo) });
