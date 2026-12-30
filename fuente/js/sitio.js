import { FIGURAS } from './figuras.js';
import { preparar } from './buscar.js';
import { respuestas } from '../respuestas.gen.js';
import { PLANES, pesos, cobroInicial } from '../planes.mjs';

const $ = id => document.getElementById(id), raiz = document.documentElement;
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const crear = (tag, texto, clase) => { const e = document.createElement(tag); if (texto) e.textContent = texto; if (clase) e.className = clase; return e; };
const parametros = new URLSearchParams(location.search);

/* ---------- los dos trazos ---------- */
const anclas = [...document.querySelectorAll('[data-ancla]')];
const toca = anclas.map(a => a.dataset.ancla);   // figura que le toca a cada hueco
let obra = null, lugar = 0;

function plano(i) {
  const f = FIGURAS[toca[i]], [a, b] = anclas[i].querySelectorAll('path');
  a.setAttribute('d', f.a); b.setAttribute('d', f.plano || f.b);
  a.setAttribute('stroke-width', f.grosor * 2); b.setAttribute('stroke-width', f.grosor * 2);
}
function poner(i, figura) {
  toca[i] = figura; plano(i);
  if (obra && lugar === i) obra.figura(figura);
}

const lista = $('lista');
if (lista) {
  lista.addEventListener('toggle', e => {
    if (e.target.classList.contains('plan') && e.target.open) poner(1, e.target.dataset.id);
    obra?.pedir();
  }, true);
  // Al abrir un plan se cierra el anterior y la lista se encoge. El nombre pulsado se queda a la vista.
  lista.addEventListener('click', e => {
    const s = e.target.closest('.plan>summary'); if (!s || s.parentElement.open) return;
    const y0 = s.getBoundingClientRect().top, escena = anclas[1].getBoundingClientRect(), apilado = getComputedStyle(anclas[1]).position === 'sticky';
    const tope = apilado ? Math.max(escena.bottom, 64) + 14 : Math.max(100, innerHeight * .14), y1 = Math.min(y0, tope);
    const ini = performance.now(), T = quieto ? 1 : 560, fin = ini + T + 140;   // sigue un momento más, por si el navegador reacomoda la página después
    (function seguir(t) {
      const k = Math.min(1, Math.max(0, (t - ini) / T)), y = y0 + (y1 - y0) * (1 - (1 - k) ** 3), d = s.getBoundingClientRect().top - y;
      if (Math.abs(d) > .5) scrollBy({ top: d, behavior: 'instant' });
      if (t < fin) requestAnimationFrame(seguir);
    })(ini);
  });
}

// Safari y Firefox abren de golpe porque todavía no saben animar hasta una altura automática. Aquí se les ayuda.
if (!quieto && !CSS.supports('interpolate-size', 'allow-keywords')) addEventListener('click', e => {
  const d = e.target.closest('summary')?.parentElement; if (!d?.matches('.plan,.duda')) return;
  const juntos = [d, ...document.querySelectorAll(`details[name="${d.name}"][open]`)].map(x => [x, x.getBoundingClientRect().height]);
  const mover = (antes, x, veces = 3) => {
    x.getAnimations().forEach(m => m.cancel()); const ya = x.getBoundingClientRect().height;
    if (Math.abs(ya - antes) < 1) { if (veces) requestAnimationFrame(() => mover(antes, x, veces - 1)); return; }   // a veces el contenido aparece un cuadro después
    x.classList.add('abriendo');
    x.animate([{ height: `${antes}px` }, { height: `${ya}px` }], { duration: 500, easing: 'cubic-bezier(.2,.7,.2,1)' }).finished.then(() => x.classList.remove('abriendo'), () => {});
  };
  requestAnimationFrame(() => new Map(juntos).forEach((antes, x) => mover(antes, x)));
});

async function volumen() {
  const lienzo = crear('canvas'); lienzo.id = 'lienzo'; lienzo.setAttribute('aria-hidden', 'true');
  try {
    const { iniciar } = await import('/trazo.js');
    lienzo.className = 'suelto'; document.body.append(lienzo);
    obra = await iniciar({ lienzo, anclas, quieto, color: getComputedStyle(raiz).getPropertyValue('--trazo').trim(),
      alLlegar(i, salto) {
        lugar = i; obra.figura(toca[i], salto);
        if (salto) { lienzo.classList.add('salta'); requestAnimationFrame(() => requestAnimationFrame(() => lienzo.classList.remove('salta'))); }
      } });
    raiz.classList.add('con-3d');
  } catch (e) { lienzo.remove(); obra = null; console.info('Sin 3D, queda el dibujo plano.', e.message); }
}
// Primero se pinta la página y después se prepara el 3D.
if (anclas.length && !navigator.connection?.saveData) requestAnimationFrame(() => setTimeout(volumen));

/* ---------- preguntas ---------- */
const buscar = $('buscar');
if (buscar) {
  buscar.hidden = false;
  const encontrar = preparar(respuestas), salida = $('respuesta');
  buscar.addEventListener('submit', e => {
    e.preventDefault();
    const duda = buscar.duda.value.trim(); if (!duda) { buscar.duda.focus(); return; }
    const q = respuestas.find(r => r.id === encontrar(duda));
    if (q) { salida.replaceChildren(crear('h3', q.p), crear('p', q.r)); return; }
    const p = crear('p'), a = crear('a', 'Mándamela y la contesto yo');
    a.href = '#contacto'; a.addEventListener('click', () => { const m = $('mensaje'); if (!m.value) m.value = duda; elegir(null, 'nombre'); });
    p.append('Esa no la tengo escrita. ', a, '.'); salida.replaceChildren(p);
  });
}

/* ---------- contacto ---------- */
const forma = $('forma');
let cobra = false;
function elegir(plan, foco) {
  if (plan) forma.elements.plan.value = plan;
  botones();
  if (foco) setTimeout(() => $(foco)?.focus({ preventScroll: true }), quieto ? 0 : 700);
}
function botones() {
  const p = PLANES.find(x => x.id === forma.elements.plan.value), pagar = $('pagar'), ver = Boolean(cobra && p);
  pagar.hidden = !ver; $('nota-pago').hidden = !ver;
  $('enviar').classList.toggle('claro', ver);
  $('forma-intro').textContent = p ? `Elegiste ${p.nombre}, ${pesos(p.precio)} con IVA.${ver ? '' : ' Déjame tus datos y te escribo para empezar.'}` : 'Cuéntame de tu negocio.';
  if (ver) $('importe').textContent = p.anticipo < 100 ? `Hoy pagas ${pesos(cobroInicial(p))}, el ${p.anticipo} % de ${pesos(p.precio)} con IVA.` : `Pagas ${pesos(p.precio)} con IVA, una sola vez.`;
}
function falla(campo, texto) {
  const e = forma.elements[campo]; if (!e || !e.setAttribute) return null;
  const id = `falla-${campo}`; $(id)?.remove();
  e.removeAttribute('aria-invalid'); e.removeAttribute('aria-describedby');
  if (!texto) return null;
  const p = crear('p', texto, 'falla'); p.id = id; e.closest('.campo').append(p);
  e.setAttribute('aria-invalid', 'true'); e.setAttribute('aria-describedby', id);
  return e;
}
const aviso = t => { $('aviso').hidden = !t; $('aviso').textContent = t || ''; };
const FALLAS = { muchas: 'Ya recibí varios mensajes tuyos. Espera un minuto y vuelve a intentar.', pago: 'Stripe no contestó y no se hizo ningún cobro. Intenta de nuevo o mándame un mensaje.', red: 'No hay conexión. Lo que escribiste sigue aquí, intenta de nuevo.' };

if (forma) {
  forma.noValidate = true;
  const llegada = Date.now(), de = (parametros.get('de') || '').toLowerCase();
  if (/^[a-z0-9-]{1,24}$/.test(de)) forma.elements.de.value = de;
  document.querySelectorAll('[data-plan]').forEach(a => a.addEventListener('click', () => elegir(a.dataset.plan, a.dataset.foco)));
  forma.addEventListener('change', botones);
  forma.addEventListener('input', e => { if (e.target.getAttribute('aria-invalid')) falla(e.target.name, ''); });
  fetch('/api/estado').then(r => r.ok ? r.json() : null).then(d => { cobra = d?.pago === true; botones(); }).catch(() => {});

  forma.addEventListener('submit', async e => {
    e.preventDefault(); aviso('');
    const d = Object.fromEntries(new FormData(forma)), malas = [];
    for (const c of ['nombre', 'contacto', 'acepto']) falla(c, '');
    if (d.nombre.trim().length < 2) malas.push(falla('nombre', 'Escribe tu nombre.'));
    if (!d.contacto.trim()) malas.push(falla('contacto', 'Escribe tu WhatsApp o tu correo para poder contestarte.'));
    if (!d.acepto) malas.push(falla('acepto', 'Hace falta que marques esta casilla.'));
    if (malas.length) { malas[0].focus(); return; }
    const pagando = e.submitter?.id === 'pagar' && !$('pagar').hidden, boton = pagando ? $('pagar') : $('enviar'), antes = boton.textContent;
    const todos = [$('pagar'), $('enviar')]; todos.forEach(b => { b.disabled = true; }); boton.textContent = pagando ? 'Abriendo Stripe' : 'Enviando';
    let r, j = {};
    try {
      r = await fetch(pagando ? '/api/pago' : '/api/solicitud', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ...d, ms: Date.now() - llegada }) });
      j = await r.json().catch(() => ({}));
    } catch { j = { error: 'red' }; }
    if (r?.ok && pagando && /^https:\/\/checkout\.stripe\.com\//.test(j.url)) { location.assign(j.url); return; }
    todos.forEach(b => { b.disabled = false; }); boton.textContent = antes;
    if (r?.ok && j.folio) {
      $('folio').textContent = j.folio; forma.hidden = true; $('recibido').hidden = false; $('recibido').focus({ preventScroll: true }); $('recibido').scrollIntoView({ block: 'nearest' });
      poner(toca.length - 1, 'listo'); return;
    }
    const conFalla = Object.entries(j.campos || {}).map(([c, t]) => falla(c, t)).filter(Boolean);
    if (conFalla.length) conFalla[0].focus(); else aviso(FALLAS[j.error] || 'No se pudo enviar. Lo que escribiste sigue aquí, intenta de nuevo.');
  });
  $('otra').addEventListener('click', () => { forma.reset(); botones(); $('recibido').hidden = true; forma.hidden = false; poner(toca.length - 1, 'carta'); $('nombre').focus(); });
  addEventListener('pageshow', e => { if (e.persisted) { [$('pagar'), $('enviar')].forEach(b => { b.disabled = false; }); $('pagar').textContent = 'Contratar y pagar'; } });
}

/* ---------- gracias ---------- */
const resultado = $('resultado');
if (resultado) {
  const folio = parametros.get('folio') || '', pago = parametros.get('pago') || '';
  const decir = (t, ...p) => resultado.replaceChildren(crear('p', t, 'grande'), ...p.map(x => crear('p', x)));
  if (/^SD-[A-Z0-9]{8}$/.test(folio)) decir('Ya me llegó tu mensaje.', `Te contesto por el medio que me dejaste. Tu folio es ${folio}.`);
  if (/^cs_(test|live)_[A-Za-z0-9]{8,240}$/.test(pago)) {
    decir('Estoy confirmando tu pago.');
    fetch(`/api/pago?id=${pago}`).then(r => r.ok ? r.json() : Promise.reject(r.status)).then(j => {
      if (j.pagado) decir('Tu pago quedó hecho.', `Contrataste ${j.plan}. Te escribo para pedirte lo que necesito y empezar.`, `Tu folio es ${j.folio}. Stripe te manda el comprobante a tu correo.`);
      else decir('Tu pago todavía no aparece.', 'Algunos bancos tardan unos minutos. Si ya te llegó el comprobante de Stripe, quedó bien.');
    }).catch(() => decir('No pude confirmar tu pago desde aquí.', 'Si te llegó el comprobante de Stripe, quedó bien. Si no, mándame un mensaje y lo reviso.'));
  }
}
