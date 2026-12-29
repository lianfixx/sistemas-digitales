# Lanzamiento

La página está construida y probada en local. Nada de esto se ha publicado. Se publica solo cuando Emi lo autorice.

`npm run listo` dice en cualquier momento qué falta y a quién le toca.

## Lo que pone Emi

| Dato | Para qué | Mientras falte |
|---|---|---|
| Dominio | Dirección, correo y vista previa al compartir | La página lleva `noindex` y no se publica |
| WhatsApp | Botón directo y pie | El enlace no aparece |
| Domicilio completo | Lo pide la Ley Federal de Protección al Consumidor (art. 76 BIS) antes de una compra en línea | El botón de pago no aparece. El formulario sí funciona |
| Permiso de Vicente Diablo | Enseñar su página como trabajo | Se quita de `TRABAJOS` en `fuente/paginas.mjs` |
| Revisión de condiciones y aviso de privacidad | Son un borrador basado en los textos publicados el 5 de septiembre | No se publica |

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
npm run probar && npm run listo && npx wrangler deploy
```

```bash
npm run revisar -- https://DOMINIO/ https://DOMINIO/condiciones/ https://DOMINIO/privacidad/
```

6. Mandar un mensaje de prueba y confirmar que llega el aviso. Abrir la página en un iPhone y un Android.

## Activar el cobro

El botón «Contratar y pagar» aparece solo cuando existen las dos llaves de Stripe y el domicilio.

1. En Stripe, una llave restringida con permiso de escritura en Checkout Sessions y nada más. Se guarda como `STRIPE_SECRET_KEY`.
2. Un webhook a `https://DOMINIO/api/webhook` con `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `checkout.session.expired` y `charge.refunded`. Su firma se guarda como `STRIPE_WEBHOOK_SECRET`.
3. `npm run listo -- --cobro`, una compra de prueba con las llaves de prueba y otra real de principio a fin, con su devolución.

La cuenta de Stripe cobra también para otros negocios. Todo lo de esta página lleva la marca `sistemas-digitales` y lo ajeno se ignora.

## Seguridad, cómo quedó

| Riesgo | Qué lo frena | Dónde se prueba |
|---|---|---|
| Cambiar el precio desde el navegador | El importe lo pone el servidor desde `planes.mjs` y se compara al confirmar | `pruebas/servidor.test.mjs` |
| Avisos de pago falsos o repetidos | Firma de Stripe con cinco minutos de tolerancia y un solo cambio de estado | igual |
| Envíos desde otro sitio | Se exige que el origen sea la propia página | igual |
| Ráfagas y robots | Cinco envíos por minuto por conexión, campo trampa y tiempo mínimo | igual y `recorrido.mjs` |
| Inyección de SQL o de HTML | Consultas preparadas, textos limpios y avisos en texto plano | `pruebas/servidor.test.mjs` |
| Código ajeno en la página | Política de contenido sin excepciones, sin terceros y sin código en línea | `revisar-pagina.mjs` |
| Guardar de más | Sin tarjetas, sin direcciones de internet y con borrado a los doce meses | `pruebas/servidor.test.mjs` |
| Perder un mensaje si falla el correo | Primero se guarda y luego se avisa. Una tarea diaria reintenta | igual |

Cómo atender un pedido de borrado de datos.

```bash
npx wrangler d1 execute DB --remote --command "DELETE FROM solicitudes WHERE folio = 'SD-XXXXXXXX'"
```

## Si algo sale mal

`npx wrangler rollback` regresa a la versión anterior. El sitio actual en `emilianomilla.site/negocios` no se toca, así que sigue como respaldo.
