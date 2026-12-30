# Registro de cambios

## 2026-12-30 · Stripe listo para la copia de prueba

- Agente: Claude Code (sesión en la nube con Emi)
- Solicitud: Emi, 30/12/2026, en chat: «Ya tengo stripe, configura también para este proyecto».
- Cambios: la copia de prueba ya puede abrir el pago en cuanto Emi guarde las dos llaves de prueba. Con una llave real sigue cerrado. El cargo termina en `SISTEMASDG` en el estado de cuenta, para que quien paga lo reconozca aunque la cuenta cobre también para otros negocios.
- Archivos: `servidor/index.mjs`, `servidor/stripe.mjs`, `wrangler.prueba.jsonc`, `pruebas/servidor.test.mjs`, `docs/LANZAMIENTO.md`.
- Verificación: `npm run probar` → 35 de 35, dos pruebas nuevas; copia en línea actualizada, `/api/estado` responde `{"pago":false}` sin llaves y el webhook rechaza un aviso sin firma con 400.
- No ejecutado: ningún pago con Stripe, ni de prueba ni real, porque faltan las llaves.
- Pendiente: que Emi guarde las llaves de prueba y se haga una compra de principio a fin. El sitio `emilianomilla.site/negocios` no se tocó.

## 2026-12-30 · Página más fluida

- Agente: Claude Code (sesión en la nube con Emi)
- Solicitud: Emi, 30/12/2026, en chat: «Sin quitar calidad ni nada, hazme más fluida la página por favor».
- Hallazgos: cada movimiento al bajar volvía a tejer los dos cables y a calcular la sombra aunque la figura no cambiara; el dibujo iba un cuadro atrás del texto porque lo acomodaba el código y no el navegador; repartir los puntos de cada trazo le tomaba casi dos segundos a un teléfono modesto al abrir la página; en Safari y en Firefox los planes y las preguntas abrían de golpe.
- Cambios: `fuente/js/linea.js` reparte los puntos de una sola pasada; el lienzo vive dentro del hueco del dibujo; se mueve la cámara en lugar del objeto; tejido y sombra solo cuando cambia la figura; arranque por pasos; apertura animada de planes y preguntas en todos los navegadores; paso suave entre páginas. No cambia cómo se ve.
- Archivos: `fuente/js/linea.js`, `fuente/js/trazo.js`, `fuente/js/sitio.js`, `fuente/css/sitio.css`, `herramientas/marca.mjs`, `DESIGN.md`.
- Verificación: con el procesador frenado cuatro veces, el trabajo al recorrer la página baja de 2,001 a 412 ms en 390 × 844 y de 1,723 a 453 ms en 1440 × 900; lo que se manda a la tarjeta gráfica baja de 76 a 6 MB; el bloqueo más largo que causaba el código al abrir, de 1,738 ms, desaparece; 27 fotos contra la versión anterior con menos de 0.4 % de puntos distintos; `npm run tamanos` → 954 pantallas sin fallas; `npm run probar` → 33 de 33; `node pruebas/recorrido.mjs` → 14 de 14; 208 acciones y 128 aperturas de planes sin fallas; 48 comparaciones del 3D contra el dibujo plano; 64 revisiones de que el lienzo no alargue ni ensanche la página; Firefox 162 y WebKitGTK 2.52 → 24 de 24 cada uno.
- No ejecutado: teléfono físico. Las medidas son de una computadora frenada y con tarjeta gráfica simulada, sirven para comparar antes y después.
- Pendiente: que Emi la sienta en su teléfono.

## 2026-12-29 · Auditoría del responsive

- Agente: Claude Code (sesión en la nube con Emi)
- Solicitud: Emi, 29/12/2026, en chat: «Audítame a fondo de manera perfecta el responsive de la página».
- Hallazgos: en pantallas de 320 px con poca altura, y con zoom de 400 %, la página se salía 35 px a la derecha; con el teléfono acostado el botón «Ver planes» quedaba fuera de la primera pantalla; tabletas y teléfonos acostados se veían como un teléfono parado estirado; un botón del formulario se partía entre 1102 y 1132 px; el nombre del plan chocaba con el precio abajo de 300 px; con letra agrandada las palabras se partían; la letra no respetaba el tamaño elegido en el navegador; en teléfono los botones se quedaban pintados al tocarlos; había renglones de más de 100 letras.
- Cambios: dos mitades desde 700 px y en teléfonos acostados desde 640; portada acostada con el dibujo a la izquierda; letra en `rem` y cortes en `em`; botones, campos y precios que bajan de renglón solos; párrafos con ancho máximo y sin palabras sueltas; lienzo 3D que no cambia de tamaño con la barra de direcciones, con tope de puntos para monitores enormes; confirmación de envío siempre a la vista; dibujo plano igual al 3D en planes y esquina de la D cerrada; imágenes de Trabajos a la medida del teléfono; prueba nueva `npm run tamanos`.
- Archivos: `fuente/css/sitio.css`, `fuente/js/`, `fuente/paginas.mjs`, `fuente/planes.mjs`, `fuente/estatico/img/`, `pruebas/tamanos.mjs`, `herramientas/revisar-pagina.mjs`, `herramientas/vista-previa.mjs`, `package.json`, `DESIGN.md`, `README.md`, `docs/LANZAMIENTO.md`.
- Verificación: `npm run tamanos` → 954 pantallas sin fallas, y la versión anterior reprueba la misma prueba con 10; Firefox 162 y WebKitGTK 2.52, el motor de Safari, → 24 de 24 cada uno; tocar, abrir, llenar y girar en 16 pantallas → 208 acciones, y en línea 77, sin fallas; 128 aperturas de planes sin perder el nombre de vista; 48 comparaciones del 3D contra el dibujo plano; `npm run probar` → 33 de 33; `node pruebas/recorrido.mjs` → 14 de 14; `revisar-pagina.mjs` en línea → nada por arreglar.
- No ejecutado: teléfono físico, ni Safari en iPhone. El motor es el mismo, pero no la aplicación ni su teclado.
- Pendiente: que Emi la abra en su teléfono, parado y acostado.

## 2026-12-29 · Sistema pasa a $34,900

- Agente: Claude Code (sesión en la nube con Emi)
- Solicitud: Emi, 29/12/2026, en chat: «si», a la pregunta «¿Subo el plan Sistema a $34,900?».
- Cambios: precio de Sistema en `fuente/planes.mjs`, de $28,900 a $34,900 con IVA. De ahí lo toman la página, las condiciones, el buscador y el cobro. El recorrido de prueba lee el precio de ese mismo archivo. Los demás precios no cambian. El sitio de `emilianomilla.site/negocios` no se tocó y sigue con $28,900.
- Archivos: `fuente/planes.mjs`, `pruebas/recorrido.mjs`, `docs/PLAN-REDISENO.md`.
- Verificación: `npm run probar` → 33 de 33; `node pruebas/recorrido.mjs` → 14 de 14, con Stripe simulado en $34,900; la copia en línea muestra el precio nuevo y no queda el anterior.
- Pendiente: el sitio vigente conserva el precio anterior hasta que se publique la página nueva.

## 2026-12-29 · Copia de prueba en línea, trabajos nuevos y dos auditorías

- Agente: Claude Code (sesión en la nube con Emi)
- Solicitud: Emi, 29/12/2026, en chat: auditar a fondo que se cumpla todo, decirle si sube los precios, poner Nepantla Joven y Vicente Diablo como páginas de demostración y «sí, sube la prueba».
- Cambios: copia de prueba en Cloudflare con su propia base de datos, sin cobro y fuera de buscadores. Trabajos cambia a los dos que eligió Emi. Dos auditorías independientes, una de seguridad y otra de diseño y textos, y se corrigió lo comprobado. Servidor: la tecla Enter mandaba al pago oculto y no guardaba el mensaje; un aviso que fallaba frenaba a los demás; quien no terminaba de pagar no aparecía en ningún aviso; las devoluciones en desorden o parciales no quedaban anotadas; corregir un dato y reenviar perdía la corrección; el límite de envíos se evadía con IPv6 y ahora también cuenta la base; el registro de visitas guardaba la dirección de internet y se apagó; el pago exige tener publicado lo que se paga aparte. Diseño: el dibujo 3D salía cortado abajo por el alto de la barra; los planes cerrados dicen qué son y que abren; la portada ya no junta el precio de Presencia con funciones de otros planes; regresa lo que incluye cada mantenimiento, que está en el sitio vigente y faltaba aquí; menú completo desde 560 px; pie en una línea. Buscador: cinco respuestas nuevas con lo que ya dicen los planes y diecinueve preguntas más en la prueba. Los precios no se tocaron.
- Archivos: `servidor/`, `datos/0002_devoluciones.sql`, `fuente/`, `herramientas/incrustar.mjs`, `herramientas/listo.mjs`, `herramientas/revisar-pagina.mjs`, `pruebas/`, `wrangler.jsonc`, `wrangler.prueba.jsonc`, `package.json`, `.gitignore`, `DESIGN.md`, `README.md`, `docs/LANZAMIENTO.md`, `docs/PLAN-REDISENO.md`.
- Verificación: `npm run probar` → 33 de 33; `node pruebas/recorrido.mjs` con Stripe simulado → 14 de 14; `revisar-pagina.mjs` en la copia en línea, inicio, condiciones, privacidad y gracias → nada por arreglar, solo avisa que está fuera de buscadores a propósito; en línea también triple clic, tecla Enter, pérdida de conexión, zoom al 200 %, letra al doble e internet lento → aprobado. Se borraron de la base solo los mensajes de estas pruebas.
- No ejecutado: teléfono real, Safari, Firefox, lector de pantalla, Stripe real y correo real.
- Pendiente: decisión de Emi sobre precios, dominio, WhatsApp, correo, domicilio, costos de lo que se paga aparte, y visto bueno a condiciones y privacidad.

## 2026-12-29 · Página completa en negro, con servidor, cobro y revisor

- Agente: Claude Code (sesión en la nube con Emi)
- Solicitud: Emi, 29/12/2026, en chat: aprobó «Dos trazos», la pidió en negro, simétrica, con títulos que no suenen a plantilla y sin dos puntos, conectada con su canal, segura, con todos los botones funcionando y lista para publicarse. También pidió guardar cómo se llegó a la idea.
- Cambios: página completa en `fuente/` (portada, planes, trabajos, quién la hace, preguntas, contacto, condiciones, privacidad, gracias y 404) escrita en HTML y armada con `herramientas/construir.mjs`. Servidor en `servidor/` para Cloudflare Workers con base D1, que recibe mensajes, cobra con Stripe, avisa por correo y borra a los doce meses. Tres figuras nuevas y dos corregidas para que sean simétricas. `herramientas/revisar-pagina.mjs` revisa cualquier página y `herramientas/listo.mjs` dice qué falta para publicar. `herramientas/vista-previa.mjs` arma la copia privada que Emi ve en su teléfono. `DESIGN.md` pasa a la versión 2. Se retira `estudio/`, sustituido por la página. `main` y el sitio publicado no se tocaron.
- Archivos: `fuente/`, `servidor/`, `datos/`, `herramientas/`, `pruebas/`, `marca/sd-3d.png`, `wrangler.jsonc`, `package.json`, `package-lock.json`, `.gitignore`, `.github/workflows/pruebas.yml`, `DESIGN.md`, `README.md`, `docs/LANZAMIENTO.md`, `docs/PLAN-REDISENO.md`, `estudio/` (retirado).
- Verificación: `npm run probar` → 24 de 24; `node pruebas/recorrido.mjs` con el servidor de Cloudflare en local y Stripe simulado → 12 de 12; `revisar-pagina.mjs` en inicio, condiciones, privacidad, gracias y 404 → nada por arreglar en siete tamaños, con cada botón y enlace, teclado, axe, sin JavaScript y sin 3D; el revisor detecta las fallas de una página rota a propósito; linter de `DESIGN.md` → 0 errores.
- No ejecutado: teléfono real, Safari, Firefox, lector de pantalla, Stripe real y correo real. No pasó por Figma. No se creó nada en Cloudflare ni en Stripe.
- Pendiente: dominio, WhatsApp, correo, domicilio para cobrar en línea, permiso de Vicente Diablo, precios definitivos, visto bueno a condiciones y privacidad, y autorización para publicar.

## 2026-12-29 · Rediseño «Dos trazos»: sistema de diseño, plan y estudio

- Agente: Claude Code (sesión en la nube con Emi)
- Solicitud: Emi, 28/12/2026, en chat: decir en qué estábamos y qué continúa, hacer el `DESIGN.md` minimalista, natural y sin apariencia de plantilla, con three.js y animación, y generar el plan. Es el pedido expreso de cambio visual que exige `ia/REGLAS.md`.
- Cambios: propuesta nueva, separada de la reconstrucción del 12/11. `DESIGN.md` fija idea, valores, proporción, 3D, movimiento, voz, componentes y accesibilidad. `docs/PLAN-REDISENO.md` trae diagnóstico, estructura, fases, pruebas, riesgos y decisiones. `estudio/` es una muestra funcional de portada y planes; lleva `noindex` y no es el sitio. `README.md` e `INSPECCION-PUBLICA.md` aclaran que la copia estática no se parece al sitio publicado. No se modificó ninguna página existente ni el sitio publicado.
- Archivos: `DESIGN.md`, `docs/PLAN-REDISENO.md`, `estudio/index.html`, `estudio/estudio.css`, `estudio/estudio.js`, `estudio/trazo.js`, `estudio/figuras.js`, `estudio/fuentes/dm-sans-latin.woff2`, `README.md`, `docs/INSPECCION-PUBLICA.md`, `CHANGELOG.md`.
- Verificación: linter de `@google/design.md` 0.5.0 → aprobado (0 errores, 0 avisos); exportación a variables de diseño → aprobado; consola del estudio en Chromium → sin errores; axe 4.10.2 (WCAG 2.2 AA y buenas prácticas) en 390 y 1440 px → 0 fallas; desborde lateral en 320, 360, 390, 768, 1024, 1440 y 1920 px → ninguno; sin three.js → queda el dibujo plano en las cuatro figuras; peso del 3D empacado → 115 KB en brotli; `python3 -m unittest discover -s ia -p 'test_*.py'` y `python3 ia/verificar.py ci` → aprobado.
- No ejecutado: teléfono real, Safari, Firefox, tarjeta gráfica real y lector de pantalla. En el estudio la lista de planes necesita JavaScript; en la página final irá escrita en HTML. No pasó por Figma: no está conectado.
- Pendiente: visto bueno de Emi y las ocho decisiones de `docs/PLAN-REDISENO.md`, sección 7.

## 2026-11-25 · Control automático entre IA (registro y secretos)

- Agente: claude.ai (sesión en la nube desde Claude in Chrome, claude-opus-5-5)
- Solicitud: Emi, 25/11/2026, en chat: instalar los frenos del protocolo común donde faltan («sí»), a partir de la auditoría del Guardián de la Matriz (`lianfixx/MATRIZ`, `docs/GUARDIAN.md`).
- Cambios: control ligero del protocolo común, el mismo que usan X, TikTok, LinkedIn, Instagram y REDES. `ia/verificar.py` (`inicio` y `ci`) y el workflow `control-ia.yml`: en cada push, registro con «Agente:» y revisión de lo agregado (llaves, contraseñas, CURP, tarjetas, archivos de credenciales). No instala hooks ni cambia las reglas propias de este repositorio.
- Archivos: `ia/verificar.py`, `ia/test_verificar.py`, `.github/workflows/control-ia.yml`, `ia/REGLAS.md` (sección «Qué se aplica solo»), `CHANGELOG.md`.
- Verificación: `python3 -m unittest discover -s ia -p 'test_*.py'` → aprobado (5); `python3 ia/verificar.py ci` sobre este commit → aprobado.
- Pendiente: ninguno.

## 2026-11-12 · Inicialización documental del repositorio
- Agente: ChatGPT (GPT-6)
- Solicitud: autorización del propietario para recuperar y documentar los seis proyectos web; creación de repositorios públicos para los proyectos 4, 5 y 6.
- Cambios: incorporación de reglas de continuidad, preservación de diseño, seguridad y estado honesto de recuperación.
- Archivos: README.md, AGENTS.md, ia/REGLAS.md, ia/PROTOCOLO.md, CHANGELOG.md.
- Verificación: escritura inicial en GitHub → confirmada; revisión funcional del sitio → no ejecutada.
- Pendiente: inventariar fuentes y recursos originales; recuperar o reconstruir implementación con evidencia; añadir pruebas.


## 2026-11-12 · Reconstrucción inicial de la landing comercial
- Agente: ChatGPT (GPT-6)
- Solicitud: recuperar y documentar el sitio público de Sistemas Digitales, conservando identidad y comportamiento observable.
- Cambios: se añadió una landing estática reconstruida con planes, alcances, FAQ, demostración interactiva y formulario que prepara un correo local; no procesa pagos ni envía datos a servidor.
- Archivos: `index.html`.
- Verificación: escritura en GitHub → confirmada; pruebas de navegador, formulario y comparación visual → no ejecutadas.
- Pendiente: recuperar el texto legal íntegro, rutas originales de contratación/privacidad, assets y confirmar precios vigentes antes de producción.


## 2026-11-12 · Asistente y condiciones del servicio
- Agente: ChatGPT (GPT-6)
- Solicitud: recuperar rutas públicas y documentación de Sistemas Digitales.
- Cambios: se añadió la página interactiva con 12 capacidades del asistente y filtros; se incorporó transcripción de las diez secciones de condiciones públicas, versión sd-2026-09-05.
- Archivos: `asistente.html`, `terminos.html`.
- Verificación: escrituras en GitHub → confirmadas; comparación visual y pruebas de interacción → no ejecutadas.
- Pendiente: recuperar el aviso de privacidad completo y el flujo de contratación; confirmar si la versión pública sigue vigente.


## 2026-11-12 · Documentación de inspección pública
- Agente: ChatGPT (GPT-6)
- Solicitud: recuperación completa y documentada de los seis proyectos web.
- Cambios: Inspección de landing, 12 capacidades del asistente y condiciones públicas; registro de límites y rutas por recuperar.
- Archivos: `docs/INSPECCION-PUBLICA.md`.
- Verificación: archivo escrito y releído por GitHub → confirmado; auditoría visual independiente → no ejecutada.
- Pendiente: resolver las fuentes originales, assets y pruebas indicadas en el informe.


## 2026-11-12 · Aviso de privacidad y solicitud de plan
- Agente: ChatGPT (GPT-6)
- Solicitud: recuperar las rutas públicas de Sistemas Digitales.
- Cambios: se transcribió el aviso de privacidad público versión 1.2 (5/09/2026) y se añadió un flujo de solicitud que prepara un correo; no procesa pagos ni formaliza contratos.
- Archivos: `privacidad.html`, `contratar.html`.
- Verificación: escrituras en GitHub → confirmadas; prueba de formulario y revisión legal independiente → no ejecutadas.
- Pendiente: validar vigencia del aviso y condiciones, verificar links y comparar visualmente.


## 2026-11-12 · Enlaces internos de contratación y asistente
- Agente: ChatGPT (GPT-6)
- Solicitud: completar navegación reconstruida de Sistemas Digitales.
- Cambios: las tarjetas de planes llevan a la solicitud de plan y la navegación ofrece acceso al catálogo de 12 capacidades.
- Archivos: `index.html`.
- Verificación: actualización en GitHub → confirmada; navegación real en navegador → no ejecutada.
- Pendiente: probar rutas y parámetros de plan.


## 2026-11-12 · Protección de archivos privados
- Agente: ChatGPT (GPT-6)
- Solicitud: recuperación y documentación segura de los proyectos.
- Cambios: se añadió `.gitignore` para excluir entornos, claves, certificados, bases de datos y artefactos privados; `.env.example` contiene solo nombres o comentarios y valores de sustitución ficticios.
- Archivos: `.gitignore`, `.env.example`.
- Verificación: archivos escritos en GitHub → confirmados; escaneo automático de secretos → no ejecutado.
- Pendiente: ejecutar escáner de secretos y configurar variables protegidas si se incorporan integraciones reales.


## 2026-11-12 · README actualizado
- Agente: ChatGPT (GPT-6)
- Solicitud: recuperar y documentar los seis sitios web.
- Cambios: el README enumera los archivos implementados y distingue reconstrucción de fuente original, integraciones desactivadas y pendientes.
- Archivos: `README.md`.
- Verificación: actualización en GitHub → confirmada; ejecución de build y comparación visual → no ejecutadas.
- Pendiente: validar en navegador y completar recuperación de activos originales.


## 2026-11-12 · Preselección de plan
- Agente: ChatGPT (GPT-6)
- Solicitud: completar navegación de contratación.
- Cambios: `contratar.html` interpreta el parámetro `?plan=` y selecciona el plan coincidente.
- Archivos: `contratar.html`.
- Verificación: actualización en GitHub → confirmada; prueba en navegador → no ejecutada.
- Pendiente: comprobar los tres parámetros de plan en navegador.
