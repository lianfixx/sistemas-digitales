// Mete publico/ en un módulo para la copia de prueba (servidor/prueba.mjs). Respeta las reglas de publico/_headers.
import { createHash } from 'node:crypto';
import { readFile, readdir, writeFile } from 'node:fs/promises';
const P = new URL('../publico/', import.meta.url);
const TIPOS = { html: 'text/html; charset=utf-8', css: 'text/css; charset=utf-8', js: 'text/javascript; charset=utf-8', txt: 'text/plain; charset=utf-8', xml: 'application/xml; charset=utf-8', svg: 'image/svg+xml', webp: 'image/webp', png: 'image/png', jpg: 'image/jpeg', woff2: 'font/woff2' };
const reglas = []; let r;
for (const l of (await readFile(new URL('_headers', P), 'utf8')).split('\n').filter(Boolean)) {
  if (!l.startsWith(' ')) reglas.push(r = { ruta: l, pone: [], quita: [] });
  else if (l.trim().startsWith('! ')) r.quita.push(l.trim().slice(2).toLowerCase());
  else { const i = l.indexOf(':'); r.pone.push([l.slice(0, i).trim().toLowerCase(), l.slice(i + 1).trim()]); }
}
const archivos = {};
for (const e of await readdir(P, { recursive: true, withFileTypes: true })) {
  if (!e.isFile() || e.name === '_headers') continue;
  const ruta = `${e.parentPath}/${e.name}`.replace(/\/+/g, '/').slice(P.pathname.length - 1), tipo = TIPOS[e.name.split('.').pop()];
  if (!tipo) throw new Error(`Tipo desconocido ${ruta}`);
  const b = await readFile(new URL(`.${ruta}`, P)), c = { 'cache-control': 'public, max-age=0, must-revalidate' };
  for (const { ruta: q, pone, quita } of reglas) if (q.endsWith('*') ? ruta.startsWith(q.slice(0, -1)) : q === ruta) { for (const h of quita) delete c[h]; for (const [k, v] of pone) c[k] = v; }
  const texto = /^text|xml/.test(tipo);
  archivos[ruta] = { texto, cuerpo: b.toString(texto ? 'utf8' : 'base64'), cabeceras: { ...c, 'content-type': tipo, etag: `"${createHash('sha256').update(b).digest('hex').slice(0, 24)}"` } };
}
await writeFile(new URL('../servidor/archivos.gen.mjs', import.meta.url), `// Lo escribe herramientas/incrustar.mjs\nexport const ARCHIVOS = ${JSON.stringify(archivos)};\n`);
console.log(`${Object.keys(archivos).length} archivos dentro del servidor de prueba`);
