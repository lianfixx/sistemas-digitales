# Lanzamiento

La página está construida y probada. El 29/12/2026 Emi autorizó una copia de prueba, en https://sistemas-digitales-prueba.milla-abogados.workers.dev, sin cobro, fuera de buscadores y con su propia base de datos. La versión definitiva se publica solo cuando Emi lo autorice.

`npm run listo` dice en cualquier momento qué falta y a quién le toca.

## Lo que pone Emi

| Dato | Para qué | Mientras falte |
|---|---|---|
| Dominio | Dirección, correo y vista previa al compartir | La página lleva `noindex` y no se publica |
| WhatsApp | Botón directo y pie | El enlace no aparece |
| Domicilio completo | Lo pide la Ley Federal de Protección al Consumidor (art. 76 BIS) antes de una compra en línea | El botón de pago no aparece. El formulario sí funciona |
| Revisión de condiciones y aviso de privacidad | Son un borrador basado en los textos publicados el 5 de septiembre | No se publica |

## La copia de prueba

`npm run prueba` la vuelve a armar y la sube. Lleva los archivos dentro del servidor (`servidor/prueba.mjs`) porque desde la nube de Claude Code no se pueden subir aparte, el proxy cambia la credencial temporal que pide Cloudflare. La versión definitiva usa `wrangler.jsonc` y se publica desde la terminal de Emi con `npx wrangler login`, o conectando el repositorio en Cloudflare, Workers, Builds.

Los mensajes de la prueba sí se guardan, pero nadie recibe aviso todavía. Se leen con

```bash
npx wrangler d1 execute DB -c wrangler.prueba.jsonc --remote --command "SELECT creado, folio, nombre, contacto, plan, mensaje, de FROM solicitudes ORDER BY creado DESC LIMIT 20"
```

## Lo que hace la IA, con autorización

1. Comprobar `fuente/config.mjs` y `fuente/planes.mjs` con lo que Emi confirmó.
2. Crear la base y poner su identificador en `wrangler.jsonc`.

```bash
npx wrangler d1 create sistemas-digitales
```

```bash
npx wrangler d1 migrations apply DB --remote
```

3. Agregar el dominio a Cloudflare, activar el correo del dominio y verificar la dirección a la que llegan los avisos. Luego, en `wrangler.jsonc`, añadir `"send_email": [{ "name": "CORREO" }]` y `"routes": [{ "pattern": "DOMINIO", "custom_domain": true }]`, y poner `workers_dev` en `false`.
4. Guardar los secretos. Los escribe Emi, nunca van en el chat ni en Git.

```bash
npx wrangler secret put AVISO_A
```

```bash
npx wrangler secret put AVISO_DE
```

5. Publicar y revisar la dirección real.

```bash
npm run probar && npm run tamanos && npm run listo && npx wrangler deploy
```

```bash
npm run revisar -- https://DOMINIO/ https://DOMINIO/condiciones/ https://DOMINIO/privacidad/
```

6. En Cloudflare, dentro del dominio, activar «Always Use HTTPS» en SSL/TLS, Edge Certificates.
7. Mandar un mensaje de prueba y confirmar que llega el aviso. Abrir la página en un iPhone y un Android.

## Activar el cobro

El botón «Contratar y pagar» aparece solo cuando existen las dos llaves de Stripe, el domicilio y el texto de lo que se paga aparte. Quien paga en línea contrata sin hablar antes con Emi, así que esos costos tienen que estar a la vista.

1. En Stripe, una llave restringida con permiso de escritura en Checkout Sessions y nada más. Se guarda como `STRIPE_SECRET_KEY`.
2. Un webhook a `https://DOMINIO/api/webhook` con `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `checkout.session.expired` y `charge.refunded`. Su firma se guarda como `STRIPE_WEBHOOK_SECRET`.
3. En `fuente/config.mjs`, el campo `aparte`. Este es el borrador, con precios vistos el 29/12/2026 que se vuelven a revisar ese día. «El dominio cuesta alrededor de 11 dólares al año si es .com, 17 si es .com.mx y 31 si es .mx. El alojamiento va de cero a 5 dólares al mes. Stripe cobra 3.6 % más $3 e IVA por cada venta con tarjeta.» Fuentes, [Cloudflare Registrar](https://cfdomainpricing.com/), [Cloudflare Workers](https://developers.cloudflare.com/workers/platform/pricing/) y [Stripe México](https://stripe.com/mx/pricing). Al plan Sistema le falta el costo de los mensajes de WhatsApp y del asistente, que depende de la herramienta que se use.
4. En Stripe, Configuración, Correos de clientes, encender los recibos de pagos exitosos. La página dice que Stripe manda el comprobante.
5. `npm run listo -- --cobro`, una compra de prueba con las llaves de prueba y otra real de principio a fin, con su devolución.

La cuenta de Stripe es la de Emi, «Sistemas Digitales», y cobra también para otros negocios. Todo lo de esta página lleva la marca `sistemas-digitales` y lo ajeno se ignora. En el estado de cuenta, el cargo termina en `SISTEMASDG`.

Antes de cobrar de verdad se prueba en la copia de prueba, que ya tiene `DOMICILIO_PRUEBA`. Con las llaves del entorno de prueba guardadas como secretos del Worker `sistemas-digitales-prueba`, el botón de pago aparece solo. El webhook va a `https://sistemas-digitales-prueba.milla-abogados.workers.dev/api/webhook` con los mismos cuatro eventos. El formato del aviso tiene que ser «Instantánea», porque el servidor lee el objeto completo y con «Breve» no llega. Una llave real ahí no abre el pago.

## Seguridad, cómo quedó

| Riesgo | Qué lo frena | Dónde se prueba |
|---|---|---|
| Cambiar el precio desde el navegador | El importe lo pone el servidor desde `planes.mjs` y se compara al confirmar | `pruebas/servidor.test.mjs` |
| Avisos de pago falsos o repetidos | Firma de Stripe con cinco minutos de tolerancia y un solo cambio de estado | igual |
| Envíos desde otro sitio | Se exige que el origen sea la propia página | igual |
| Ráfagas y robots | Cinco envíos por minuto por conexión, campo trampa y tiempo mínimo. El límite de Cloudflare es aproximado, así que la base también cuenta. Desde 30 mensajes por hora se juntan en el resumen diario y en 300 se detiene | igual y `recorrido.mjs` |
| Perder a quien no terminó de pagar | Pasadas 24 horas sale en el resumen diario con su contacto | `pruebas/servidor.test.mjs` |
| Devoluciones que Stripe avisa en desorden o en partes | Se buscan también por folio y se guarda el importe devuelto | igual |
| Inyección de SQL o de HTML | Consultas preparadas, textos limpios y avisos en texto plano | `pruebas/servidor.test.mjs` |
| Código ajeno en la página | Política de contenido sin excepciones, sin terceros y sin código en línea | `revisar-pagina.mjs` |
| Guardar de más | Sin tarjetas, sin direcciones de internet, con el registro de visitas apagado y con borrado a los doce meses | `pruebas/servidor.test.mjs` |
| Perder un mensaje si falla el correo | Primero se guarda y luego se avisa. Una tarea diaria reintenta | igual |

Cómo atender un pedido de borrado de datos. También se borra el aviso que llegó al correo.

```bash
npx wrangler d1 execute DB --remote --command "DELETE FROM solicitudes WHERE folio = 'SD-XXXXXXXX'"
```

## Si algo sale mal

`npx wrangler rollback` regresa a la versión anterior. El sitio actual en `emilianomilla.site/negocios` no se toca, así que sigue como respaldo.
