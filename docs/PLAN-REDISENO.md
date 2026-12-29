# Plan del rediseño · Sistemas Digitales

29 de diciembre de 2026. Pedido por Emi. El diseño está en [`DESIGN.md`](../DESIGN.md).

**Al 29/12/2026, segunda vuelta.** Emi aprobó la dirección. Las fases 0, 2 y 3 están hechas y la 4 avanzada en Chromium. Faltan teléfonos reales, Safari, Firefox y los datos que pone Emi. Lo que sigue está en [`LANZAMIENTO.md`](LANZAMIENTO.md). El estudio se retiró porque la página completa lo sustituye, su última versión está en el commit f808965.

**Meta:** que el dueño de un negocio entienda en cinco segundos qué se vende y cuánto cuesta, elija un plan y deje sus datos, desde el teléfono y sin preguntarle nada a nadie.

**Nada de este plan toca el sitio publicado.** El sitio actual sigue igual hasta que Emi autorice la fase 5.

## 1. Dónde estábamos

- 12/11/2026. ChatGPT creó este repositorio y armó una copia estática de cinco páginas a partir del sitio público. No es el código original, que sigue en ChatGPT y no está aquí.
- 25/11/2026. Se añadió el control automático entre IA. Desde entonces no hubo cambios.
- Quedaron pendientes el código original, las pruebas en navegador y confirmar precios y condiciones.

**Dato nuevo, comprobado el 29/12/2026:** la copia del repositorio no se parece al sitio publicado. La copia tiene fondo crema, letra Manrope y tarjetas; el publicado es blanco, con DM Sans, el monograma SD y columnas con líneas. Por eso el rediseño parte del sitio publicado y no de la copia.

## 2. Qué hay que resolver

| Hoy, en el sitio publicado | Qué provoca | Cómo se resuelve |
|---|---|---|
| La primera pantalla dice «sistemas digitales.» y nada más | No se sabe qué se vende ni cuánto cuesta | Promesa, precio inicial y botón sin mover la página |
| Tres columnas de precios iguales | Parece plantilla y obliga a comparar listas largas | Lista tipo menú: un plan abierto a la vez y cada uno dice solo lo que suma |
| No se muestra ningún trabajo | Falta la prueba de que se sabe hacer | Trabajos reales, con permiso |
| El asistente se explica en doce fichas con nombres internos | El cliente no entiende qué gana | Una conversación de ejemplo; las fichas pasan a segundo nivel |
| Se citan reglas y cifras de FORJA | Se promete algo no comprobado en este repositorio | Solo se publica lo que Emi confirme que funciona |
| En teléfono, un título sale pegado: «La atenciónsigue aquí.» | Se ve descuidado | Se corrige en la página nueva |
| No se ve domicilio ni teléfono de quien vende | Resta confianza, y la LFPC (art. 76 BIS) pide darlos antes de la compra | Van en el pie y en la solicitud |

Lo que funciona y se conserva: fondo blanco, DM Sans, monograma, los tres planes con sus precios, IVA incluido y lo que se paga aparte dicho con claridad.

## 3. La página, de arriba abajo

1. **Portada.** Los dos trazos forman SD. Promesa, precio inicial y «Ver planes».
2. **Planes.** Al abrir uno, los trazos se dibujan como un local, una cita o una conversación. Al final, lo que se paga aparte.
3. **El asistente.** Una conversación corta que la persona avanza tocando respuestas. Dice que es un ejemplo.
4. **Trabajos.** De dos a cuatro, reales, uno a la vez, con captura grande y enlace.
5. **Cómo se hace.** Qué pasa después de elegir: qué se pide, cuándo se entrega y qué queda a nombre del cliente.
6. **Preguntas.** Las que de verdad hacen los clientes: pagos, plazos, cambios, dominio, factura y cancelación.
7. **Solicitud.** Plan ya elegido, nombre, negocio y un medio de contacto. Los trazos se cierran en una palomita cuando se envía.
8. **Pie.** Quién vende, contacto, privacidad y condiciones.

Páginas aparte: capacidades del asistente, condiciones y privacidad. La solicitud deja de ser una página aparte.

## 4. Fases

Cada fase termina con algo que se puede abrir y revisar. No se pasa a la siguiente con pendientes de la anterior.

### Fase 0. Dirección · hecha, espera el visto bueno

`DESIGN.md`, este plan y el estudio con portada y planes funcionando.

**Termina cuando:** Emi aprueba la idea, el color y las decisiones de la sección 7.

### Fase 1. Contenido

Textos definitivos de las ocho secciones, precios y alcances confirmados, trabajos con permiso, preguntas reales y datos de quien vende. Condiciones y privacidad se ajustan a lo que la página hace de verdad.

**Termina cuando:** no queda un solo dato supuesto. Lo que falte se quita, no se rellena.

### Fase 2. Pantallas completas

Las ocho secciones en 390, 768 y 1440 px, con todos los estados: foco, error, cargando, enviado y sin conexión. Si se conecta Figma, los valores de `DESIGN.md` se cargan como variables y ahí se afinan proporciones y textos.

**Termina cuando:** Emi aprueba las pantallas viéndolas en su teléfono.

### Fase 3. Construcción

- HTML con todo el contenido escrito, para que se lea y aparezca en buscadores sin JavaScript. En el estudio la lista de planes todavía la escribe el código; aquí se corrige.
- CSS y JavaScript propios, sin plantilla ni marco de trabajo. three.js empacado y servido desde el propio sitio.
- Figuras nuevas de los trazos para el asistente y para la solicitud enviada.
- La solicitud se recibe en un servidor pequeño con validación, freno contra abuso y aviso a Emi. Las llaves las escribe Emi, nunca van en Git.

**Termina cuando:** todo funciona en una dirección de prueba privada.

### Fase 4. Pruebas

| Qué | Cómo se aprueba |
|---|---|
| Anchos 320, 360, 390, 768, 1024, 1440 y 1920 | Sin desborde ni textos cortados, capturas miradas una por una |
| Teléfonos reales, iPhone y Android de gama media | El 3D se mueve parejo y la página responde al instante |
| Safari, Chrome y Firefox | Mismo resultado |
| Sin 3D, sin JavaScript y con movimiento reducido | Se entiende y se puede enviar la solicitud |
| Teclado y lector de pantalla | Recorrido completo; axe sin fallas |
| Velocidad en teléfono | Contenido principal en menos de 2.5 s, respuesta en menos de 200 ms, sin brincos (menos de 0.1) |
| Solicitud | Un envío real que llega, y errores que no borran lo escrito |
| Prueba de cinco segundos | Tres personas ajenas dicen qué se vende y cuánto cuesta |

**Termina cuando:** la tabla completa está en verde, con evidencia en `CHANGELOG.md`.

### Fase 5. Publicación · solo con autorización expresa

Dirección definitiva, certificado, vista previa al compartir, buscadores y una solicitud de prueba desde producción. La página actual se deja como respaldo hasta confirmar que la nueva recibe solicitudes.

**Dónde.** `emilianomilla.site` tiene su DNS en Alibaba y todo el dominio lo sirve ChatGPT, así que `/negocios` no se puede reemplazar sin mover también la página personal. Lo más limpio es un subdominio, por ejemplo `sistemas.emilianomilla.site`, o un dominio propio, alojado en Cloudflare. No se usa Vercel gratuito porque no permite uso comercial.

### Fase 6. Mejora

Se mide cuántas personas llegan a los planes, cuál abren y cuántas envían solicitud, sin rastreo de terceros. Con esos datos se cambia una cosa a la vez. Lo aprendido entra a `DESIGN.md` y al estándar general de Emi en la Matriz.

## 5. Herramientas

| Herramienta | Para qué | Estado |
|---|---|---|
| three.js 0.186.1 | Los dos trazos | En uso en el estudio, 115 KB comprimido |
| CSS y JavaScript nativos | Todo el resto del movimiento | En uso. No hace falta otra librería de animación |
| `DESIGN.md` (formato abierto de Google) | Que cualquier IA siga el mismo diseño | Validado con su linter, sin errores ni avisos |
| Figma | Afinar proporciones y textos | Sin conectar. El estudio **no** pasó por Figma |
| Playwright y axe | Capturas y accesibilidad | En uso |
| Remotion | Video corto de los trazos para redes | Opcional, después de publicar |

## 6. Riesgos

| Riesgo | Qué se hace |
|---|---|
| Que el 3D canse a teléfonos sencillos | Dibuja solo cuando hay movimiento. Si en un teléfono real no va parejo, se baja la densidad y, si no basta, queda el dibujo plano |
| Que el objeto distraiga de comprar | La prueba de cinco segundos decide. Si estorba, se achica |
| Prometer funciones que no operan | Cada capacidad se publica solo con confirmación |
| Perder la página actual al cambiar | La nueva vive en otra dirección y la actual no se toca |
| Que dos IA trabajen encima | Rama propia, registro en `CHANGELOG.md` y nada directo a `main` |

## 7. Decisiones de Emi

Contestadas el 29/12/2026.

| Tema | Qué dijo | Cómo quedó |
|---|---|---|
| Dirección y color | Va, en negro, «el logo es literal ese» | Página en blanco y negro, sin acento |
| Dirección web | Apenas comprará el dominio. «Sí, sube la prueba» (29/12) | Copia de prueba en línea, sin cobro y fuera de buscadores |
| Precios | Pidió investigarlos. El 29/12 aprobó subir Sistema | Sistema pasa a $34,900. Presencia, Conversión y los mantenimientos siguen iguales |
| Trabajos | «Las páginas de demostración serían la de Nepantla Joven y Vicente Diablo» (29/12) | Las dos, con texto que dice solo lo que cada una hace hoy |
| Asistente | Solo lo que ya opera | Ninguna de las doce capacidades tiene uso real comprobado, así que no se enlistan. Se vende como parte del plan Sistema, con piloto de 21 días |
| Contacto | WhatsApp y correo. Domicilio genérico y teléfono después | «Ciudad de México» por ahora. Para cobrar en línea hace falta uno completo |
| Pago | Los dos caminos | «Contratar» y «Tengo dudas» en cada plan |
| Títulos y textos | Se veían de plantilla | Una palabra por sección, primera persona, sin dos puntos |
| Alineación | Simétrica y regular | Dos mitades iguales en toda la página |
