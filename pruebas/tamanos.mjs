// Mide la página en cientos de pantallas: anchos, teléfonos acostados, letra agrandada, zoom y cada estado abierto.
// Uso: npm run tamanos   (o node pruebas/tamanos.mjs https://la-pagina.mx/). Tarda cerca de un minuto.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
const { chromium } = createRequire('/')('playwright');

// Corre dentro de la página y devuelve lo que se ve mal en el tamaño actual.
const medir = () => {
  const W = document.documentElement.clientWidth, H = innerHeight, f = [];
  const nom = e => { const t = (e.innerText || e.getAttribute('aria-label') || e.name || e.alt || '').trim().replace(/\s+/g, ' ').slice(0, 34); return `${e.tagName.toLowerCase()}${e.id ? '#' + e.id : e.className && typeof e.className === 'string' ? '.' + e.className.split(' ')[0] : ''}${t ? ` «${t}»` : ''}`; };
  const ver = e => e.checkVisibility ? e.checkVisibility({ visibilityProperty: true, opacityProperty: true, contentVisibilityAuto: true }) : e.offsetParent !== null;
  const fuera = e => e.closest('.trampa,.saltar,[aria-hidden=true],#lienzo');
  const todos = [...document.querySelectorAll('body *')].filter(e => !fuera(e) && ver(e) && e.getBoundingClientRect().width > 0);
  const de = document.documentElement;
  if (de.scrollWidth > W + 0.5 || document.body.scrollWidth > W + 0.5) f.push(['desborde', `la página mide ${Math.max(de.scrollWidth, document.body.scrollWidth)} en ${W}`]);
  const M = parseFloat(getComputedStyle(document.querySelector('.barra')).paddingLeft);
  for (const e of todos) {
    const r = e.getBoundingClientRect(), c = getComputedStyle(e);
    if ((r.left < -0.6 || r.right > W + 0.6) && !e.matches('.ancla,.ancla *')) f.push(['sale', nom(e) + ` ${r.left.toFixed(0)}..${r.right.toFixed(0)}`]);
    else if ((r.left < M - 4 || r.right > W - M + 1.5) && !e.matches('header,main,section,footer,.ancla,.ancla *,.marca,.marca img')) f.push(['margen', nom(e) + ` ${r.left.toFixed(1)}..${r.right.toFixed(1)} margen ${M.toFixed(1)}`]);
    if (!e.matches("input,textarea,path,svg,html,body,.marca,.marca *") && c.display !== 'inline' && e.scrollWidth > e.clientWidth + 3.5 && e.clientWidth > 0) f.push(['recorte', `${nom(e)} ${e.scrollWidth}>${e.clientWidth}`]);
  }
  // Texto encimado o que se sale de su caja
  const lineas = e => { const g = document.createRange(); g.selectNodeContents(e); const y = []; for (const r of g.getClientRects()) if (r.width > 1 && !y.some(v => Math.abs(v.m - (r.top + r.height / 2)) < r.height * .5)) y.push({ m: r.top + r.height / 2, l: r.left, r: r.right }); return y.length; };
  const hojas = todos.filter(e => [...e.childNodes].some(n => n.nodeType === 3 && n.data.trim()) && getComputedStyle(e).position !== 'fixed' && !e.closest('.barra'));
  const cajas = hojas.filter(e => !hojas.some(o => o !== e && o.contains(e))).map(e => { const g = document.createRange(); g.selectNodeContents(e); return [e, g.getBoundingClientRect()]; }).filter(x => x[1].width);
  for (let i = 0; i < cajas.length; i++) for (let j = i + 1; j < cajas.length; j++) { const [a, r] = cajas[i], [b, s] = cajas[j]; const x = Math.min(r.right, s.right) - Math.max(r.left, s.left), y = Math.min(r.bottom, s.bottom) - Math.max(r.top, s.top); if (x > 1.5 && y > 3.5) f.push(['encima', `${nom(a)} con ${nom(b)} ${x.toFixed(0)}×${y.toFixed(0)}`]); }
  for (const e of todos.filter(e => e.matches('.boton,.opciones span,nav a,.precio,.marca span,summary h3'))) { const n = lineas(e), max = e.matches('.duda h3') ? 9 : e.matches('.opciones span,.botones .boton') && window.__letra ? 2 : 1; if (n > max) f.push(['parte', `${nom(e)} en ${n} renglones`]); const r = e.getBoundingClientRect(); if (e.matches('.boton,.opciones span')) { const g = document.createRange(); g.selectNodeContents(e); const t = g.getBoundingClientRect(); if (t.width > r.width - 10) f.push(['apretado', `${nom(e)} texto ${t.width.toFixed(0)} en ${r.width.toFixed(0)}`]); } }
  // Toque y letra
  for (const e of todos.filter(e => e.matches('a,button,input,textarea,summary,label.acepto'))) { if (e.matches('input[type=radio],input[type=checkbox]') || (e.matches('p a,label a,li a') && getComputedStyle(e).display === 'inline')) continue; const r = e.getBoundingClientRect(); if (r.height < 43.5 || r.width < 43.5) f.push(['toque', `${nom(e)} ${r.width.toFixed(0)}×${r.height.toFixed(0)}`]); }
  for (const e of hojas) { const s = parseFloat(getComputedStyle(e).fontSize); if (s < 14.9) f.push(['letra', `${nom(e)} ${s}`]); }
  for (const e of todos.filter(e => e.matches('input[type=text],textarea'))) if (parseFloat(getComputedStyle(e).fontSize) < 16) f.push(['zoom-ios', nom(e)]);
  // Los huecos del dibujo
  for (const a of document.querySelectorAll('.ancla')) { const r = a.getBoundingClientRect(); if (r.height < 100 || r.width < 120) f.push(['dibujo', `${a.dataset.ancla} ${r.width.toFixed(0)}×${r.height.toFixed(0)}`]); }
  const g = document.querySelector('.portada'); if (g && !window.__letra) { const b = g.querySelector('.boton').getBoundingClientRect(); const y = b.bottom + scrollY; if (y > H && !(W < 640 && H < 553)) f.push(['portada', `el botón Ver planes acaba en ${y.toFixed(0)} y la pantalla mide ${H}`]); }
  const dentro = document.querySelector('.barra').getBoundingClientRect(); const na = [...document.querySelectorAll('nav a')].filter(ver).map(a => a.getBoundingClientRect()); for (let i = 1; i < na.length; i++) if (Math.abs(na[i].top - na[i - 1].top) < 9 && na[i].left - na[i - 1].right < 12) f.push(['menu', `solo ${(na[i].left - na[i - 1].right).toFixed(0)} px entre enlaces`]); const mk = document.querySelector('.marca').getBoundingClientRect(); if (na[0].left - mk.right < 12) f.push(['menu', `marca y menú a ${(na[0].left - mk.right).toFixed(0)} px`]);
  return f.map(x => x.join(' '));
};

const TIPOS = { html: 'text/html', css: 'text/css', js: 'text/javascript', woff2: 'font/woff2', webp: 'image/webp', svg: 'image/svg+xml', png: 'image/png' };
let sitio = process.argv[2], srv;
if (!sitio) {
  srv = createServer(async (q, r) => { let u = new URL(q.url, 'http://x').pathname; if (u.endsWith('/')) u += 'index.html'; try { const d = await readFile(new URL(`../publico${u}`, import.meta.url)); r.setHeader('content-type', TIPOS[u.split('.').pop()] || 'application/octet-stream'); r.end(d); } catch { r.statusCode = 404; r.end(); } }).listen(0);
  sitio = `http://localhost:${srv.address().port}/`;
}
const ESTADOS = {
  inicial: () => {},
  sistema: () => { const p = document.querySelectorAll('.plan')[2]; p.open = true; p.querySelector('.alcance').open = true; document.querySelectorAll('.duda')[3].open = true; },
  fallas: () => { document.querySelectorAll('.plan')[1].open = true; document.querySelector('#enviar').click(); const b = document.querySelector('#buscar'); b.duda.value = 'cuánto cuesta'; b.requestSubmit(); },
  pago: () => { document.querySelector('[data-plan=conversion]').click(); for (const i of ['pagar', 'nota-pago']) document.getElementById(i).hidden = false; },
  recibido: () => { document.querySelector('#forma').hidden = true; document.querySelector('#recibido').hidden = false; document.querySelector('#folio').textContent = 'SD-VPKK2D6M'; },
};
const b = await chromium.launch(), malas = new Map(); let n = 0;
async function abrir(ruta, w, h) {
  const p = await b.newPage({ viewport: { width: w, height: h }, reducedMotion: 'reduce', bypassCSP: true });
  await p.route('**/trazo.js', r => r.abort()); await p.route('**/api/**', r => r.fulfill({ json: { pago: false } }));
  await p.goto(sitio.replace(/\/$/, '') + ruta); await p.evaluate(() => document.fonts.ready); return p;
}
const ver = async (p, donde) => { n++; for (const f of await p.evaluate(medir)) { const k = f.replace(/-?\d+(\.\d+)?/g, '#'); malas.set(k, [...(malas.get(k) || [f]), donde]); } };
async function barrer(ruta, estado, alto, de, a, paso) {
  const p = await abrir(ruta, de, alto); if (estado) { await p.evaluate(ESTADOS[estado]); await p.waitForTimeout(200); }
  for (let w = de; w <= a; w += paso) { await p.setViewportSize({ width: w, height: alto }); await ver(p, `${w}×${alto}${estado ? ` ${estado}` : ` ${ruta}`}`); } await p.close();
}
async function letra(w, h, por) {
  const p = await abrir('/', w, h); if (por) await p.addStyleTag({ content: `html{font-size:${por}%!important}` });
  await p.evaluate(() => { window.__letra = 1; document.querySelectorAll('.plan')[2].open = true; document.querySelector('#enviar').click(); }); await p.waitForTimeout(200); await ver(p, `${w}×${h} letra ${por || 100} %`); await p.close();
}
const T = [[320, 480], [320, 568], [360, 640], [375, 553], [375, 667], [390, 664], [390, 844], [430, 932], [344, 882], [673, 841], [640, 360], [667, 375], [740, 360], [844, 390], [915, 412], [956, 440], [744, 1133], [768, 1024], [820, 1180], [1024, 1366], [1024, 600], [1280, 600], [1366, 768], [1536, 730], [1920, 1080], [2560, 1440], [3440, 1440]];
const tareas = [
  ...Object.keys(ESTADOS).flatMap(e => [() => barrer('/', e, 800, 300, 860, 7), () => barrer('/', e, 800, 867, 1500, 15)]),
  () => barrer('/', 'inicial', 390, 640, 1200, 10), () => barrer('/', 'inicial', 1000, 1500, 3900, 80),
  ...['/condiciones/', '/privacidad/', '/gracias/', '/404.html'].map(r => () => barrer(r, '', 700, 300, 1500, 25)),
  async () => { const p = await abrir('/', 390, 844); for (const [w, h] of T) { await p.setViewportSize({ width: w, height: h }); await ver(p, `${w}×${h}`); } await p.close(); },
  ...[[320, 640], [360, 740], [390, 844], [768, 1024], [844, 390], [1440, 900]].flatMap(([w, h]) => [130, 160, 200].map(l => () => letra(w, h, l))),
  ...[1.25, 1.5, 2, 3, 4].map(z => () => letra(Math.round(1280 / z), Math.round(1024 / z), 0)),
];
await Promise.all([0, 1, 2, 3].map(async () => { while (tareas.length) await tareas.shift()(); }));
await b.close(); srv?.close();
for (const [, [f, ...d]] of malas) console.log(` ✗ ${f}   en ${d.slice(0, 5).join(', ')}${d.length > 5 ? ` y ${d.length - 5} más` : ''}`);
console.log(malas.size ? `${malas.size} por arreglar en ${n} pantallas.` : ` ✓ ${n} pantallas medidas, ninguna falla.`);
process.exitCode = malas.size ? 1 : 0;
