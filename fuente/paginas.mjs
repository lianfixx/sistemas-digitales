// Plantillas de la página. Todo el contenido va escrito en el HTML, así se lee sin JavaScript.
import { CONFIG as C } from './config.mjs';
import { PLANES, pesos, planPorId } from './planes.mjs';
import { PREGUNTAS } from './preguntas.mjs';
import { FIGURAS } from './js/figuras.js';
import { condiciones, privacidad } from './legales.mjs';

const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
export const conPrecios = t => t.replace(/\{(precio|mes):(\w+)\}/g, (_, que, id) => pesos(planPorId(id)[que]));
export const respuestas = PREGUNTAS.map(q => ({ ...q, r: conPrecios(q.r) }));
const wa = texto => `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(texto)}`;

const dibujo = n => {
  const f = FIGURAS[n], g = f.grosor * 2;
  return `<svg viewBox="0 0 240 160" aria-hidden="true" focusable="false"><path stroke-width="${g}" d="${f.a}"/><path stroke-width="${g}" d="${f.plano || f.b}"/></svg>`;
};
const ancla = n => `<div class="ancla" data-ancla="${n}">${dibujo(n)}</div>`;
const lado = (id, titulo, extra) => `<div class="lado"><h2 id="t-${id}">${titulo}</h2>${extra}</div>`;

const cabeza = `<header class="barra mitades">
  <a class="marca" href="/#inicio" aria-label="Sistemas Digitales, inicio"><img src="/img/sd.webp" width="66" height="44" alt=""><span>Sistemas Digitales</span></a>
  <nav aria-label="Principal"><a href="/#planes">Planes</a><a class="ancho" href="/#trabajos">Trabajos</a><a class="ancho" href="/#preguntas">Preguntas</a><a href="/#contacto">Contacto</a></nav>
</header>`;

const pie = `<footer class="mitades">
  <div><p><b>Sistemas Digitales</b></p><p>${esc(C.vendedor)}</p><p>${esc(C.domicilio || C.lugar)}</p></div>
  <ul>${[
    C.whatsapp && `<a href="${wa('Hola, vi tu página y quiero preguntarte algo.')}">WhatsApp</a>`,
    C.correo && `<a href="mailto:${C.correo}">${C.correo}</a>`,
    `<a href="${C.canal}">YouTube</a>`, '<a href="/condiciones/">Condiciones</a>', '<a href="/privacidad/">Privacidad</a>',
  ].filter(Boolean).map(a => `<li>${a}</li>`).join('')}</ul>
</footer>`;

export function marco({ titulo, descripcion, ruta, cuerpo, clase = '', js = false, indexar = true }) {
  const url = C.dominio + ruta, publica = indexar && C.dominio;
  return `<!DOCTYPE html>
<html lang="es-MX">
<head>
<meta charset="utf-8">
<title>${esc(titulo)}</title>
<meta name="description" content="${esc(descripcion)}">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#ffffff">
${publica ? `<link rel="canonical" href="${url}">
<meta property="og:type" content="website"><meta property="og:locale" content="es_MX"><meta property="og:site_name" content="Sistemas Digitales">
<meta property="og:title" content="${esc(titulo)}"><meta property="og:description" content="${esc(descripcion)}"><meta property="og:url" content="${url}">
<meta property="og:image" content="${C.dominio}/img/compartir.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Las letras SD hechas con dos cables negros trenzados">
<meta name="twitter:card" content="summary_large_image">` : '<meta name="robots" content="noindex">'}
<link rel="icon" href="/img/icono.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/img/icono-180.png">
<link rel="preload" href="/fuentes/dm-sans-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/sitio.css">
${js ? '<script type="module" src="/sitio.js"></script>' : ''}
</head>
<body class="${clase}">
<a class="saltar" href="#contenido">Ir al contenido</a>
${cabeza}
<main id="contenido">${cuerpo}</main>
${pie}
</body>
</html>
`;
}

const li = (t, c = '') => `<li${c && ` class="${c}"`}>${esc(t)}</li>`;
const plan = (p, i) => `<details class="plan" name="plan" data-id="${p.id}"${i ? '' : ' open'}>
  <summary><h3>${p.nombre}</h3><span class="precio">${pesos(p.precio)}</span><span class="promesa">${esc(p.texto)}</span></summary>
  <div class="cuerpo">
    <ul class="suma">${p.previo ? li(p.previo, 'previo') : ''}${p.suma.map(t => li(t)).join('')}</ul>
    <dl><div><dt>Entrega</dt><dd>${p.plazo}</dd></div><div><dt>Mantenimiento opcional</dt><dd>${pesos(p.mes)} al mes<small>${esc(p.cuida)}</small></dd></div></dl>
    <details class="alcance"><summary>Ver todo lo que incluye</summary><ul>${p.alcance.map(t => li(t)).join('')}</ul></details>
    <div class="par"><a class="boton" href="#contacto" data-plan="${p.id}" data-foco="nombre">Contratar</a><a class="boton claro" href="#contacto" data-plan="${p.id}" data-foco="mensaje">Tengo dudas</a></div>
  </div>
</details>`;

// Los eligió Emi el 29/12/2026. El texto dice solo lo que cada página hace hoy; si cambian, se corrige aquí.
const TRABAJOS = [
  { nombre: 'Nepantla Joven', img: 'nepantla', url: 'https://nepantla-joven.pages.dev/', texto: 'Formación cívica para jóvenes del Estado de México. Cada comisión explica qué hace y tiene su guía para descargar.', alt: 'Página de Nepantla Joven con su mascota blanca y verde y el texto Jóvenes en medio de lo que importa' },
  { nombre: 'Vicente Diablo', img: 'vicente', url: 'https://vicente-diablo.pages.dev/es/', texto: 'Músico de Puerto Escondido. Se escucha su música, se ve cuándo toca y se le contrata por WhatsApp, en cuatro idiomas.', alt: 'Página de Vicente Diablo con su foto tocando la guitarra y botones para dejarle una propina' },
];

export const inicio = () => marco({
  titulo: 'Sistemas Digitales, páginas web para negocios en México', ruta: '/', js: true, clase: 'inicio',
  descripcion: `Páginas web para negocios en México, desde ${pesos(PLANES[0].precio)} con IVA. Si lo necesitas, también con agenda, cobro en línea y un asistente que contesta por ti.`,
  cuerpo: `
<section class="portada" id="inicio" aria-label="Inicio">
  ${ancla('sd')}
  <div class="mitades">
    <h1>La página de tu negocio, lista para recibir clientes.</h1>
    <div class="accion">
      <p>Hago páginas para negocios en México. Si lo necesitas, también llevan agenda, cobro en línea y un asistente que contesta por ti.</p>
      <a class="boton" href="#planes">Ver planes</a>
      <span>Desde ${pesos(PLANES[0].precio)} con IVA</span>
    </div>
  </div>
</section>

<section class="mitades planes" id="planes" aria-labelledby="t-planes">
  ${lado('planes', 'Planes', ancla('presencia'))}
  <div class="lectura">
    <div class="lista" id="lista">${PLANES.map(plan).join('')}</div>
    <p class="nota">Precios en pesos con IVA incluido. Se paga una vez. El dominio, el alojamiento, las licencias, la publicidad, los mensajes de WhatsApp y las comisiones de cobro van aparte y te digo cuánto cuestan antes de contratar. <a href="/condiciones/">Condiciones</a></p>
  </div>
</section>

<section class="trabajos" id="trabajos" aria-labelledby="t-trabajos">
  <h2 id="t-trabajos">Trabajos</h2>
  <div class="mitades">${TRABAJOS.map(t => `<article>
    <a href="${t.url}"><img src="/img/${t.img}.webp" srcset="/img/${t.img}-1080.webp 1080w, /img/${t.img}.webp 1440w" sizes="(max-width: 37.49em) 90vw, (max-width: 96em) 45vw, 670px" width="1440" height="900" loading="lazy" decoding="async" alt="${esc(t.alt)}"></a>
    <h3><a href="${t.url}">${t.nombre}</a></h3><p>${esc(t.texto)}</p>
  </article>`).join('')}</div>
</section>

<section class="mitades quien" id="quien" aria-labelledby="t-quien">
  ${lado('quien', 'Quién la hace', ancla('canal'))}
  <div class="lectura">
    <p class="grande">Soy Emiliano Milla. Tratas conmigo desde el primer mensaje hasta la entrega.</p>
    <p>Estudié Derecho, así que también cuido lo que casi siempre se deja al final, como el aviso de privacidad y las condiciones de venta.</p>
    <p>En mi canal de YouTube hago cosas que uno siempre deja para después y cuento cómo&nbsp;me&nbsp;fue.</p>
    <p><a class="boton claro" href="${C.canal}">Ver el canal</a></p>
  </div>
</section>

<section class="mitades preguntas" id="preguntas" aria-labelledby="t-preguntas">
  ${lado('preguntas', 'Preguntas', `<form class="buscar" id="buscar" role="search" hidden>
    <label for="duda">Escribe la tuya</label>
    <div class="campo-boton"><input id="duda" name="duda" type="text" maxlength="200" autocomplete="off" enterkeyhint="search"><button class="boton" type="submit">Preguntar</button></div>
    <div class="respuesta" id="respuesta" role="status"></div>
  </form>`)}
  <div class="lectura lista">${respuestas.filter(q => !q.oculta).map(q => `<details class="duda" name="duda" id="p-${q.id}"><summary><h3>${esc(q.p)}</h3></summary><p>${esc(q.r)}</p></details>`).join('')}</div>
</section>

<section class="mitades contacto" id="contacto" aria-labelledby="t-contacto">
  ${lado('contacto', 'Contacto', ancla('carta'))}
  <div class="lectura">
    <form id="forma" action="/api/solicitud" method="post">
      <p class="grande" id="forma-intro">Cuéntame de tu negocio.</p>
      <fieldset><legend>Plan que te interesa</legend><div class="opciones">${[...PLANES.map(p => [p.id, p.nombre]), ['no-se', 'No sé todavía']].map(([v, t]) => `<label><input type="radio" name="plan" value="${v}"${v === 'no-se' ? ' checked' : ''}><span>${t}</span></label>`).join('')}</div></fieldset>
      <div class="par campos">
        <div class="campo"><label for="nombre">Tu nombre</label><input id="nombre" name="nombre" type="text" required maxlength="80" autocomplete="name"></div>
        <div class="campo"><label for="negocio">Tu negocio <small>opcional</small></label><input id="negocio" name="negocio" type="text" maxlength="120" autocomplete="organization"></div>
      </div>
      <div class="campo"><label for="contacto-dato">Tu WhatsApp o tu correo</label><input id="contacto-dato" name="contacto" type="text" required maxlength="200" autocomplete="email" autocapitalize="none" spellcheck="false"></div>
      <div class="campo"><label for="mensaje">Qué necesitas <small>opcional</small></label><textarea id="mensaje" name="mensaje" rows="4" maxlength="1200"></textarea></div>
      <div class="trampa" aria-hidden="true"><label for="web">No llenes este campo</label><input id="web" name="web" type="text" tabindex="-1" autocomplete="off"></div>
      <input type="hidden" name="de" value=""><input type="hidden" name="version" value="${C.version}">
      <div class="campo"><label class="acepto" for="acepto"><input id="acepto" name="acepto" type="checkbox" value="si" required><span>Leí el <a href="/privacidad/">aviso de privacidad</a> y las <a href="/condiciones/">condiciones</a>.</span></label></div>
      <p class="aviso" id="aviso" role="alert" hidden></p>
      <div class="par botones"><button class="boton" type="submit" name="accion" value="pagar" id="pagar" hidden>Contratar y pagar</button><button class="boton" type="submit" name="accion" value="mensaje" id="enviar">Mandar mensaje</button></div>
      <p class="nota" id="nota-pago" hidden>El pago se hace en la página de Stripe. <span id="importe"></span>${C.aparte ? ` ${C.aparte}` : ''}</p>
    </form>
    <div class="recibido" id="recibido" tabindex="-1" hidden><p class="grande">Listo, ya me llegó.</p><p>Te contesto por el medio que me dejaste. Tu folio es <b id="folio"></b>.</p><p><button class="boton claro" type="button" id="otra">Mandar otro mensaje</button></p></div>
    ${C.whatsapp || C.correo ? `<p class="directo">${[C.whatsapp && `<a href="${wa('Hola, vi tu página y quiero preguntarte algo.')}">Escríbeme por WhatsApp</a>`, C.correo && `<a href="mailto:${C.correo}">${C.correo}</a>`].filter(Boolean).join('')}</p>` : ''}
  </div>
</section>`,
});

const simple = (titulo, contenido) => `<section class="mitades texto"><div class="lado"><h1>${titulo}</h1></div><div class="lectura">${contenido}</div></section>`;
export const paginas = () => ({
  'index.html': inicio(),
  'condiciones/index.html': marco({ titulo: 'Condiciones del servicio, Sistemas Digitales', descripcion: 'Qué incluye cada plan, cómo se paga, cuándo se entrega y cómo se cancela.', ruta: '/condiciones/', cuerpo: simple('Condiciones', condiciones()) }),
  'privacidad/index.html': marco({ titulo: 'Aviso de privacidad, Sistemas Digitales', descripcion: 'Qué datos se piden, para qué se usan, cuánto tiempo se guardan y cómo pedir que se borren.', ruta: '/privacidad/', cuerpo: simple('Aviso de privacidad', privacidad()) }),
  'gracias/index.html': marco({ titulo: 'Gracias, Sistemas Digitales', descripcion: 'Confirmación de tu mensaje o de tu pago.', ruta: '/gracias/', js: true, indexar: false, cuerpo: simple('Gracias', '<div id="resultado" role="status"><p class="grande">Si acabas de mandar un mensaje, ya lo tengo y te contesto por el medio que me dejaste.</p><p>Si pagaste, Stripe te manda el comprobante a tu correo.</p></div><p><a class="boton claro" href="/">Volver al inicio</a></p>') }),
  '404.html': marco({ titulo: 'No encontré esa página, Sistemas Digitales', descripcion: 'La dirección no existe.', ruta: '/404', indexar: false, cuerpo: simple('No encontré esa página', '<p class="grande">Puede que la dirección esté incompleta o haya cambiado.</p><p><a class="boton" href="/">Ir al inicio</a></p>') }),
});
