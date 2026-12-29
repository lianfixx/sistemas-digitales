---
version: alpha
name: Sistemas Digitales
description: Dos trazos sobre blanco. El monograma SD es un par de cables trenzados que se sueltan y se vuelven a dibujar como lo que cada plan resuelve.
colors:
  primary: "#111111"
  on-primary: "#ffffff"
  primary-hover: "#2b2b2b"
  surface: "#ffffff"
  on-surface: "#111111"
  on-surface-muted: "#5f5f5f"
  outline: "#e2e2e2"
  trazo: "#12a150"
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
    fontSize: 58px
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
      fontSize: 34px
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
  xxl: 120px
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

Versión 1, 29 de diciembre de 2026. Propuesta: la dirección «Dos trazos» espera el visto bueno de Emi. La referencia viva es `estudio/`; si este documento y el estudio se contradicen, se corrige uno de los dos en el mismo commit.

Los títulos de sección van en inglés porque así los reconocen las herramientas que leen este formato. Los valores del encabezado son los que mandan; el texto explica cómo usarlos.

## Overview

**La idea.** El monograma SD ya son dos trazos. Aquí son dos cables de verdad, trenzados, con funda en las puntas. En la portada forman las letras. Cuando alguien abre un plan, los mismos dos cables se sueltan y se dibujan como lo que ese plan resuelve: un local, una cita, una conversación. Nunca aparece un tercer cable ni se cambia de objeto.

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

Blanco, tinta y un color. El color vive en el trazo y en las marcas pequeñas; nunca en letras ni en fondos.

| Uso | Valor | Contraste sobre blanco | Regla |
|---|---|---|---|
| Tinta (`primary`) | `#111111` | 18.88:1 | Texto, botón principal, fundas de los cables |
| Gris (`on-surface-muted`) | `#5f5f5f` | 6.39:1 | Texto secundario y planes cerrados |
| Línea (`outline`) | `#e2e2e2` | 1.30:1 | Solo separa; nunca es la única señal de algo |
| Trazo (`trazo`) | `#12a150` | 3.37:1 | Cables, viñetas y selección. Alcanza para gráficos (3:1), no para texto (4.5:1) |
| Error (`error`) | `#b3261e` | 6.54:1 | Mensajes de error, siempre con texto |

Se recomienda verde porque pasa el mínimo de contraste para gráficos; amarillo `#ffb000` (1.83:1) y naranja `#ff6a1a` (2.87:1) no lo pasan. El estudio trae los cuatro colores para compararlos. **El selector de color no va en la página final.**

Fondo blanco puro. El crema quedó descartado: es el fondo por inercia de las páginas generadas.

## Typography

**DM Sans**, variable, de 300 a 600, servida desde el propio sitio en un solo archivo de 37 KB. Es la letra que la marca ya usa. Una sola familia; la jerarquía sale del tamaño y del espacio.

- Títulos en peso 500, muy juntos (`-0.045em`), interlínea 1.04, repartidos con `text-wrap: balance`.
- Los tamaños son fluidos. Portada: `clamp(36px, 4.9vw, 72px)`. Sección: `clamp(34px, 4vw, 58px)`. Plan: `clamp(28px, 3vw, 42px)`.
- Texto a 17 px. Nada por debajo de 15 px.
- Renglones de 34 a 44 caracteres junto a la escena y de 65 a 75 en textos largos.
- Precios con cifras de ancho fijo (`tabular-nums`), alineados a la derecha.
- Solo mayúscula inicial. Sin cursivas en títulos, sin etiquetas pequeñas arriba de los títulos, sin letra monoespaciada.

## Layout

**Proporción.** La página se parte en dos: a un lado el objeto, al otro lo que se lee. En planes la relación es 1.05 a 1; en la base de la portada, 1.5 a 1. No hay retícula de tarjetas.

- Margen lateral fluido, `clamp(20px, 5vw, 80px)`. Texto, logotipo y precios caen sobre esa misma línea.
- Espacios de la escala 4, 8, 16, 32, 64, 120. Entre secciones, el doble que dentro de ellas.
- Navegación de 76 px en computadora y 64 px en teléfono.
- La portada llena la pantalla: objeto arriba, promesa y acción abajo. El precio se ve sin mover la página.
- En planes, la escena se queda fija mientras la lista avanza.
- **Teléfono (hasta 860 px).** Una columna. La escena ocupa 34 % del alto y se queda arriba mientras se leen los planes.
- Probado sin desborde lateral en 320, 360, 390, 768, 1024, 1440 y 1920 px. Toda pantalla nueva pasa por esa lista.

## Elevation & Depth

Solo los cables tienen volumen y sombra. La interfaz es plana y se separa con espacio y líneas de 1 px. Sin sombras en botones o cajas, sin vidrio, sin desenfoques, sin degradados.

La luz imita una foto de producto: cuarto blanco, un difusor grande arriba a la izquierda y otro a la derecha. La sombra cae siempre abajo a la derecha, suave, al 13 %.

**Reglas del objeto 3D**

- Material: cable textil trenzado, mate, con funda negra en cada punta. El tejido se calcula en código, sin imágenes. Si se ve como globo, plástico o cromo, está mal.
- Siempre dos trazos. Caja de 240 × 160, la misma del logotipo. Grosor 8.5 en las letras y 5.6 en las figuras.
- Las figuras viven en `estudio/figuras.js` y alimentan el 3D y el dibujo plano.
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
| Viaje | Al bajar de la portada a los planes | Lo marca el dedo | El objeto pasa de un hueco al otro |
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
- **Títulos:** dicen lo que cambia para el negocio, no un lema. Referencia: «La página de tu negocio, lista para recibir clientes.»
- **Botones:** verbo y resultado. «Ver planes», «Elegir Conversión», «Enviar mi solicitud». Nunca «Más información» ni «Enviar» a secas.
- **Nombres fijos:** plan, Presencia, Conversión, Sistema, asistente, mantenimiento. No alternar con paquete, bot o membresía.
- **Dinero:** `$7,900 MXN, IVA incluido`. Lo que se paga aparte se dice junto al precio.
- **Plazos:** días hábiles y rango real, «7 a 10 días hábiles».
- **Errores:** qué pasó y qué hacer. «No pudimos enviar tu solicitud. Tus datos siguen aquí; intenta de nuevo.»
- **Prohibido inventar:** testimonios, cifras, logotipos de clientes, urgencia o funciones que no estén operando.
- La página no lleva créditos de herramientas ni frases de cómo se hizo.

## Components

Todos con estados normal, encima, foco, presionado, deshabilitado y, donde toque, cargando, error y listo.

- **Botón principal.** Píldora de tinta, 52 px de alto. Uno por pantalla. La acción secundaria es un enlace subrayado.
- **Lista de planes.** Como el menú de un restaurante: nombre a la izquierda, precio a la derecha, línea debajo. Uno abierto a la vez, Presencia al entrar. Adentro van la promesa en una frase, lo que suma, entrega, mantenimiento, alcance completo y botón. Usa `<details name="plan">`, así que funciona con teclado y sin JavaScript.
- **Marca de trazo.** Rayita de 14 × 4 px en el color del trazo, para lo que un plan agrega. Lo heredado va en gris.
- **Conversación del asistente.** Un intercambio completo y corto, escrito como hablan los clientes. Se avanza tocando respuestas. Dice que es un ejemplo.
- **Trabajos.** Uno a la vez, captura real grande, nombre y qué resolvió. Enlace al sitio. Solo con permiso.
- **Preguntas.** El mismo patrón de lista de los planes, sin escena.
- **Formulario.** Etiqueta siempre visible arriba del campo, 52 px de alto, error debajo del campo, y lo escrito nunca se borra. Pide lo mínimo para contestar.
- **Pie.** Quién vende, domicilio, teléfono, correo, privacidad y condiciones.

**Accesibilidad mínima, sin excepción**

- WCAG 2.2 AA. Texto 4.5:1, gráficos y bordes de campos 3:1.
- Zona de toque de 44 × 44 px o más.
- Foco visible: contorno de tinta de 2 px, separado 4 px.
- «Ir a los planes» como primer elemento del teclado.
- Todo se usa con teclado y se lee con zoom de 200 %.

**Pasarlo a Figma.** Los valores del encabezado se exportan al formato estándar de variables:

```bash
npx @google/design.md export --format dtcg DESIGN.md > tokens.json
```

Ese archivo se importa como variables en Figma. Se dibujan tres marcos, 390, 768 y 1440, con las piezas de esta sección y la captura del 3D en su hueco. Figma sirve para ajustar proporciones y textos; el movimiento se revisa en el estudio, porque ahí es real.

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
- No escribir texto en el color del trazo.
- No agregar otra letra ni un segundo color.
- No copiar la composición de una plantilla. Una plantilla puede prestar una técnica, nunca la forma de la página.

**Prueba antes de aprobar.** Tapa el logotipo. Si la página podría ser de otro negocio, todavía no está.
