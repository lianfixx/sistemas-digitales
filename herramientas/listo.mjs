// Dice si la página ya se puede publicar y qué falta. Uso: npm run listo
// No publica nada. Con --cobro exige también lo necesario para cobrar en línea.
import { existsSync, readFileSync } from 'node:fs';
import { CONFIG as C } from '../fuente/config.mjs';
import { PLANES } from '../fuente/planes.mjs';
const w = readFileSync(new URL('../wrangler.jsonc', import.meta.url), 'utf8'), cobro = process.argv.includes('--cobro'), f = [];
const pide = (bien, quien, t) => { if (!bien) f.push([quien, t]); };
pide(/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}$/.test(C.dominio), 'Emi', 'El dominio, en fuente/config.mjs');
pide(/^\d{12}$/.test(C.whatsapp) && C.whatsapp.startsWith('52'), 'Emi', 'El WhatsApp con 52 y diez dígitos, en fuente/config.mjs');
pide(/^[^@\s]+@[^@\s]+\.\w+$/.test(C.correo), 'Emi', 'El correo público, en fuente/config.mjs');
pide(!/00000000-0000/.test(w), 'IA', 'Crear la base de datos y poner su identificador en wrangler.jsonc');
pide(/"send_email"/.test(w), 'IA', 'Conectar el correo de avisos en wrangler.jsonc. Sin él, los mensajes se guardan pero nadie avisa');
pide(PLANES.every(p => p.precio > 0 && p.mes > 0 && p.anticipo > 0 && p.anticipo <= 100), 'Emi', 'Precios completos en fuente/planes.mjs');
if (cobro) pide(C.domicilio.length > 20, 'Emi', 'Domicilio completo para cobrar en línea, en fuente/config.mjs');
if (cobro) pide(C.aparte.length > 40, 'Emi', 'Cuánto cuesta lo que se paga aparte, en fuente/config.mjs. Hay un borrador en docs/LANZAMIENTO.md');
for (const a of ['index.html', '404.html', '_headers', 'img/compartir.jpg', 'condiciones/index.html', 'privacidad/index.html']) pide(existsSync(new URL(`../publico/${a}`, import.meta.url)), 'IA', `Falta publico/${a}`);
if (!f.length) console.log('Configuración completa. Falta revisar la página publicada con npm run revisar -- https://…');
else { console.log('Todavía no se puede publicar. Falta'); for (const [q, t] of f) console.log(`  ${q.padEnd(4)} ${t}`); process.exit(1); }
