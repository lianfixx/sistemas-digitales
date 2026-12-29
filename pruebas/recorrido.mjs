// Recorre la página como cliente, con el servidor real de Cloudflare en local y un Stripe simulado.
// Uso: node pruebas/recorrido.mjs   (antes, npm run armar)
import { spawn, execFileSync } from 'node:child_process';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import assert from 'node:assert/strict';
import { firmar } from './apoyo.mjs';
import { planPorId, cobroInicial, pesos } from '../fuente/planes.mjs';
const SISTEMA = cobroInicial(planPorId('sistema'));
const { chromium } = createRequire('/')('playwright');
const dir = mkdtempSync(join(tmpdir(), 'sd-')), P = 8799, S = 8798, base = `http://localhost:${P}`, sesiones = {};
const falso = createServer((q, r) => { let c = ''; q.on('data', d => { c += d; }).on('end', () => {
  r.setHeader('content-type', 'application/json');
  if (q.method === 'POST') { const d = new URLSearchParams(c), id = `cs_test_${String(Object.keys(sesiones).length + 1).padStart(12, 'a')}`; sesiones[id] = { id, url: `https://checkout.stripe.com/c/pay/${id}`, payment_status: 'unpaid', amount_total: +d.get('line_items[0][price_data][unit_amount]'), currency: 'mxn', payment_intent: `pi_${id}`, metadata: { sitio: d.get('metadata[sitio]'), folio: d.get('metadata[folio]') } }; return r.end(JSON.stringify(sesiones[id])); }
  const s = sesiones[q.url.split('/').pop()]; r.statusCode = s ? 200 : 404; r.end(JSON.stringify(s || { error: {} })); }); }).listen(S);
execFileSync('npx', ['wrangler', 'd1', 'migrations', 'apply', 'DB', '--local', '--persist-to', dir], { stdio: 'ignore', env: { ...process.env, CI: '1' } });
const w = spawn('npx', ['wrangler', 'dev', '--port', P, '--persist-to', dir, '--inspector-port', '0', '--var', 'STRIPE_SECRET_KEY:sk_test_simulada', '--var', 'STRIPE_WEBHOOK_SECRET:whsec_simulado', '--var', 'DOMICILIO_PRUEBA:1', '--var', `STRIPE_URL:http://localhost:${S}`], { detached: true, stdio: 'ignore', env: { ...process.env, CI: '1' } });
let b; const hecho = t => console.log(` ✓ ${t}`);
try {
  for (let i = 0; i < 80; i++) { if (await fetch(`${base}/api/estado`).then(r => r.ok, () => false)) break; await new Promise(r => setTimeout(r, 250)); }
  assert.deepEqual(await (await fetch(`${base}/api/estado`)).json(), { pago: true });
  b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  const c = await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' }), p = await c.newPage(), quejas = [];
  p.on('pageerror', e => quejas.push(e.message)); p.on('console', m => m.type() === 'error' && !/422|502/.test(m.text()) && quejas.push(m.text()));
  await p.route('https://checkout.stripe.com/**', r => r.fulfill({ contentType: 'text/html', body: '<h1>Stripe</h1>' }));
  await p.goto(`${base}/?de=youtube`); await p.waitForSelector('.con-3d');
  for (const n of ['Conversión', 'Sistema', 'Presencia']) { await p.locator('.plan>summary', { hasText: n }).click(); assert.equal(await p.locator('.plan[open]').count(), 1); assert.ok(await p.locator('.plan[open] h3', { hasText: n }).isVisible()); }
  hecho('los tres planes abren y cierran el anterior');
  await p.locator('.plan>summary', { hasText: 'Conversión' }).click(); await p.locator('.plan[open] >> text=Ver todo lo que incluye').click(); await p.locator('.plan[open] .boton', { hasText: 'Tengo dudas' }).click(); await p.waitForTimeout(200);
  assert.equal(await p.locator('input[name=plan]:checked').inputValue(), 'conversion'); assert.equal(await p.evaluate(() => document.activeElement.id), 'mensaje'); hecho('Tengo dudas lleva al mensaje con el plan marcado');
  await p.fill('#duda', 'cuánto se tardan'); await p.click('#buscar button'); assert.match(await p.innerText('#respuesta'), /7 a 10 días/); await p.fill('#duda', 'capital de Francia'); await p.keyboard.press('Enter'); await p.click('#respuesta a'); await p.waitForTimeout(100); assert.equal(await p.inputValue('#mensaje'), 'capital de Francia'); hecho('el buscador contesta y, si no sabe, pasa la pregunta al mensaje');
  await p.click('#enviar'); assert.equal(await p.locator('.falla').count(), 3); assert.equal(await p.evaluate(() => document.activeElement.id), 'nombre'); hecho('sin datos marca los tres campos que faltan');
  await p.fill('#nombre', 'Ana Pérez'); await p.fill('#contacto-dato', '123'); await p.check('#acepto'); await p.click('#enviar'); await p.waitForSelector('#falla-contacto'); hecho('un teléfono mal escrito se explica en su campo');
  await p.fill('#contacto-dato', '55 1234 5678'); await p.click('#enviar'); await p.waitForSelector('#recibido:not([hidden])'); const f = await p.innerText('#folio'); assert.match(f, /^SD-/); hecho(`el mensaje se manda y da folio`);
  await p.click('#otra'); assert.ok(await p.isVisible('#nombre'));
  assert.ok(await p.isHidden('#pagar')); await p.fill('#nombre', 'Con Enter'); await p.fill('#contacto-dato', '55 8765 4321'); await p.check('#acepto'); await p.press('#contacto-dato', 'Enter'); await p.waitForSelector('#recibido:not([hidden])'); hecho('la tecla Enter también manda el mensaje'); await p.click('#otra');
  await p.locator('.plan:not([open])>summary', { hasText: 'Sistema' }).click(); await p.locator('.plan[open] .boton', { hasText: 'Contratar' }).click(); assert.ok((await p.innerText('#nota-pago')).includes(pesos(SISTEMA)));
  await p.fill('#nombre', 'Ana Pérez'); await p.fill('#contacto-dato', 'ana@correo.mx'); await p.check('#acepto'); await p.waitForTimeout(1600); await p.click('#pagar'); await p.waitForURL(/checkout\.stripe\.com/); const [id, s] = Object.entries(sesiones)[0]; assert.equal(s.amount_total, SISTEMA * 100); hecho(`Contratar abre Stripe con ${pesos(SISTEMA)}`);
  await p.goBack(); await p.waitForTimeout(300); assert.ok(await p.isEnabled('#pagar')); hecho('al regresar de Stripe los botones siguen vivos');
  await p.goto(`${base}/gracias/?pago=${id}`); await p.waitForSelector('text=todavía no aparece'); s.payment_status = 'paid';
  const ev = JSON.stringify({ type: 'checkout.session.completed', data: { object: s } });
  assert.equal((await fetch(`${base}/api/webhook`, { method: 'POST', body: ev, headers: { 'stripe-signature': 't=1,v1=00' } })).status, 400); assert.equal((await fetch(`${base}/api/webhook`, { method: 'POST', body: ev, headers: { 'stripe-signature': firmar(ev) } })).status, 200);
  await p.route('**/api/pago?id=*', r => r.fulfill({ status: 502, contentType: 'application/json', body: '{"error":"pago"}' })); await p.reload(); await p.waitForSelector('text=No pude confirmar tu pago'); await p.unroute('**/api/pago?id=*'); hecho('si Stripe no contesta no se dice que falta el pago');
  await p.reload(); await p.waitForSelector('text=Tu pago quedó hecho'); hecho('el pago firmado se confirma y uno falso se rechaza');
  const m = await (await b.newContext({ javaScriptEnabled: false, reducedMotion: 'reduce' })).newPage(); m.setDefaultTimeout(8000); await m.goto(base); await m.fill('#nombre', 'Luis'); await m.fill('#contacto-dato', 'luis@correo.mx'); await m.check('#acepto'); await m.click('#enviar'); assert.match(m.url(), /\/gracias\/\?folio=SD-/); hecho('sin JavaScript el formulario también llega');
  let ult; for (let i = 0; i < 7; i++) ult = await fetch(`${base}/api/solicitud`, { method: 'POST', headers: { origin: base, 'content-type': 'application/json' }, body: '{}' }); assert.equal(ult.status, 429); hecho('una ráfaga de envíos se frena');
  assert.deepEqual(quejas, []); hecho('ningún error en la consola en todo el recorrido');
} catch (e) { console.error(' ✗', e.message); process.exitCode = 1; } finally { await b?.close(); falso.close(); try { process.kill(-w.pid); } catch { /* ya terminó */ } }
process.exit();
