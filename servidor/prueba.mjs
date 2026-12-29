// Copia de prueba. Usa el mismo servidor y sirve además los archivos, siempre fuera de buscadores.
import servidor from './index.mjs';
import { ARCHIVOS } from './archivos.gen.mjs';

const bytes = t => Uint8Array.from(atob(t), c => c.charCodeAt(0));
function archivo(request) {
  if (!['GET', 'HEAD'].includes(request.method)) return new Response(null, { status: 405, headers: { allow: 'GET, HEAD' } });
  const u = new URL(request.url), hay = r => Object.hasOwn(ARCHIVOS, r);
  if (!u.pathname.endsWith('/') && hay(`${u.pathname}/index.html`)) return new Response(null, { status: 307, headers: { location: `${u.pathname}/${u.search}` } });
  const ruta = u.pathname.endsWith('/') ? `${u.pathname}index.html` : u.pathname, esta = hay(ruta) && !(ruta.endsWith('.html') && ruta === u.pathname), a = ARCHIVOS[esta ? ruta : '/404.html'];
  const cabeceras = { ...a.cabeceras, 'x-robots-tag': 'noindex, nofollow' };
  if (esta && (request.headers.get('if-none-match') || '').replace(/W\//g, '').split(/,\s*/).includes(a.cabeceras.etag)) return new Response(null, { status: 304, headers: cabeceras });
  return new Response(request.method === 'HEAD' ? null : a.texto ? a.cuerpo : bytes(a.cuerpo), { status: esta ? 200 : 404, headers: cabeceras });
}
export default {
  fetch(request, env, ctx) {
    const u = new URL(request.url);
    if (u.protocol === 'http:' && u.hostname.endsWith('.workers.dev')) { u.protocol = 'https:'; return Response.redirect(u, 308); }
    return u.pathname.startsWith('/api/') ? servidor.fetch(request, env, ctx) : archivo(request);
  },
  scheduled: servidor.scheduled,
};
