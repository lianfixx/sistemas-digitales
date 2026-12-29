// Servidor de Sistemas Digitales. Atiende solo /api/*, lo demás son archivos estáticos.
//   GET  /api/estado      dice si el pago en línea está activo
//   POST /api/solicitud   guarda un mensaje y avisa a Emi
//   POST /api/pago        crea la orden y abre la página de Stripe con el precio de planes.mjs
//   GET  /api/pago?id=    confirma un pago
//   POST /api/webhook     eventos firmados de Stripe
// La tarea diaria reintenta avisos y borra lo que ya cumplió su plazo.
import { CONFIG } from '../fuente/config.mjs';
import { planPorId, cobroInicial, pesos } from '../fuente/planes.mjs';
import { json, Falla, mismoSitio, leerTexto, leerDatos, linea, parrafo, esCorreo, telefono, folio, huella, ahora, hace } from './util.mjs';
import { stripe, esNuestro, ID_SESION, abrirPago, firmaValida } from './stripe.mjs';

const DIA = 864e5;
// Para cobrar hace falta domicilio publicado (LFPC, art. 76 BIS). En pruebas se suple con DOMICILIO_PRUEBA.
export const cobra = env => Boolean(env.STRIPE_SECRET_KEY && env.STRIPE_WEBHOOK_SECRET && (CONFIG.domicilio || env.DOMICILIO_PRUEBA));

async function limitar(env, request, cual) {
  const ip = request.headers.get('cf-connecting-ip') || 'local';
  if (!(await env[cual].limit({ key: `${cual}:${ip}` })).success) throw new Falla('muchas', 429);
}

/** Valida lo que mandó la persona. Las fallas regresan por campo, con un texto que se puede mostrar. */
function revisar(d) {
  const campos = {}, nombre = linea(d.nombre, 80), crudo = linea(d.contacto, 200), correo = crudo.toLowerCase(), tel = telefono(crudo);
  if (nombre.length < 2) campos.nombre = 'Escribe tu nombre.';
  if (!crudo) campos.contacto = 'Escribe tu WhatsApp o tu correo para poder contestarte.';
  else if (!esCorreo(correo) && !tel) campos.contacto = 'Revisa este dato. El WhatsApp lleva diez dígitos y el correo una arroba.';
  if (d.acepto !== 'si') campos.acepto = 'Hace falta que marques esta casilla.';
  if (Object.keys(campos).length) throw new Falla('datos', 422, campos);
  const de = linea(d.de, 24).toLowerCase();
  return {
    nombre, contacto: tel || correo, correo: tel ? '' : correo, negocio: linea(d.negocio, 120), mensaje: parrafo(d.mensaje, 1200),
    plan: planPorId(d.plan)?.id || 'no-se', de: /^[a-z0-9-]+$/.test(de) ? de : '', version: CONFIG.version,
    // Campo trampa lleno o envío en menos de segundo y medio. Se guarda, pero va en el resumen diario.
    dudoso: d.web || (typeof d.ms === 'number' && d.ms < 1500) ? 1 : 0,
  };
}

async function solicitud(request, env, ctx) {
  mismoSitio(request); await limitar(env, request, 'LIMITE');
  const { datos, plano } = await leerDatos(request);
  let s;
  try { s = revisar(datos); } catch (e) { if (!plano || !e.campos) throw e; return pagina(Object.values(e.campos)); }
  const marca = await huella([s.contacto, s.plan, s.mensaje].join('|'));
  const igual = await env.DB.prepare('SELECT folio FROM solicitudes WHERE huella = ? AND creado > ?').bind(marca, hace(6e5)).first();
  let f = igual?.folio;
  if (!f) {
    f = folio();
    await env.DB.prepare('INSERT INTO solicitudes (folio, creado, nombre, contacto, negocio, plan, mensaje, de, version, huella, dudoso) VALUES (?,?,?,?,?,?,?,?,?,?,?)')
      .bind(f, ahora(), s.nombre, s.contacto, s.negocio, s.plan, s.mensaje, s.de, s.version, marca, s.dudoso).run();
    if (!s.dudoso) ctx.waitUntil(avisarSolicitud(env, { ...s, folio: f }));
  }
  if (plano) return new Response(null, { status: 303, headers: { location: `/gracias/?folio=${f}`, 'cache-control': 'no-store' } });
  return json({ folio: f }, 201);
}

async function pagar(request, env) {
  mismoSitio(request); await limitar(env, request, 'LIMITE');
  if (!cobra(env)) throw new Falla('pago', 503);
  const { datos } = await leerDatos(request), s = revisar(datos), plan = planPorId(s.plan);
  if (!plan) throw new Falla('datos', 422, { plan: 'Elige un plan.' });
  if (s.dudoso) throw new Falla('solicitud');
  const o = { ...s, folio: folio(), centavos: cobroInicial(plan) * 100 };
  await env.DB.prepare("INSERT INTO ordenes (folio, creado, estado, plan, centavos, precio, nombre, contacto, negocio, mensaje, de, version) VALUES (?,?,'abierta',?,?,?,?,?,?,?,?,?)")
    .bind(o.folio, ahora(), plan.id, o.centavos, plan.precio, o.nombre, o.contacto, o.negocio, o.mensaje, o.de, o.version).run();
  const sesion = await abrirPago(env, new URL(request.url).origin, o, plan);
  await env.DB.prepare('UPDATE ordenes SET sesion = ? WHERE folio = ?').bind(sesion.id, o.folio).run();
  return json({ url: sesion.url, folio: o.folio }, 201);
}

/** Marca la orden pagada una sola vez, aunque Stripe repita el evento, y solo si el importe es el esperado. */
async function confirmar(env, sesion) {
  if (!esNuestro(sesion) || sesion.payment_status !== 'paid') return null;
  const o = await env.DB.prepare('SELECT * FROM ordenes WHERE folio = ?').bind(String(sesion.metadata.folio)).first();
  if (!o || o.estado === 'devuelta') return o;
  if (sesion.amount_total !== o.centavos || sesion.currency !== 'mxn') { console.error('importe distinto', o.folio); return null; }
  const intento = typeof sesion.payment_intent === 'string' ? sesion.payment_intent : sesion.payment_intent?.id || null;
  const r = await env.DB.prepare("UPDATE ordenes SET estado = 'pagada', pagado = ?, intento = ?, sesion = ? WHERE folio = ? AND estado IN ('abierta','vencida')").bind(ahora(), intento, sesion.id, o.folio).run();
  return { ...o, estado: 'pagada', nueva: r.meta.changes === 1 };
}

async function verPago(request, env, ctx) {
  await limitar(env, request, 'CONSULTA');
  const id = new URL(request.url).searchParams.get('id') || '';
  if (!ID_SESION.test(id)) throw new Falla('no-encontrado', 404);
  let o = await env.DB.prepare('SELECT * FROM ordenes WHERE sesion = ?').bind(id).first();
  if (!o) throw new Falla('no-encontrado', 404);
  if (o.estado === 'abierta' && env.STRIPE_SECRET_KEY) {   // el webhook puede tardar unos segundos
    const c = await confirmar(env, await stripe(env, 'GET', `/v1/checkout/sessions/${id}`));
    if (c?.nueva) ctx.waitUntil(avisarPago(env, c));
    o = c || o;
  }
  return json({ pagado: o.estado === 'pagada', plan: planPorId(o.plan)?.nombre || o.plan, folio: o.folio });
}

async function webhook(request, env, ctx) {
  const cuerpo = await leerTexto(request, 1024 * 1024);
  if (!(await firmaValida(cuerpo, request.headers.get('stripe-signature'), env.STRIPE_WEBHOOK_SECRET))) throw new Falla('firma');
  const { type, data } = JSON.parse(cuerpo), o = data?.object;
  if (type === 'checkout.session.completed' || type === 'checkout.session.async_payment_succeeded') {
    const c = await confirmar(env, o); if (c?.nueva) ctx.waitUntil(avisarPago(env, c));
  } else if (type === 'checkout.session.expired' && esNuestro(o)) {
    await env.DB.prepare("UPDATE ordenes SET estado = 'vencida' WHERE folio = ? AND estado = 'abierta'").bind(String(o.metadata.folio)).run();
  } else if (type === 'charge.refunded' && o?.refunded === true && typeof o.payment_intent === 'string') {
    await env.DB.prepare("UPDATE ordenes SET estado = 'devuelta' WHERE intento = ?").bind(o.payment_intent).run();
  }
  return json({ recibido: true });
}

/* ---------- avisos a Emi ---------- */
const TABLAS = { solicitudes: 'solicitudes', ordenes: 'ordenes' };
async function mandar(env, tabla, folios, subject, text, replyTo) {
  if (!env.CORREO || !env.AVISO_DE || !env.AVISO_A) return false;
  try {
    await env.CORREO.send({ to: env.AVISO_A, from: { email: env.AVISO_DE, name: 'Sistemas Digitales' }, subject: linea(subject, 140), text, ...(replyTo && { replyTo }) });
    await env.DB.batch(folios.map(f => env.DB.prepare(`UPDATE ${TABLAS[tabla]} SET avisado = ? WHERE folio = ?`).bind(ahora(), f)));
    return true;
  } catch (e) { console.error('aviso', e?.code || 'sin código'); return false; }   // se queda pendiente y la tarea diaria lo reintenta
}
const ficha = s => [`Nombre  ${s.nombre}`, s.negocio && `Negocio  ${s.negocio}`, `Contacto  ${s.contacto}`, esCorreo(s.contacto) ? '' : `WhatsApp  https://wa.me/${s.contacto}`, `Plan  ${planPorId(s.plan)?.nombre || 'No sabe todavía'}`, s.de && `Llegó desde  ${s.de}`, `Folio  ${s.folio}`, s.mensaje && `\n${s.mensaje}`].filter(Boolean).join('\n');
const respuesta = s => esCorreo(s.contacto) ? s.contacto : undefined;
const avisarSolicitud = (env, s) => mandar(env, 'solicitudes', [s.folio], `Mensaje de ${s.nombre}`, ficha(s), respuesta(s));
const avisarPago = (env, o) => mandar(env, 'ordenes', [o.folio], `Pago de ${pesos(o.centavos / 100)}, plan ${planPorId(o.plan)?.nombre}`, ficha(o), respuesta(o));

export async function tareaDiaria(env) {
  const { results: s } = await env.DB.prepare('SELECT * FROM solicitudes WHERE avisado IS NULL AND dudoso = 0 ORDER BY creado LIMIT 50').all();
  for (const x of s) if (!await avisarSolicitud(env, x)) break;
  const { results: o } = await env.DB.prepare("SELECT * FROM ordenes WHERE avisado IS NULL AND estado = 'pagada' ORDER BY creado LIMIT 50").all();
  for (const x of o) if (!await avisarPago(env, x)) break;
  const { results: d } = await env.DB.prepare('SELECT * FROM solicitudes WHERE avisado IS NULL AND dudoso = 1 ORDER BY creado LIMIT 30').all();
  if (d.length) await mandar(env, 'solicitudes', d.map(x => x.folio), `${d.length} por revisar, parecen automáticos`, d.map(ficha).join('\n\n----\n\n'));
  await env.DB.batch([
    env.DB.prepare('DELETE FROM solicitudes WHERE creado < ?').bind(hace(365 * DIA)),
    env.DB.prepare("DELETE FROM ordenes WHERE estado IN ('abierta','vencida') AND creado < ?").bind(hace(365 * DIA)),
  ]);
}

/** Respuesta para quien manda el formulario sin JavaScript y le faltó algo. Los textos son fijos. */
const pagina = fallas => new Response(`<!DOCTYPE html><html lang="es-MX"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Falta un dato</title><link rel="stylesheet" href="/sitio.css"><main id="contenido"><section class="mitades texto"><div class="lado"><h1>Falta un dato</h1></div><div class="lectura">${fallas.map(t => `<p class="grande">${t}</p>`).join('')}<p>Regresa con el botón de tu navegador. Lo que escribiste sigue ahí.</p></div></section></main></html>`,
  { status: 422, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff', 'content-security-policy': "default-src 'none'; style-src 'self'; font-src 'self'; frame-ancestors 'none'; base-uri 'none'" } });

const RUTAS = {
  '/api/estado': { GET: (r, env) => json({ pago: cobra(env) }) },
  '/api/solicitud': { POST: solicitud },
  '/api/pago': { POST: pagar, GET: verPago },
  '/api/webhook': { POST: webhook },
};
export default {
  async fetch(request, env, ctx) {
    const ruta = RUTAS[new URL(request.url).pathname];
    try {
      if (!ruta) throw new Falla('no-encontrado', 404);
      const f = ruta[request.method];
      if (!f) return json({ error: 'metodo' }, 405, { allow: Object.keys(ruta).join(', ') });
      return await f(request, env, ctx);
    } catch (e) {
      if (e instanceof Falla) return json({ error: e.codigo, ...(e.campos && { campos: e.campos }) }, e.estado);
      console.error('servidor', e?.message);   // sin datos de la persona y sin detalles hacia fuera
      return json({ error: 'servidor' }, 500);
    }
  },
  scheduled: (_, env, ctx) => { ctx.waitUntil(tareaDiaria(env)); },
};
