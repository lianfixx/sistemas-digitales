import { CONFIG } from '../fuente/config.mjs';
import { test, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import servidor, { tareaDiaria } from '../servidor/index.mjs';
import { PLANES, cobroInicial } from '../fuente/planes.mjs';
import { esCorreo, red } from '../servidor/util.mjs';
import { entorno, conStripe, espera, firmar, buenos, post, O } from './apoyo.mjs';

const pedir = async (r, env) => { const c = espera(), x = await servidor.fetch(r, env, c); await c.fin(); return x; };
const filas = (env, t) => env.DB.crudo.prepare(`SELECT * FROM ${t}`).all();
let real, llamadas, contesta;
beforeEach(() => { real = globalThis.fetch; llamadas = []; contesta = null;
  globalThis.fetch = async (u, o) => { llamadas.push({ u: String(u), o, d: Object.fromEntries(new URLSearchParams(o?.body?.toString() || '')) }); const r = contesta?.(llamadas.at(-1)) ?? { id: 'cs_test_abcdefgh12345678', url: 'https://checkout.stripe.com/c/pay/x' }; return r instanceof Response ? r : Response.json(r); }; });
afterEach(() => { globalThis.fetch = real; });
const sesion = (o, mas = {}) => ({ id: o.sesion, object: 'checkout.session', payment_status: 'paid', amount_total: o.centavos, currency: 'mxn', payment_intent: 'pi_1', metadata: { sitio: 'sistemas-digitales', folio: o.folio }, ...mas });
const evento = (type, object) => JSON.stringify({ id: 'evt_1', type, data: { object } });
const avisoStripe = (env, cuerpo, firma = firmar(cuerpo)) => pedir(new Request(`${O}/api/webhook`, { method: 'POST', headers: { 'stripe-signature': firma }, body: cuerpo }), env);
async function orden(plan = 'conversion') { const env = entorno(conStripe()); await pedir(post('/api/pago', { ...buenos, plan }), env); return { env, o: filas(env, 'ordenes')[0] }; }

test('un mensaje se guarda, avisa y regresa folio', async () => {
  const env = entorno(), r = await pedir(post('/api/solicitud', buenos), env), j = await r.json();
  assert.equal(r.status, 201); assert.match(j.folio, /^SD-[A-HJKMNP-Z2-9]{8}$/);
  const [f] = filas(env, 'solicitudes'); assert.equal(f.contacto, '525512345678'); assert.equal(f.plan, 'conversion'); assert.ok(f.avisado);
  assert.equal(env.correos.length, 1); assert.match(env.correos[0].text, /wa\.me\/525512345678/);
});
test('el mismo mensaje dos veces no se duplica', async () => {
  const env = entorno(), a = await (await pedir(post('/api/solicitud', buenos), env)).json(), b = await (await pedir(post('/api/solicitud', buenos), env)).json();
  assert.equal(a.folio, b.folio); assert.equal(filas(env, 'solicitudes').length, 1); assert.equal(env.correos.length, 1);
});
test('los datos malos regresan por campo y no se guardan', async () => {
  for (const [d, campo] of [[{ nombre: '' }, 'nombre'], [{ nombre: ['x'] }, 'nombre'], [{ contacto: 'hola' }, 'contacto'], [{ contacto: 'a@b' }, 'contacto'], [{ contacto: '12345' }, 'contacto'], [{ acepto: '' }, 'acepto']]) {
    const env = entorno(), r = await pedir(post('/api/solicitud', { ...buenos, ...d }), env);
    assert.equal(r.status, 422); assert.ok((await r.json()).campos[campo]); assert.equal(filas(env, 'solicitudes').length, 0);
  }
});
test('otro sitio no puede enviar nada', async () => {
  for (const origin of ['https://malo.ejemplo', 'null', '']) for (const ruta of ['/api/solicitud', '/api/pago'])
    assert.equal((await pedir(post(ruta, buenos, { origin }), entorno(conStripe()))).status, 403);
});
test('cuerpos raros o enormes se rechazan sin error interno', async () => {
  const env = entorno();
  assert.equal((await pedir(post('/api/solicitud', '{mal'), env)).status, 400);
  assert.equal((await pedir(post('/api/solicitud', '[]'), env)).status, 400);
  assert.equal((await pedir(post('/api/solicitud', 'null'), env)).status, 400);
  assert.equal((await pedir(post('/api/solicitud', { ...buenos, mensaje: 'x'.repeat(20000) }), env)).status, 413);
  assert.equal((await pedir(post('/api/solicitud', 'x', { 'content-type': 'text/plain' }), entorno())).status, 415);
});
test('inyección de SQL, HTML y saltos de línea quedan como texto', async () => {
  const env = entorno(), malo = "Robert'); DROP TABLE solicitudes;--\r\nBcc: x@x.mx";
  await pedir(post('/api/solicitud', { ...buenos, nombre: malo, mensaje: '<script>alert(1)</script>\u202e' }), env);
  const [f] = filas(env, 'solicitudes'); assert.ok(f.nombre.startsWith("Robert');")); assert.ok(!/[\r\n]/.test(f.nombre)); assert.ok(!f.mensaje.includes('\u202e'));
  assert.ok(!/[\r\n]/.test(env.correos[0].subject)); assert.equal(env.correos[0].html, undefined);
});
test('después de cinco envíos por minuto se pide esperar', async () => {
  const env = entorno(); let r;
  for (let i = 0; i < 6; i++) r = await pedir(post('/api/solicitud', { ...buenos, mensaje: String(i) }), env);
  assert.equal(r.status, 429); assert.equal(filas(env, 'solicitudes').length, 5);
});
test('lo que parece automático se guarda y va en el resumen diario', async () => {
  const env = entorno(); await pedir(post('/api/solicitud', { ...buenos, web: 'http://spam' }), env);
  assert.equal(filas(env, 'solicitudes')[0].dudoso, 1); assert.equal(env.correos.length, 0);
  await tareaDiaria(env); assert.equal(env.correos.length, 1); await tareaDiaria(env); assert.equal(env.correos.length, 1);
});
test('si el correo falla el mensaje no se pierde y se reintenta', async () => {
  const env = entorno({ correoCaido: true }); assert.equal((await pedir(post('/api/solicitud', buenos), env)).status, 201);
  assert.equal(filas(env, 'solicitudes')[0].avisado, null);
  env.CORREO = { async send(m) { env.correos.push(m); } }; await tareaDiaria(env);
  assert.equal(env.correos.length, 1); assert.ok(filas(env, 'solicitudes')[0].avisado);
});
test('funciona sin JavaScript', async () => {
  const h = { 'content-type': 'application/x-www-form-urlencoded' }, env = entorno();
  const r = await pedir(post('/api/solicitud', new URLSearchParams({ nombre: 'Ana', contacto: 'ana@correo.mx', acepto: 'si', plan: 'no-se' }).toString(), h), env);
  assert.equal(r.status, 303); assert.match(r.headers.get('location'), /^\/gracias\/\?folio=SD-/);
  const m = await pedir(post('/api/solicitud', 'nombre=<b>', h), env); assert.equal(m.status, 422); assert.ok(!(await m.text()).includes('<b>'));
});
test('el pago no se ofrece sin llaves ni domicilio', async () => {
  assert.equal((await (await pedir(new Request(`${O}/api/estado`), entorno())).json()).pago, false);
  assert.equal((await pedir(post('/api/pago', buenos), entorno())).status, 503); assert.equal(llamadas.length, 0);
});
test('el precio lo pone el servidor, no el navegador', async () => {
  for (const p of PLANES) {
    llamadas = []; const env = entorno(conStripe()), r = await pedir(post('/api/pago', { ...buenos, plan: p.id, precio: 1, centavos: 1, unit_amount: 1 }), env);
    assert.equal(r.status, 201); const d = llamadas[0].d;
    assert.equal(Number(d['line_items[0][price_data][unit_amount]']), cobroInicial(p) * 100); assert.equal(d['line_items[0][price_data][currency]'], 'mxn');
    assert.equal(d['metadata[sitio]'], 'sistemas-digitales'); assert.ok(d.success_url.startsWith(O)); assert.ok(llamadas[0].o.headers['idempotency-key']);
  }
  const r = await pedir(post('/api/pago', { ...buenos, plan: '__proto__' }), entorno(conStripe())); assert.equal(r.status, 422);
});
test('si Stripe falla se dice y no se filtra el detalle', async () => {
  contesta = () => Response.json({ error: { message: 'sk_test_secreto', type: 'x' } }, { status: 500 });
  const r = await pedir(post('/api/pago', buenos), entorno(conStripe())), t = await r.text(); assert.equal(r.status, 502); assert.ok(!t.includes('secreto'));
});
test('un pago confirmado se marca y avisa una sola vez aunque Stripe repita', async () => {
  const { env, o } = await orden(), c = evento('checkout.session.completed', sesion(o));
  for (let i = 0; i < 3; i++) assert.equal((await avisoStripe(env, c)).status, 200);
  assert.equal(filas(env, 'ordenes')[0].estado, 'pagada'); assert.equal(env.correos.length, 1);
});
test('avisos falsos, viejos o alterados no marcan nada', async () => {
  const { env, o } = await orden(), c = evento('checkout.session.completed', sesion(o));
  for (const f of [null, '', 't=1,v1=aa', firmar(c, 'whsec_otro'), firmar(c, undefined, Math.floor(Date.now() / 1000) - 900), firmar(`${c} `)])
    assert.equal((await avisoStripe(env, c, f ?? '')).status, 400);
  assert.equal(filas(env, 'ordenes')[0].estado, 'abierta');
});
test('importe distinto, otro negocio o pago pendiente no cuentan', async () => {
  const { env, o } = await orden();
  for (const mas of [{ amount_total: 100 }, { currency: 'usd' }, { payment_status: 'unpaid' }, { metadata: { sitio: 'vicente-diablo', folio: o.folio } }])
    await avisoStripe(env, evento('checkout.session.completed', sesion(o, mas)));
  assert.equal(filas(env, 'ordenes')[0].estado, 'abierta'); assert.equal(env.correos.length, 0);
});
test('una devolución completa se anota y no vuelve a quedar pagada', async () => {
  const { env, o } = await orden(); await avisoStripe(env, evento('checkout.session.completed', sesion(o)));
  await avisoStripe(env, evento('charge.refunded', { refunded: true, payment_intent: 'pi_1' })); await avisoStripe(env, evento('checkout.session.completed', sesion(o)));
  assert.equal(filas(env, 'ordenes')[0].estado, 'devuelta');
});
test('la página de gracias confirma con Stripe si el aviso tarda y no enseña datos personales', async () => {
  const { env, o } = await orden(); contesta = () => sesion(o);
  const r = await pedir(new Request(`${O}/api/pago?id=${o.sesion}`), env), j = await r.json();
  assert.deepEqual(j, { pagado: true, plan: 'Conversión', folio: o.folio }); assert.equal(env.correos.length, 1);
  assert.equal((await pedir(new Request(`${O}/api/pago?id=cs_test_otraotraotra`), env)).status, 404);
  assert.equal((await pedir(new Request(`${O}/api/pago?id=../../v1/customers`), env)).status, 404);
});
test('a los doce meses se borran los mensajes y se conservan los pagos', async () => {
  const { env } = await orden(); await pedir(post('/api/solicitud', { ...buenos, mensaje: 'viejo' }), env);
  env.DB.crudo.exec("UPDATE solicitudes SET creado='2020-01-01'; UPDATE ordenes SET creado='2020-01-01', estado='pagada'"); await tareaDiaria(env);
  assert.equal(filas(env, 'solicitudes').length, 0); assert.equal(filas(env, 'ordenes').length, 1); assert.equal(filas(env, 'ordenes')[0].mensaje, '');
});
test('rutas y métodos que no existen', async () => {
  assert.equal((await pedir(new Request(`${O}/api/admin`), entorno())).status, 404);
  const r = await pedir(new Request(`${O}/api/solicitud`), entorno()); assert.equal(r.status, 405); assert.equal(r.headers.get('allow'), 'POST'); assert.equal(r.headers.get('access-control-allow-origin'), null);
});
test('un error inesperado no enseña nada por dentro', async () => {
  const r = await pedir(post('/api/solicitud', buenos), { ...entorno(), DB: { prepare() { throw new Error('contraseña interna'); } } });
  assert.equal(r.status, 500); assert.deepEqual(await r.json(), { error: 'servidor' });
});
test('un correo que no se puede responder no frena los demás avisos', async () => {
  const env = entorno({ correoCaido: true }); for (const n of ['Ana', 'Beto', 'Caro']) await pedir(post('/api/solicitud', { ...buenos, nombre: n, contacto: `${n.toLowerCase()}@correo.mx` }), env);
  env.CORREO = { async send(m) { if (m.replyTo === 'ana@correo.mx') throw new Error('x'); if (/Beto/.test(m.subject)) throw new Error('y'); env.correos.push(m); } }; await tareaDiaria(env);
  assert.deepEqual(env.correos.map(m => m.subject), ['Mensaje de Ana', 'Mensaje de Caro']); assert.equal(env.correos[0].replyTo, undefined); assert.match(env.correos[0].text, /ana@correo\.mx/);
});
test('quien no terminó de pagar aparece una vez en el resumen', async () => {
  const { env } = await orden(); await tareaDiaria(env); assert.equal(env.correos.length, 0);
  env.DB.crudo.exec(`UPDATE ordenes SET creado = '${new Date(Date.now() - 2 * 864e5).toISOString()}'`);
  await tareaDiaria(env); await tareaDiaria(env); assert.equal(env.correos.length, 1); assert.match(env.correos[0].subject, /1 sin terminar de pagar/); assert.match(env.correos[0].text, /Ana Pérez/);
  const [o] = filas(env, 'ordenes'); await avisoStripe(env, evento('checkout.session.completed', sesion(o))); assert.match(env.correos[1].subject, /Pago de/);
});
test('la devolución se anota aunque llegue antes que el pago', async () => {
  const { env, o } = await orden(), cargo = { payment_intent: 'pi_1', amount_refunded: o.centavos, refunded: true, metadata: { sitio: 'sistemas-digitales', folio: o.folio } };
  await avisoStripe(env, evento('charge.refunded', { ...cargo, metadata: { sitio: 'vicente-diablo', folio: o.folio } })); assert.equal(filas(env, 'ordenes')[0].estado, 'abierta');
  await avisoStripe(env, evento('charge.refunded', cargo)); await avisoStripe(env, evento('checkout.session.completed', sesion(o)));
  assert.equal(filas(env, 'ordenes')[0].estado, 'devuelta'); assert.equal(env.correos.length, 0);
});
test('una devolución parcial guarda su importe y la orden sigue pagada', async () => {
  const { env, o } = await orden(); await avisoStripe(env, evento('checkout.session.completed', sesion(o)));
  for (const n of [500000, 200000]) await avisoStripe(env, evento('charge.refunded', { payment_intent: 'pi_1', amount_refunded: n, refunded: false }));
  const [f] = filas(env, 'ordenes'); assert.equal(f.estado, 'pagada'); assert.equal(f.devuelto, 500000);
});
test('corregir un dato y volver a mandar no pierde la corrección', async () => {
  const env = entorno(); await pedir(post('/api/solicitud', { ...buenos, negocio: '' }), env); await pedir(post('/api/solicitud', buenos), env);
  assert.deepEqual(filas(env, 'solicitudes').map(f => f.negocio), ['', 'Panadería']);
});
test('una lluvia de mensajes desde muchas direcciones no llena el correo ni la base', async () => {
  const env = entorno(); let r;
  for (let i = 0; i < 302; i++) r = await pedir(post('/api/solicitud', { ...buenos, mensaje: String(i) }, { 'cf-connecting-ip': `10.0.${i >> 8}.${i & 255}` }), env);
  assert.equal(r.status, 429); assert.equal(filas(env, 'solicitudes').length, 300); assert.equal(env.correos.length, 30);
});
test('en IPv6 cuenta la red completa y no cada dirección', async () => {
  const env = entorno(); let r;
  for (let i = 1; i < 7; i++) r = await pedir(post('/api/solicitud', { ...buenos, mensaje: String(i) }, { 'cf-connecting-ip': `2806:10a6:0:1::${i}` }), env);
  assert.equal(r.status, 429);
  assert.equal(red('2806:10a6::1'), '2806:10a6:0:0'); assert.equal(red('2806:010A:0:1:2:3:4:5'), '2806:10a:0:1'); assert.equal(red('::ffff:1.2.3.4'), '1.2.3.4'); assert.equal(red('1.2.3.4'), '1.2.3.4');
});
test('los correos raros se revisan antes de guardarlos', () => {
  for (const c of ['ana@correo.mx', 'a.b+c@sub.correo.com.mx', 'josé@correo.mx']) assert.ok(esCorreo(c), c);
  for (const c of ['ana@correo.com)', '(ana@correo.com', 'ana@correo..com', 'ana@-correo.com', 'ana@correo', 'ana:x@correo.com', '.ana@correo.com']) assert.ok(!esCorreo(c), c);
});
test('la copia de prueba no cobra con una llave real', async () => {
  const { cobra } = await import('../servidor/index.mjs'), e = conStripe();
  assert.equal(cobra(e), true); assert.equal(cobra({ ...e, STRIPE_SECRET_KEY: 'rk_test_x' }), true);
  for (const k of ['sk_live_x', 'rk_live_x', '']) assert.equal(cobra({ ...e, STRIPE_SECRET_KEY: k }), CONFIG.domicilio && CONFIG.aparte && k ? true : false, k);
});
test('el cargo lleva el nombre del negocio en el estado de cuenta', async () => {
  const { abrirPago } = await import('../servidor/stripe.mjs'), previo = globalThis.fetch; let mandado = '';
  globalThis.fetch = async (u, o) => { mandado = String(o.body); return new Response('{"id":"cs_test_123456789","url":"https://x"}'); };
  try { await abrirPago({ STRIPE_SECRET_KEY: 'sk_test_x' }, O, { centavos: 790000, folio: 'A1', correo: '' }, { id: 'presencia', nombre: 'Presencia', plazo: 'x', anticipo: 100 }); } finally { globalThis.fetch = previo; }
  const s = new URLSearchParams(mandado).get('payment_intent_data[statement_descriptor_suffix]'); assert.equal(s, 'SISTEMASDG'); assert.ok(s.length <= 10);
});
