// Prepara en vista-previa/ una copia privada para que Emi la vea en su teléfono antes de publicar.
// Usa rutas relativas y no manda mensajes ni cobra. Uso: npm run armar && node herramientas/vista-previa.mjs
import { cp, readFile, rm, writeFile, mkdir } from 'node:fs/promises';
const P = new URL('../publico/', import.meta.url), V = new URL('../vista-previa/', import.meta.url);
const leer = r => readFile(new URL(r, P), 'utf8'), poner = (r, t) => writeFile(new URL(r, V), t);
const relativo = h => h.replace(/srcset="[^"]*"/g, s => s.replaceAll('/img/', 'img/')).replace(/(href|src)="\/(img|fuentes|sitio)/g, '$1="$2').replace(/href="\/(condiciones|privacidad)\/"/g, 'href="$1.html" data-hoja').replace(/href="\/(#[\w-]*)?"/g, (_, a) => `href="${a || '#inicio'}"`);
await rm(V, { recursive: true, force: true }); await mkdir(V, { recursive: true });
for (const d of ['img', 'fuentes']) await cp(new URL(d, P), new URL(d, V), { recursive: true });
await poner('sitio.css', `${(await leer('sitio.css')).replaceAll('/fuentes/', 'fuentes/')}
dialog{border:0;padding:0;width:100%;max-width:none;height:100%;max-height:none;background:#fff;color:#111}dialog .texto{padding:32px var(--margen) 96px}dialog button{position:fixed;right:var(--margen);bottom:24px;z-index:2}`);
await poner('trazo.js', await leer('trazo.js'));
const js = await leer('sitio.js'), aviso = 'No se pudo enviar. Lo que escribiste sigue aquí, intenta de nuevo.'; if (!js.includes(aviso)) throw new Error('Cambió el aviso de error');
await poner('sitio.js', js.replaceAll('/trazo.js', './trazo.js').replace(aviso, 'Esta es la vista previa y no manda ni cobra nada. En la página publicada, aquí sale el folio o se abre Stripe.'));
await poner('previa.js', `// Solo para la vista previa: enseña los dos botones de pago y abre condiciones y privacidad encima de la página.
const real = window.fetch;
window.fetch = (u, o) => String(u).startsWith('/api/') ? Promise.resolve(new Response(JSON.stringify(u === '/api/estado' ? { pago: true } : {}), { status: u === '/api/estado' ? 200 : 503 })) : real(u, o);
document.addEventListener('click', async e => {
  const a = e.target.closest('[data-hoja]'); if (!a) return; e.preventDefault();
  const h = new DOMParser().parseFromString(await (await real(a.getAttribute('href'))).text(), 'text/html'), d = document.createElement('dialog'), b = document.createElement('button'), m = document.createElement('main');
  b.className = 'boton'; b.textContent = 'Cerrar'; b.onclick = () => d.close(); m.append(h.querySelector('main>section')); d.append(b, m); d.onclose = () => d.remove(); d.addEventListener('click', x => { if (x.target.closest('a')) d.close(); });
  document.body.append(d); d.showModal(); d.scrollTop = 0;
});
`);
const busca = '<meta name="claude:search" content="Vista previa de la página de Sistemas Digitales, que vende páginas web para negocios en México en tres planes con precio. En blanco y negro, con las letras SD hechas de dos cables trenzados en 3D que se vuelven a dibujar en cada sección. Se puede abrir cada plan, hacer preguntas y llenar el formulario, sin que se mande nada.">';
await poner('index.html', relativo(await leer('index.html')).replace('</title>', `</title>\n${busca}`).replace('<script type="module" src="sitio.js">', '<script src="previa.js"></script>\n<script type="module" src="sitio.js">'));
for (const p of ['condiciones', 'privacidad']) await poner(`${p}.html`, relativo(await leer(`${p}/index.html`)));
console.log('Vista previa lista en vista-previa/');
