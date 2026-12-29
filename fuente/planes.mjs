// Única fuente de precios y alcances. La usan la página, el servidor que cobra y las pruebas.
// `anticipo` es el porcentaje que se cobra en línea para empezar. 100 cobra todo.
export const PLANES = [
  {
    id: 'presencia', nombre: 'Presencia', precio: 7900, mes: 790, anticipo: 100, plazo: '7 a 10 días hábiles',
    texto: 'Para que te encuentren y te puedan escribir.',
    suma: ['Tu logotipo, letra y colores', 'Página de hasta cinco secciones', 'Tu negocio en Google y WhatsApp Business', 'Formulario de contacto'],
    alcance: [
      'Un monograma o ajuste de tu logotipo, con letra y colores. Una propuesta y una ronda de cambios.',
      'Una página de hasta cinco secciones que se ve bien en celular, con textos hechos a partir de lo que me cuentes.',
      'Preparación para buscadores y tu ficha de Google. Google decide cuándo verifica el negocio.',
      'WhatsApp Business con enlace directo y hasta diez productos en catálogo.',
      'Una sesión de 30 minutos para que sepas usar todo.',
    ],
  },
  {
    id: 'conversion', nombre: 'Conversión', precio: 14900, mes: 1690, anticipo: 100, plazo: '15 a 20 días hábiles', previo: 'Todo lo de Presencia',
    texto: 'Para que agenden y te paguen desde la página.',
    suma: ['Hasta cinco páginas', 'Agenda para una persona', 'Cobro de hasta cinco servicios', 'Dos tareas automáticas'],
    alcance: [
      'Todo lo de Presencia, con un sitio de hasta cinco páginas.',
      'Agenda para una persona, conectada a tu calendario y con confirmaciones.',
      'Cobro en línea de hasta cinco servicios con precio fijo. No incluye inventario ni envíos.',
      'Dos tareas automáticas de hasta cinco pasos cada una, entre formulario, correo, agenda y hoja de seguimiento.',
      'Medición de visitas con permiso de quien entra y una campaña lista en Meta o Google. La publicidad y su manejo van aparte.',
      'Dos rondas de cambios y una sesión de 60 minutos para que sepas usar todo.',
    ],
  },
  {
    id: 'sistema', nombre: 'Sistema', precio: 28900, mes: 3990, anticipo: 100, plazo: '20 a 30 días hábiles', previo: 'Todo lo de Conversión',
    texto: 'Para que los mensajes se contesten aunque estés ocupado.',
    suma: ['Asistente en tu página o en WhatsApp', 'Una tarea automática más', 'Registro de cada contacto', 'Piloto de 21 días'],
    alcance: [
      'Todo lo de Conversión.',
      'Un asistente en tu página o en WhatsApp, con hasta 30 preguntas y diez documentos de hasta diez páginas.',
      'Tres tareas automáticas en total, de hasta cinco pasos cada una. Cuando el asistente no sabe, le pasa la conversación a una persona.',
      'Un panel sobre una herramienta que ya existe, con estados y descarga de contactos. No incluye un programa hecho a la medida.',
      'Pruebas de respuestas, límites y errores antes de publicar, y una sesión de 60 minutos.',
      'Piloto de 21 días después de publicar, incluido en el precio.',
    ],
  },
];

export const pesos = n => `$${Math.round(n).toLocaleString('en-US')}`;
export const planPorId = id => PLANES.find(p => p.id === id);
export const cobroInicial = p => Math.round(p.precio * p.anticipo / 100);
