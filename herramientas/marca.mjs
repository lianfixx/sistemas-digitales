// Saca las imágenes de marca del mismo dibujo 3D que usa la página. Uso: node herramientas/marca.mjs
// Escribe en fuente/estatico/img. Requiere Playwright y haber corrido antes `npm run armar`.
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
const { chromium } = createRequire('/')('playwright');
const P = new URL('../publico/', import.meta.url), I = new URL('../fuente/estatico/img/', import.meta.url);
const tipos = { js: 'text/javascript', woff2: 'font/woff2' };
const html = `<!DOCTYPE html><style>@font-face{font-family:D;src:url(/fuentes/dm-sans-latin.woff2);font-weight:300 600}html,body{margin:0;background:transparent}canvas{position:absolute;height:100vh;max-width:none}canvas.suelto{position:fixed}#a{position:absolute}</style><div id="a"></div>`;
const s = createServer(async (q, r) => {
  const u = q.url.slice(1); if (!u) { r.setHeader('content-type', 'text/html'); return r.end(html); }
  try { r.setHeader('content-type', tipos[u.split('.').pop()] || 'application/octet-stream'); r.end(await readFile(new URL(u, P))); } catch { r.statusCode = 404; r.end(); }
}).listen(0);
const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
async function foto(archivo, w, h, caja, { escala = 1, fondo = '', texto = '' } = {}) {
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: escala });
  await p.goto(`http://localhost:${s.address().port}/`);
  await p.evaluate(async ([c, fondo, texto]) => {
    if (fondo) document.body.style.background = fondo;
    const a = document.getElementById('a'); Object.assign(a.style, { left: c[0] + 'px', top: c[1] + 'px', width: c[2] + 'px', height: c[3] + 'px' });
    if (texto) { const t = document.createElement('p'); t.textContent = texto; t.style.cssText = 'position:absolute;left:0;right:0;bottom:64px;margin:0;text-align:center;font:500 40px D;letter-spacing:-.035em;color:#111'; document.body.append(t); await document.fonts.load('500 40px D'); }
    const l = document.createElement('canvas'); document.body.append(l);
    const { iniciar } = await import('/trazo.js');
    iniciar({ lienzo: l, anclas: [a], color: '#1c1c1c', quieto: true });
  }, [caja, fondo, texto]);
  await p.waitForTimeout(900);
  await p.screenshot({ path: new URL(archivo, I).pathname, omitBackground: !fondo, type: archivo.endsWith('.jpg') ? 'jpeg' : 'png', ...(archivo.endsWith('.jpg') && { quality: 88 }) });
  await p.close();
}
await foto('sd-3d.png', 1200, 800, [0, 0, 1200, 800]);
await foto('sd.png', 66, 44, [0, 0, 66, 44], { escala: 4 });
await foto('icono-180.png', 180, 180, [10, 36, 160, 107], { fondo: '#fff' });
await foto('compartir.jpg', 1200, 630, [210, 20, 780, 500], { fondo: '#fff', texto: 'Páginas web para negocios en México' });
await b.close(); s.close();
