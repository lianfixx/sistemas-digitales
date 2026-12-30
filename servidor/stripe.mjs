// Cliente mínimo de Stripe, sin dependencias. Mismo patrón que ya cobra en vicente-diablo.
// La cuenta se llama «Sistemas Digitales», es la de Emi y también cobra lo de vicente-diablo. Por eso todo lleva `metadata.sitio` y se exige al leerlo.
import { SITIO, Falla } from './util.mjs';

export const VERSION_API = '2026-11-18.endive';
const aplanar = (o, prefijo = '', salida = new URLSearchParams()) => {
  for (const [k, v] of Object.entries(o)) {
    if (v === undefined || v === null) continue;
    const n = prefijo ? `${prefijo}[${k}]` : k;
    if (typeof v === 'object') aplanar(v, n, salida); else salida.append(n, String(v));
  }
  return salida;
};

export async function stripe(env, metodo, ruta, datos = {}, idempotencia) {
  const h = { authorization: `Bearer ${env.STRIPE_SECRET_KEY}`, 'stripe-version': VERSION_API };
  if (idempotencia) h['idempotency-key'] = idempotencia;
  let r, j;
  try {
    // STRIPE_URL solo existe en las pruebas, para hablar con un Stripe simulado.
    const cuerpo = metodo === 'POST' ? aplanar(datos) : undefined;
    r = await fetch((env.STRIPE_URL || 'https://api.stripe.com') + ruta, { method: metodo, headers: h, body: cuerpo, signal: AbortSignal.timeout(15000) });
    j = await r.json();
  } catch { throw new Falla('pago', 502); }
  if (r.status === 404) throw new Falla('no-encontrado', 404);
  if (!r.ok) { console.error('stripe', r.status, j?.error?.type, j?.error?.code, j?.error?.param); throw new Falla('pago', 502); }
  return j;
}

export const esNuestro = o => o?.metadata?.sitio === SITIO;
export const ID_SESION = /^cs_(test|live)_[A-Za-z0-9]{8,240}$/;

export const abrirPago = (env, origen, orden, plan) => stripe(env, 'POST', '/v1/checkout/sessions', {
  mode: 'payment', submit_type: 'pay', locale: 'es-419',
  line_items: [{ quantity: 1, price_data: { currency: 'mxn', unit_amount: orden.centavos, tax_behavior: 'inclusive',
    product_data: { name: `Plan ${plan.nombre}`, description: plan.anticipo < 100 ? `Anticipo del ${plan.anticipo} %, con IVA` : `Página web, entrega en ${plan.plazo}, con IVA` } } }],
  customer_email: orden.correo || undefined,
  client_reference_id: orden.folio,
  adaptive_pricing: { enabled: false },
  branding_settings: { display_name: 'Sistemas Digitales' },
  payment_intent_data: { statement_descriptor_suffix: 'SISTEMASDG', receipt_email: orden.correo || undefined, description: `Plan ${plan.nombre}, folio ${orden.folio}`, metadata: { sitio: SITIO, folio: orden.folio } },
  metadata: { sitio: SITIO, folio: orden.folio, plan: plan.id },
  success_url: `${origen}/gracias/?pago={CHECKOUT_SESSION_ID}`,
  cancel_url: `${origen}/#contacto`,
}, `${SITIO}-${orden.folio}`);

/** Firma v1 de Stripe con tolerancia de cinco minutos y comparación en tiempo constante. */
export async function firmaValida(cuerpo, cabecera, secreto, ms = Date.now()) {
  if (!cabecera || !secreto) return false;
  const partes = cabecera.split(',').map(p => p.trim());
  const t = Number(partes.find(p => p.startsWith('t='))?.slice(2)), firmas = partes.filter(p => p.startsWith('v1=')).map(p => p.slice(3));
  if (!t || !firmas.length || Math.abs(ms / 1000 - t) > 300) return false;
  const llave = await crypto.subtle.importKey('raw', new TextEncoder().encode(secreto), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const buena = [...new Uint8Array(await crypto.subtle.sign('HMAC', llave, new TextEncoder().encode(`${t}.${cuerpo}`)))].map(b => b.toString(16).padStart(2, '0')).join('');
  return firmas.some(f => { if (f.length !== buena.length) return false; let d = 0; for (let i = 0; i < f.length; i++) d |= f.charCodeAt(i) ^ buena.charCodeAt(i); return d === 0; });
}
