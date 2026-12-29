// Buscador de preguntas. Corre en el navegador, no manda nada a ningún lado y solo puede
// devolver una respuesta escrita por Emi. Si no está seguro, no contesta.
const VACIAS = new Set('a al algo ante antes con como cual cuales cuando cuanto cuanta cuantos cuantas de del desde donde e el ella en entre es esa ese eso esta este esto estan hay hasta la las le les lo los me mi mis muy ni o para pero por porque que quien se ser si sin sobre son su sus te tu tus tiene tienen tienes un una uno unos y ya yo puedo puede hacer hacen haces quiero quisiera saber seria hola buenas gracias favor pagina sitio web'.split(' '));
const llano = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9 ]+/g, ' ');
// Raíz corta: junta plurales y conjugaciones comunes sin diccionario.
const raiz = w => w.length < 5 ? w : w.replace(/(aciones|acion|amientos|amiento|mente|ando|iendo|aron|ieron|arias|aria|ados|adas|ado|ada|idos|idas|ido|ida|ares|ar|er|ir|es|as|os|a|o|e|s)$/, '').slice(0, 8);
export const palabras = t => llano(t).split(/\s+/).filter(w => w.length > 1 && !VACIAS.has(w)).map(raiz);

const FRASES = [
  // `null` es para lo que se parece a una respuesta escrita pero pregunta otra cosa.
  [/(tiempo|cu[aá]ndo|tardas?|r[aá]pido|horario).{0,12}(contestas|respondes|atiendes)|trabajas (en|con|desde|para|los)\b/i, null],
  [/mantenimiento/i, 'mantenimiento'],
  [/cu[aá]nto.{0,24}(dominio|hosting|hospedaje|alojamiento|licencia|publicidad|comisi)/i, 'aparte'],
  [/cu[aá]ntas (p[aá]ginas|secciones)|qu[eé] (incluye|trae|lleva) (el plan|cada|presencia|conversi|sistema)|diferencia entre/i, 'planes'],
  [/de qui[eé]n (es|son|ser[aá]|queda)|a (qu[eé]|nombre de) qui[eé]n/i, 'nombre'],
  [/\burge|para (ma[nñ]ana|la otra|esta semana|el lunes)|(entregas|entregan|entregar[ií]as)\b/i, 'plazo'],
  [/ya tengo (una )?(p[aá]gina|sitio)/i, 'medida'],
  [/cu[aá]nto (tiempo|tarda|te tardas|se tarda|demora)|para cu[aá]ndo|en cu[aá]nto (queda|est[aá])/i, 'plazo'],
  [/(me das|dame|p[aá]same|cu[aá]l es|tienes) (tu|un) (whats|n[uú]mero|tel[eé]fono|correo|mail|contacto)|c[oó]mo te (escribo|contacto|encuentro|llamo|marco)/i, 'contacto'],
  [/vend(er|o|es) (?!m[aá]s\b|mejor\b|mucho\b).{0,24}(en|por) (l[ií]nea|internet)|tienda (en l[ií]nea|online|virtual)/i, 'tienda'],
  [/cu[aá]nto (?:me |te |nos )?(cuesta|vale|sale|cobras|saldr[ií]a|costar[ií]a)|qu[eé] precio|precios?\b|costos?\b(?!.*(extra|apart|ocult))/i, 'precio'],
  [/primer lugar|garantiz/i, 'ventas'],
  [/al mes|mensual|cada mes/i, 'mantenimiento'],
];

export function preparar(preguntas) {
  const fichas = preguntas.map(q => ({ id: q.id, fuerte: new Set(palabras(q.p)), voz: new Set(palabras(q.voces)) }));
  const cuenta = {};
  for (const f of fichas) for (const w of new Set([...f.fuerte, ...f.voz])) cuenta[w] = (cuenta[w] || 0) + 1;
  const peso = w => cuenta[w] ? Math.log(1 + fichas.length / cuenta[w]) : 0;
  return texto => {
    const t = String(texto).slice(0, 200);
    for (const [r, id] of FRASES) if (r.test(t)) return id;
    const ws = palabras(t); if (!ws.length) return null;
    const orden = fichas.map(f => ({ id: f.id, n: ws.reduce((s, w) => s + (f.fuerte.has(w) ? 1.5 : f.voz.has(w) ? 1 : 0) * peso(w), 0) })).sort((a, b) => b.n - a.n);
    const conocidas = ws.filter(w => cuenta[w]).length / ws.length;
    if (orden[0].n < 1.1 || conocidas < .3 || orden[0].n - orden[1].n < .15) return null;
    return orden[0].id;
  };
}
