// Borrador de condiciones y aviso. Parte de los textos publicados (sd-2026-09-05 y aviso 1.2) y los
// ajusta a lo que hace este sitio. Emi los revisa antes de publicar.
import { CONFIG as C } from './config.mjs';
import { PLANES, pesos } from './planes.mjs';
const [, anio, mes, dia] = C.version.split('-'), actualizado = `<p class="nota">Actualizado el ${Number(dia)} de ${['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'][mes - 1]} de ${anio}</p>`;
const escribe = () => C.correo ? `escribe a <a href="mailto:${C.correo}">${C.correo}</a>` : 'usa el formulario de <a href="/#contacto">contacto</a>';
const bloque = (t, ...p) => `<h2>${t}</h2>${p.map(x => x.startsWith('<') ? x : `<p>${x}</p>`).join('')}`;
const lista = a => `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
const casa = () => C.domicilio || C.lugar;
const parcial = PLANES.some(p => p.anticipo < 100);

export const condiciones = () => actualizado + [
  bloque('Quién presta el servicio', `${C.vendedor}, con domicilio en ${casa()}. Para dudas, aclaraciones y quejas, ${escribe()}.`),
  bloque('Qué incluye cada plan', 'Incluye lo que dice su descripción en esta página el día que contratas. Si quieres algo más, te mando una cotización aparte y no empiezo hasta que la apruebes.', lista(PLANES.map(p => `${p.nombre} cuesta ${pesos(p.precio)} y se entrega en ${p.plazo}. Su mantenimiento opcional cuesta ${pesos(p.mes)} al mes e incluye ${p.cuida[0].toLowerCase()}${p.cuida.slice(1)}.`)), 'Todos los precios están en pesos mexicanos e incluyen IVA.'),
  bloque('Cómo se paga', parcial ? 'Para empezar se paga en línea el porcentaje que se muestra antes de cobrar y el resto al aprobar la entrega.' : 'El plan se paga en una sola exhibición, en la página de Stripe y con el total a la vista antes de confirmar.', 'El mantenimiento se contrata al recibir la página y se paga por cada mes que pidas. No hay cargos ni renovaciones automáticas.', 'Si necesitas factura, manda tu constancia de situación fiscal y tu folio.'),
  bloque('Qué se paga aparte', 'Dominio, alojamiento, licencias, publicidad, mensajes de WhatsApp, consumo de inteligencia artificial y comisiones de tu cobro en línea. Se abren a tu nombre, los pagas directo a cada empresa y te digo cuánto cuestan antes de contratar. Si contratas mantenimiento, el alojamiento va incluido mientras lo tengas.', ...(C.aparte ? [C.aparte] : [])),
  bloque('Cuándo se entrega', 'El plazo cuenta desde que tengo el pago, la información y los accesos. Si algo se atrasa, de tu lado, del mío o de un tercero, te aviso y te doy la nueva fecha.'),
  bloque('Qué te toca a ti', lista(['Darme información verdadera y completa.', 'Tener permiso para usar las marcas, fotos y textos que me mandes.', 'Revisar y aprobar precios, horarios y mensajes antes de publicar.', 'Contestar las conversaciones que el asistente te pase.', 'Cumplir las leyes de tu actividad, de consumo y de datos personales.'])),
  bloque('Qué no puedo prometer', 'No garantizo ventas, lugares en Google, aprobación de cuentas en otras plataformas ni un número de clientes. Dependen también de tu oferta, tu precio y de cómo atiendes.'),
  bloque('El piloto del plan Sistema', 'Dura 21 días y empieza cuando apruebas la salida por escrito. En ese tiempo revisamos las respuestas y corregimos. Al terminar decides si sigue, se ajusta o se apaga. Nada se cobra sin tu aprobación.'),
  bloque('Si quieres cancelar', 'Escríbeme con tu folio. Si no he empezado, te devuelvo todo. Si ya empecé, te muestro el trabajo hecho y los gastos que autorizaste, y te devuelvo la diferencia al mismo medio de pago. Esto no reduce los derechos que te da la Ley Federal de Protección al Consumidor.'),
  bloque('De quién es la página', 'Con el pago completo, el diseño, los textos y el sitio son tuyos. Las herramientas de otras empresas y el código abierto conservan sus propias licencias. Solo muestro tu proyecto como trabajo mío si me das permiso.'),
  bloque('Seguridad', 'Uso cuentas a tu nombre, permisos mínimos y llaves fuera del código. Ningún sistema elimina todo el riesgo. Si pasa algo que te afecte, te aviso y lo atiendo.'),
].join('');

export const privacidad = () => actualizado + [
  bloque('Quién cuida tus datos', `${C.vendedor}, con domicilio en ${casa()}, es responsable de los datos que mandas en esta página. Para cualquier asunto de privacidad, ${escribe()}.`),
  bloque('Qué datos pido', lista(['Tu nombre, tu negocio y tu WhatsApp o correo.', 'El plan que te interesa y lo que escribas en el mensaje.', 'De dónde llegaste, por ejemplo desde mi canal de YouTube.', 'Si pagas, el folio, el importe y el estado del pago.']), 'No pido contraseñas, identificaciones ni datos sensibles. Por favor no los escribas en el mensaje. Los datos de tu tarjeta los captura Stripe y nunca pasan por esta página.'),
  bloque('Para qué los uso', lista(['Contestarte y preparar tu propuesta.', 'Cobrar y entregar el plan que contrates.', 'Aclarar pagos y cumplir obligaciones fiscales.', 'Evitar envíos automáticos y abusos.']), 'No los vendo ni te mando publicidad.'),
  bloque('Quién más interviene', 'Cloudflare aloja la página, la base de datos y el envío de avisos. Stripe procesa los pagos. Trabajan por encargo mío o con sus propios avisos y no reciben tus datos para fines distintos. Solo los entregaría a una autoridad que los pida conforme a la ley.'),
  bloque('Cuánto tiempo los guardo', 'Los mensajes se borran solos a los doce meses. El aviso que me llega por correo lo borro cuando me lo pides. Los registros de pago se conservan el tiempo que piden las leyes fiscales y mercantiles. Para frenar abusos se usa tu dirección de internet en el momento, sin guardarla.'),
  bloque('Tus derechos', `Puedes pedir acceso a tus datos, corregirlos, cancelarlos u oponerte a que los use, y retirar tu consentimiento. Para pedirlo, ${escribe()} con tu nombre, lo que pides y tu folio si lo tienes. Te contesto en un máximo de veinte días y, si procede, lo hago en los quince días siguientes. No mandes tu identificación en el primer mensaje.`, 'Si no quedas conforme puedes acudir a la Secretaría Anticorrupción y Buen Gobierno.'),
  bloque('Cookies y medición', 'Esta página no usa cookies ni rastreadores de terceros. Las preguntas que escribes en el buscador se responden en tu propio navegador y no se envían.'),
  bloque('Cambios', 'Si este aviso cambia, la versión nueva aparece aquí con su fecha. Si el cambio altera para qué uso tus datos, te pido permiso otra vez.'),
].join('');
