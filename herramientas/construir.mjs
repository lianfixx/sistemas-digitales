// Arma la carpeta publico/ a partir de fuente/. Uso: npm run armar
import { build, transform } from 'esbuild';
import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { paginas, respuestas } from '../fuente/paginas.mjs';
import { CONFIG } from '../fuente/config.mjs';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..'), F = join(raiz, 'fuente'), P = join(raiz, 'publico');
const escribir = async (ruta, texto) => { await mkdir(dirname(join(P, ruta)), { recursive: true }); await writeFile(join(P, ruta), texto); };

await rm(P, { recursive: true, force: true });
await cp(join(F, 'estatico'), P, { recursive: true });
await writeFile(join(F, 'respuestas.gen.js'), `// Lo escribe herramientas/construir.mjs a partir de preguntas.mjs y planes.mjs.\nexport const respuestas = ${JSON.stringify(respuestas)};\n`);
const js = { bundle: true, minify: true, format: 'esm', target: ['es2022', 'safari16.4'], charset: 'utf8', legalComments: 'none', outdir: P, logLevel: 'warning' };
await build({ ...js, entryPoints: [join(F, 'js/sitio.js')], external: ['/trazo.js'] });
await build({ ...js, entryPoints: [join(F, 'js/trazo.js')], legalComments: 'eof' });
await escribir('sitio.css', (await transform(await readFile(join(F, 'css/sitio.css'), 'utf8'), { loader: 'css', minify: true, target: ['safari16.4', 'chrome111', 'firefox113'] })).code);
for (const [ruta, html] of Object.entries(paginas())) await escribir(ruta, html);

const csp = ["default-src 'none'", "script-src 'self'", "style-src 'self'", "img-src 'self' data:", "font-src 'self'", "connect-src 'self'", "form-action 'self'", "base-uri 'none'", "frame-ancestors 'none'"].join('; ');
await escribir('_headers', `/*
  Content-Security-Policy: ${csp}
  Strict-Transport-Security: max-age=31536000
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()
  Cross-Origin-Opener-Policy: same-origin
  Cross-Origin-Resource-Policy: same-origin
/img/compartir.jpg
  ! Cross-Origin-Resource-Policy
/fuentes/*
  Cache-Control: public, max-age=31536000, immutable
`);
if (CONFIG.dominio) {
  await escribir('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${CONFIG.dominio}/sitemap.xml\n`);
  await escribir('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['/', '/condiciones/', '/privacidad/'].map(r => `<url><loc>${CONFIG.dominio}${r}</loc></url>`).join('')}</urlset>\n`);
} else await escribir('robots.txt', 'User-agent: *\nDisallow: /\n');
console.log('Listo en publico/');
