---
version: alpha
name: Sistemas Digitales
description: Dos trazos sobre blanco. El monograma SD es un par de cables trenzados que se sueltan y se vuelven a dibujar como lo que cada plan resuelve.
colors:
  primary: "#111111"
  on-primary: "#ffffff"
  primary-hover: "#2f2f2f"
  surface: "#ffffff"
  on-surface: "#111111"
  on-surface-muted: "#5f5f5f"
  outline: "#e2e2e2"
  trazo: "#1c1c1c"
  field-outline: "#767676"
  error: "#b3261e"
typography:
  display:
    fontFamily: DM Sans
    fontSize: 72px
    fontWeight: 500
    lineHeight: 1.04
    letterSpacing: -0.045em
  headline:
    fontFamily: DM Sans
    fontSize: 42px
    fontWeight: 500
    lineHeight: 1.04
    letterSpacing: -0.045em
  plan:
    fontFamily: DM Sans
    fontSize: 42px
    fontWeight: 500
    lineHeight: 1.04
    letterSpacing: -0.045em
  lead:
    fontFamily: DM Sans
    fontSize: 19px
    fontWeight: 400
    lineHeight: 1.45
  body:
    fontFamily: DM Sans
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: DM Sans
    fontSize: 17px
    fontWeight: 500
    lineHeight: 1.2
  detail:
    fontFamily: DM Sans
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.55
  sm:
    display:
      fontFamily: DM Sans
      fontSize: 36px
      fontWeight: 500
      lineHeight: 1.04
      letterSpacing: -0.045em
    headline:
      fontFamily: DM Sans
      fontSize: 28px
      fontWeight: 500
      lineHeight: 1.04
      letterSpacing: -0.045em
    plan:
      fontFamily: DM Sans
      fontSize: 28px
      fontWeight: 500
      lineHeight: 1.04
      letterSpacing: -0.045em
rounded:
  field: 12px
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 32px
  xl: 64px
  xxl: 144px
  sm-margin: 20px
  lg-margin: 80px
  touch: 44px
motion:
  state-change:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0.7, 0.2, 1)
  surface-enter:
    duration: 550ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0.7, 0.2, 1)
  trazo-redraw:
    duration: 1150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.65, 0, 0.35, 1)
  trazo-awaken:
    duration: 1700ms
    delay: 80ms
    timingFunction: cubic-bezier(0.65, 0, 0.35, 1)
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: 28px
    height: 52px
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.on-primary}"
  plan-row:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.plan}"
    padding: 22px
  plan-row-closed:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface-muted}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    height: 52px
  field-border:
    backgroundColor: "{colors.field-outline}"
    height: 1px
  plan-divider:
    backgroundColor: "{colors.outline}"
    height: 1px
  trazo-mark:
    backgroundColor: "{colors.trazo}"
    rounded: "{rounded.full}"
    width: 14px
    height: 4px
  field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body}"
    rounded: "{rounded.field}"
    height: 52px
  field-error:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.error}"
---

# Sistemas Digitales, sistema de diseño

Versión 2, 29 de diciembre de 2026. Emi aprobó la dirección «Dos trazos» ese día («le diste en el punto exacto») y pidió que fuera negra, simétrica y con textos más naturales. La referencia viva es `fuente/`. Si este documento y la página se contradicen, se corrige uno de los dos en el mismo commit.

Los títulos de sección van en inglés porque así los reconocen las herramientas que leen este formato. Los valores del encabezado son los que mandan; el texto explica cómo usarlos.

## Overview

**La idea.** El monograma SD ya son dos trazos. Aquí son dos cables de verdad, trenzados, con funda en las puntas. En la portada forman las letras. Cuando alguien abre un plan, los mismos dos cables se sueltan y se dibujan como lo que ese plan resuelve: un local, una cita, una conversación. En la sección del canal forman la pantalla con el botón de reproducir, en contacto un sobre y, cuando llega el mensaje, una palomita. Nunca aparece un tercer cable ni se cambia de objeto.

**Por qué esa idea y no otra.** Un cable conecta sistemas, que es lo que se vende. El trenzado se ve hecho a mano. Y sale del logotipo, así que no le queda a nadie más.

**Para quién.** Dueños de negocios en México que quieren página, agenda, cobros o asistente, y que deciden desde el teléfono, con prisa y con dudas de precio.

**Qué debe sentir.** Que lo hizo alguien con criterio, que está claro cuánto cuesta y que apretar el botón no tiene riesgo.

**Los cinco principios, en orden.** Si dos chocan, gana el primero.

1. **Se entiende en cinco segundos.** Qué es, para quién, cuánto cuesta y qué sigue, sin mover la página.
2. **Un solo protagonista.** Los trazos sorprenden; todo lo demás se queda quieto y deja leer.
3. **El movimiento explica.** Si al quitar una animación no se pierde nada, sobra.
4. **Nada de relleno.** Cada texto, línea y espacio tiene un trabajo.
5. **Verdad comprobable.** Solo precios vigentes, funciones que existen y trabajos reales con permiso.

## Colors

Blanco y negro. El logotipo es literalmente negro (Emi, 29/12/2026) y no hay color de acento. El único color aparece en los trabajos, que son capturas reales, y en los errores.

| Uso | Valor | Contraste sobre blanco | Regla |
|---|---|---|---|
| Tinta (`primary`) | `#111111` | 18.88:1 | Texto y botón principal |
| Trazo (`trazo`) | `#1c1c1c` | 17.04:1 | Cables y viñetas. Un punto más claro que la tinta para que se lea el tejido |
| Gris (`on-surface-muted`) | `#5f5f5f` | 6.39:1 | Texto secundario y planes cerrados |
| Borde de campo (`field-outline`) | `#767676` | 4.54:1 | Contorno de campos y opciones |
| Línea (`outline`) | `#e2e2e2` | 1.30:1 | Solo separa, nunca es la única señal de algo |
| Error (`error`) | `#b3261e` | 6.54:1 | Mensajes de error, siempre con texto |

Fondo blanco puro. Negro es el objeto, no la pantalla. Si el teléfono apaga el 3D queda el dibujo plano, nunca un cuadro negro.

## Typography

**DM Sans**, variable, de 300 a 600, servida desde el propio sitio en un solo archivo de 37 KB. Es la letra que la marca ya usa. Una sola familia; la jerarquía sale del tamaño y del espacio.

- Títulos en peso 500, muy juntos (`-0.045em`), interlínea 1.04, repartidos con `text-wrap: balance`.
- Los tamaños son fluidos. Portada `clamp(36px, 4.6vw, 72px)`. Sección y plan comparten `clamp(28px, 3vw, 42px)`, porque se leen en la misma línea.
- Texto a 17 px. Nada por debajo de 15 px. En el código van en `rem`, para que crezcan si la persona agranda la letra de su navegador.
- Renglones de 75 caracteres en promedio, con párrafos de 36 em como máximo. Ninguna palabra sola al final.
- Precios con cifras de ancho fijo (`tabular-nums`), alineados a la derecha.
- Solo mayúscula inicial. Sin cursivas en títulos, sin etiquetas pequeñas arriba de los títulos, sin letra monoespaciada.

## Layout

**Dos mitades iguales.** Toda la página usa la misma retícula de dos columnas idénticas. A la izquierda el título y el objeto, a la derecha lo que se lee. Todo lo que se lee empieza en una de dos líneas verticales, el margen o el eje. El menú y el pie también. Lo que va en par se reparte en mitades iguales.

- Margen lateral fluido, `clamp(20px, 5vw, 80px)`, con un ancho máximo de contenido de 1400 px.
- Separación entre columnas `clamp(24px, 4vw, 64px)`. La columna derecha llega siempre al margen derecho.
- En reposo los cables miran de frente, con sus líneas derechas. Solo se inclinan cuando el puntero los mueve.
- Si un cable cierra sobre sí mismo, la separación entre sus puntas va arriba y al centro.
- Escala de espacios 4, 8, 16, 32, 64 y 144. Navegación de 76 px en computadora, 64 px en teléfono y tableta y 56 px en teléfono acostado.
- La portada llena la pantalla, con el objeto arriba y promesa, acción y precio abajo.
- **Teléfono parado (menos de 700 px).** Una columna, un solo margen. En planes el objeto se queda arriba mientras se lee.
- **Tableta y teléfono acostado.** Dos mitades, igual que en computadora. Con poca altura la portada pone el objeto a la izquierda y la promesa a la derecha, para que el botón se vea sin bajar.
- Los cortes de pantalla van en `em` y no en píxeles. Con la letra al doble, una computadora se acomoda como tableta.
- Botones, campos y precio van lado a lado mientras quepan enteros. Cuando no, bajan de renglón. Nunca se parte una palabra.
- Lo que cambia al pasar el puntero solo existe donde hay puntero. En un teléfono el botón no se queda pintado después de tocarlo.
- El lienzo mide lo más alto que puede ser la pantalla, así el dibujo no brinca cuando el teléfono esconde su barra de direcciones.
- El lienzo vive dentro del hueco del dibujo y baja junto con el texto. Solo se suelta mientras el objeto viaja de la portada a los planes.
- Al bajar se mueve la cámara, no el objeto. El tejido y la sombra se rehacen solo cuando cambia la figura.
- El 3D se prepara por pasos después de pintar la página, con el dibujo plano a la vista. Nada bloquea el primer toque.
- Planes y preguntas abren en medio segundo en todos los navegadores. Donde el navegador no sabe animar hasta una altura automática, lo hace `sitio.js`.
- Todo cambio visual pasa por `npm run tamanos`, que mide 954 pantallas de 256 a 3900 px con cada estado abierto, letra de hasta 200 % y zoom de hasta 400 %. Después, `npm run revisar`, que también cuenta cuántas líneas de arranque hay. Hoy son dos.

## Elevation & Depth

Solo los cables tienen volumen y sombra. La interfaz es plana y se separa con espacio y líneas de 1 px. Sin sombras en botones o cajas, sin vidrio, sin desenfoques, sin degradados.

La luz imita una foto de producto: cuarto blanco, un difusor grande arriba a la izquierda y otro a la derecha. La sombra cae siempre abajo a la derecha, suave, al 13 %.

**Reglas del objeto 3D**

- Material: cable textil trenzado, negro y mate, con funda en cada punta. El tejido se calcula en código, sin imágenes. Si se ve como globo, plástico o cromo, está mal.
- Siempre dos trazos. Caja de 240 × 160, la misma del logotipo. Grosor 8.5 en las letras y 5.6 en las figuras.
- Las figuras viven en `fuente/js/figuras.js` y alimentan el 3D y el dibujo plano.
- El objeto ocupa un hueco real de la página y viaja con él. No tapa texto ni roba clics.
- No es contenido: lectores de pantalla lo ignoran y la página se entiende completa sin él.

**Presupuesto y respaldo**

- El 3D pesa hoy 115 KB comprimido (brotli) y se carga después del texto. Tope: 130 KB.
- Densidad de pantalla máxima de 2. Dibuja solo cuando algo se mueve; en reposo, cero cuadros.
- Sin WebGL, sin red o con error, queda el mismo dibujo en plano. Nunca un hueco vacío ni un aviso de carga.

## Shapes

- Botones en píldora completa. Repiten la punta redondeada del cable.
- Campos de formulario con esquina de 12 px.
- Líneas de 1 px, rectas, de margen a margen de su columna.
- Iconos solo si hacen falta, dibujados con trazo de punta redonda del mismo grosor. Nunca emojis ni signos en su lugar.
- El logotipo no se deforma, no se inclina en plano y no se pone sobre fotos.

## Motion & Micro-interaction

**Un solo momento fuerte: los cables se vuelven a dibujar.** Lo demás responde rápido y se calla.

| Qué | Cuándo | Tiempo | Cómo |
|---|---|---|---|
| Despertar | Al entrar, una vez | 1.7 s | El logotipo plano gana volumen en su lugar y una onda lo recorre |
| Redibujar | Al abrir un plan o cambiar de sección | 1.15 s | Los cables se sueltan hacia el frente y toman la figura nueva, de una punta a la otra |
| Doblez | Con el puntero cerca | Resorte | El cable cede y regresa; también se inclina hacia el puntero |
| Viaje | Al bajar de la portada a los planes | Lo marca el dedo | El objeto pasa de un hueco al otro. En las secciones siguientes ya lo espera dibujado |
| Abrir plan | Clic, toque o teclado | 0.55 s | Se abre, el anterior se cierra y el nombre elegido no se pierde de vista |
| Botón | Al pasar encima | 0.25 s | Sube 2 px |

- El primer texto se lee sin esperar ninguna animación.
- Nada se repite en ciclo, nada parpadea, nada aparece «desvaneciéndose hacia arriba» en cada sección.
- No se secuestra el desplazamiento.
- **Movimiento reducido:** con esa preferencia activa, las figuras cambian al instante y no hay onda, doblez ni inclinación.
- Un video o animación aparte solo entra si explica algo que los cables no pueden, por ejemplo una conversación real con el asistente.

## Voice & Content Strategy

- **Trato:** de tú, en todo el sitio, también en errores y correos automáticos.
- **Tono:** directo y tranquilo, como quien ya lo ha hecho. Sin exclamaciones, sin «potencia», «impulsa», «lleva al siguiente nivel» ni «soluciones integrales».
- **Quién habla:** Emiliano, en primera persona. «Hago páginas», «te contesto», «cuéntame».
- **Título de la portada:** dice lo que cambia para el negocio. «La página de tu negocio, lista para recibir clientes.»
- **Títulos de sección:** la palabra que cualquiera usaría para encontrarla. «Planes», «Trabajos», «Quién la hace», «Preguntas», «Contacto». Sin lemas, sin dos puntos, sin «no es X, es Y» y sin frases partidas en dos con punto.
- **Puntuación:** sin dos puntos de adorno ni rayas largas en ningún texto de la página.
- **Botones:** verbo y resultado. «Ver planes», «Contratar», «Tengo dudas», «Mandar mensaje». Nunca «Más información» ni «Enviar» a secas.
- **Nombres fijos:** plan, Presencia, Conversión, Sistema, asistente, mantenimiento. No alternar con paquete, bot o membresía.
- **Dinero:** `$7,900`, y una sola vez por sección que está en pesos y con IVA. Todos los precios salen de `fuente/planes.mjs`. Lo que se paga aparte se dice junto al precio.
- **Plazos:** días hábiles y rango real, «7 a 10 días hábiles».
- **Errores:** qué pasó y qué hacer. «No se pudo enviar. Lo que escribiste sigue aquí, intenta de nuevo.»
- **Prohibido inventar:** testimonios, cifras, logotipos de clientes, urgencia o funciones que no estén operando.
- La página no lleva créditos de herramientas ni frases de cómo se hizo.

## Components

Todos con estados normal, encima, foco, presionado, deshabilitado y, donde toque, cargando, error y listo.

- **Botón principal.** Píldora de tinta, 52 px de alto. Cuando hay dos caminos van en par y del mismo tamaño, el decidido en negro y el que tiene dudas en blanco con contorno.
- **Lista de planes.** Como el menú de un restaurante: nombre a la izquierda, precio a la derecha, línea debajo. Uno abierto a la vez, Presencia al entrar. Cerrado también se lee su frase, y el mismo «+» de las preguntas dice que abre. Adentro van lo que suma, entrega, mantenimiento con lo que cubre, alcance completo y botón. Usa `<details name="plan">`, así que funciona con teclado y sin JavaScript.
- **Marca de trazo.** Rayita de 14 × 4 px en el color del trazo, para lo que un plan agrega. Lo heredado va en gris.
- **Trabajos.** Dos, en mitades iguales. Captura real, nombre y qué hace. Enlace al sitio. Los elige Emi, y hoy son Nepantla Joven y Vicente Diablo. Antes de escribir el texto se abre cada página y se comprueba qué hace ese día. Si es un proyecto propio se dice.
- **Preguntas.** El mismo patrón de lista de los planes. Al lado, un buscador que contesta solo con respuestas ya escritas y corre en el navegador. Si no sabe, pasa la pregunta al mensaje.
- **Formulario.** Etiqueta siempre visible arriba del campo, 52 px de alto, error debajo del campo, y lo escrito nunca se borra. Pide lo mínimo para contestar.
- **Pie.** Quién vende, domicilio, teléfono, correo, privacidad y condiciones.

**Accesibilidad mínima, sin excepción**

- WCAG 2.2 AA. Texto 4.5:1, gráficos y bordes de campos 3:1.
- Zona de toque de 44 × 44 px o más.
- Foco visible: contorno de tinta de 2 px, separado 4 px.
- «Ir al contenido» como primer elemento del teclado.
- Todo se usa con teclado y se lee con zoom de 200 %.

**Pasarlo a Figma.** Los valores del encabezado se exportan al formato estándar de variables:

```bash
npx @google/design.md export --format dtcg DESIGN.md > tokens.json
```

Ese archivo se importa como variables en Figma. Se dibujan tres marcos, 390, 768 y 1440, con las piezas de esta sección y la captura del 3D en su hueco. Figma sirve para ajustar proporciones y textos; el movimiento se revisa en la página, porque ahí es real. Esta versión no pasó por Figma.

## Do's and Don'ts

**Sí**

- Sí dejar aire: ante la duda, quitar un elemento antes que achicar el espacio.
- Sí comprobar cada precio y función contra la fuente vigente el día que se publica.
- Sí revisar en un teléfono real antes de aprobar.
- Sí proponer una figura nueva hecha con los mismos dos trazos cuando un tema nuevo la merezca.

**No**

- No usar tres tarjetas iguales, cifras gigantes, etiquetas sobre los títulos ni numeración 01, 02, 03.
- No usar fondo crema, degradados, vidrio, brillos, sombras de caja ni bordes de color a un costado.
- No poner una segunda pieza 3D, partículas, cursor propio ni música.
- No usar fotos de catálogo, caras generadas ni pantallas inventadas.
- No meter un color de acento.
- No agregar otra letra.
- No copiar la composición de una plantilla. Una plantilla puede prestar una técnica, nunca la forma de la página.

**Prueba antes de aprobar.** Tapa el logotipo. Si la página podría ser de otro negocio, todavía no está.

## Cómo se llegó a la idea

Queda escrito porque Emi pidió guardar el camino. Sirve para repetirlo en otra marca.

1. **Mirar lo que la marca ya tenía.** El monograma SD publicado son dos líneas de grosor parejo. La copia del repositorio no lo mostraba, hubo que abrir el sitio vivo.
2. **Decir qué hace el negocio con una acción.** Conecta cosas sueltas, como página, agenda, cobro y mensajes.
3. **Cruzar las dos cosas.** ¿Qué objeto es una línea y conecta? Un cable. El logotipo pasó a ser dos cables.
4. **Darle un trabajo.** Los mismos dos cables se dibujan como lo que hace cada plan. Así el movimiento explica y no adorna.
5. **Comparar materiales.** El tubo liso parecía globo de plantilla. Trenzado, mate y con fundas parece un objeto que existe.
6. **Quitar todo lo demás.** Con un objeto fuerte, el resto puede ser blanco, letra y aire.
7. **Mirarlo de verdad.** Capturas en cada tamaño, una por una. Ahí salieron las rayas de sombra sobre el texto, el SD ladeado y las columnas disparejas que ninguna prueba marcaba.
