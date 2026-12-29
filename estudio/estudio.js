import { FIGURAS } from './figuras.js';

// Contenido de los planes: precios y alcances publicados en emilianomilla.site/negocios (29/12/2026).
const PLANES = [
  { id: 'presencia', nombre: 'Presencia', precio: '$7,900', mes: '$790', plazo: '7 a 10 días hábiles',
    texto: 'Una presencia propia. Lista para recibir clientes.',
    suma: ['Identidad visual esencial', 'Sitio de una página', 'Google y WhatsApp Business', 'Formulario de contacto'],
    alcance: ['Un monograma o ajuste de logo, tipografía y paleta. Una propuesta y una ronda de cambios.', 'Una página de hasta cinco secciones, adaptable a celular, con textos a partir de tu información.', 'SEO técnico inicial y configuración de una ficha de Google, sujeta a verificación del negocio.', 'Configuración de WhatsApp Business y enlace de contacto. Hasta diez productos en catálogo.', 'Entrega del sitio y una sesión de capacitación de 30 minutos.'] },
  { id: 'conversion', nombre: 'Conversión', precio: '$14,900', mes: '$1,690', plazo: '15 a 20 días hábiles', previo: 'Todo Presencia',
    texto: 'De una visita a una cita, una compra o una solicitud.',
    suma: ['Hasta cinco páginas', 'Agenda para una persona', 'Cobro de hasta cinco servicios', 'Dos automatizaciones'],
    alcance: ['Identidad y configuración inicial de Presencia, con un sitio de hasta cinco páginas.', 'Una agenda para un usuario, con confirmaciones y disponibilidad del calendario conectado.', 'Una pasarela de pago para hasta cinco servicios de precio fijo. Sin inventario, envíos ni marketplace.', 'Dos flujos estándar de hasta cinco acciones cada uno, entre formulario, correo, agenda y hoja de seguimiento.', 'Configuración de medición con consentimiento y una campaña preparada en Meta o Google. Pauta y operación de campañas aparte.', 'Dos rondas de cambios y una sesión de capacitación de 60 minutos.'] },
  { id: 'sistema', nombre: 'Sistema', precio: '$28,900', mes: '$3,990', plazo: '20 a 30 días hábiles', previo: 'Todo Conversión',
    texto: 'Atención y seguimiento que acompañan la venta.',
    suma: ['Asistente en web o WhatsApp', 'Tres automatizaciones en total', 'Seguimiento y entrega al equipo'],
    alcance: ['Sitio, agenda, pagos y configuración inicial de Conversión.', 'Un asistente en un canal, web o WhatsApp, con hasta 30 preguntas frecuentes y diez documentos de hasta diez páginas cada uno.', 'Tres flujos estándar en total, de hasta cinco acciones por flujo. Registro de contactos y entrega de conversaciones a una persona.', 'Un panel sobre una herramienta existente, con estados y exportación. No incluye un CRM desarrollado a medida.', 'Pruebas de respuestas, límites, errores y entrega humana. Capacitación de 60 minutos.', 'Piloto operativo de 21 días después del lanzamiento, incluido en la implementación.'] },
];
const li = (t, c = '') => `<li class="${c}">${t}</li>`;
const lista = document.getElementById('lista');
lista.innerHTML = PLANES.map((p, i) => `
<details class="plan" name="plan" data-id="${p.id}"${i ? '' : ' open'}>
  <summary><b>${p.nombre}</b><span>${p.precio}</span></summary>
  <div class="cuerpo">
    <p>${p.texto}</p>
    <ul>${p.previo ? li(p.previo, 'previo') : ''}${p.suma.map(t => li(t)).join('')}</ul>
    <dl><dt>Entrega</dt><dd>${p.plazo}</dd><dt>Mantenimiento opcional</dt><dd>${p.mes} al mes, IVA incluido</dd></dl>
    <details class="alcance"><summary>Ver alcance completo</summary><ul>${p.alcance.map(t => li(t, 'previo')).join('')}</ul></details>
    <div><a class="boton" href="https://emilianomilla.site/negocios/contratar?plan=${p.id}">Elegir ${p.nombre}</a></div>
  </div>
</details>`).join('');

const css = getComputedStyle(document.documentElement);
const COLORES = [['Verde', '#12a150'], ['Amarillo', '#ffb000'], ['Naranja', '#ff6a1a'], ['Negro', '#1c1c1c']];
const color = css.getPropertyValue('--trazo').trim(), muestras = document.getElementById('muestras');
muestras.insertAdjacentHTML('beforeend', COLORES.map(([n, c]) => `<label title="${n}" style="--c:${c}"><input type="radio" name="color" id="color-${n.toLowerCase()}" value="${c}" aria-label="${n}"${c === color ? ' checked' : ''}><i></i></label>`).join(''));
muestras.addEventListener('change', e => { document.documentElement.style.setProperty('--trazo', e.target.value); obra?.color(e.target.value); });
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const anclas = [...document.querySelectorAll('[data-ancla]')], plano = document.getElementById('plano');

let obra = null, elegido = 'presencia';
// En la portada siempre es el monograma; al llegar a los planes toma la figura del plan abierto.
function figura() {
  const n = anclas[1].getBoundingClientRect().top < innerHeight * .62 ? elegido : 'sd';
  obra?.figura(n);
  if (!obra) { const f = FIGURAS[elegido]; plano.innerHTML = `<path d="${f.a}" style="stroke-width:${f.grosor * 2}"/><path d="${f.b}${f.cierra ? 'Z' : ''}" style="stroke-width:${f.grosor * 2}"/>`; }
}
lista.addEventListener('toggle', e => {
  if (e.target.classList.contains('plan') && e.target.open) { elegido = e.target.dataset.id; figura(); }
  obra?.pedir();
}, true);
// Al abrir un plan se cierra el anterior y la lista se encoge: el nombre pulsado se queda a la vista.
lista.addEventListener('click', e => {
  const s = e.target.closest('.plan>summary'); if (!s || s.parentElement.open) return;
  const y0 = s.getBoundingClientRect().top, escena = document.querySelector('.escena');
  const tope = innerWidth > 860 ? innerHeight * .2 : escena.getBoundingClientRect().bottom + 6, y1 = Math.min(y0, Math.max(tope, 0));
  const ini = performance.now(), T = quieto ? 1 : 620;
  (function seguir(t) {
    const k = Math.min(1, Math.max(0, (t - ini) / T)), y = y0 + (y1 - y0) * (1 - (1 - k) ** 3);
    const d = s.getBoundingClientRect().top - y; if (Math.abs(d) > .5) scrollBy({ top: d, behavior: 'instant' });
    if (k < 1) requestAnimationFrame(seguir);
  })(ini);
});
addEventListener('scroll', figura, { passive: true });

try {
  const { iniciar } = await import('./trazo.js');
  obra = iniciar({ lienzo: document.getElementById('lienzo'), anclas, color, quieto });
  document.documentElement.classList.add('con-3d');
} catch (e) { console.warn('Sin 3D, queda el dibujo plano.', e.message); }
figura();
