---
version: 1
name: CampusVivo
description: Interfaz móvil clara y tranquila para que estudiantes de la UDLA encuentren un espacio adecuado sin recorrer el campus innecesariamente.
colors:
  primary: "#167A55"
  on-primary: "#ffffff"
  surface: "#ffffff"
  surface-alt: "#F5F8F5"
  on-surface: "#1D2B24"
  on-surface-muted: "#77847B"
  line: "#DCE6DE"
  success: "#137C51"
  error: "#C73737"
  focus: "#347DEB"
  frame: "#222222"
  backdrop: "#E6E6E6"
typography:
  title:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: 800
    lineHeight: 1.2
  body:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: 700
    lineHeight: 1.3
rounded:
  sm: 13px
  md: 15px
  frame: 44px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  touch-target: 44px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    height: 48px
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: 19px
    padding: 16px
  phone-frame:
    backgroundColor: "{colors.backdrop}"
    borderColor: "{colors.frame}"
    rounded: "{rounded.frame}"
    width: 390px
    height: 844px
    border: 12px
---

# DESIGN.md

Sistema visual de CampusVivo basado en el primer archivo de Figma, **Campus Vivo — Prototipo HCI**. Los valores del encabezado son normativos y deben coincidir con css/tokens.css.

## Overview

La interfaz debe sentirse clara, serena y directa. Está pensada para estudiantes que consultan información mientras se desplazan por el campus o tienen poco tiempo entre clases. Primero se muestra el estado general del espacio; el detalle se presenta cuando el usuario lo necesita.

## Colors

- **Verde principal (#167A55):** marca, acciones principales y navegación activa.
- **Fondo (#F5F8F5):** fondo general suave de las pantallas.
- **Blanco (#FFFFFF):** tarjetas, campos y superficies principales.
- **Texto principal (#1D2B24):** títulos y contenido prioritario.
- **Texto secundario (#77847B):** descripciones y datos auxiliares.
- **Líneas (#DCE6DE):** bordes suaves de campos y tarjetas.
- **Verde de disponibilidad (#137C51):** estado favorable y confirmaciones.
- **Rojo (#C73737):** estado saturado o error; siempre acompañado por una etiqueta o símbolo.
- **Azul (#347DEB):** foco visible para navegación con teclado.

En el mapa, los edificios se representan con verde pálido (#C9DCCF) y las vías con blanco. La ocupación también puede utilizar señales de color, pero nunca debe comunicarse solo mediante el color: se acompaña con texto e icono.

## Typography

El primer Figma utiliza **Inter**. Los títulos principales se aproximan a 24 px y peso extra bold; el texto de apoyo se presenta en tamaños menores. Para la implementación se debe preservar la jerarquía y aumentar textos pequeños cuando sea necesario para legibilidad, sin cambiar el contenido ni la composición general. Los objetivos táctiles deben medir al menos 44 px.

## Layout

Diseño celular primero, ancho de referencia de 390 px y una columna.

**Vista:** celular.

El Figma seleccionado es solo móvil. No se diseña una distribución de escritorio nueva: en el computador la aplicación se ve centrada dentro de un marco de celular de 390 px. Se activa con data-vista="celular" en la etiqueta html de index.html. El contenido puede desplazarse verticalmente dentro del marco cuando supera su altura visible.

## Components

- **Header:** marca CampusVivo y acceso de menú; en pantallas interiores se utiliza botón de regreso y título.
- **Búsqueda:** campo blanco, borde suave, icono y texto de ayuda.
- **Mapa:** superficie verde pálida con edificios, vías y pines de estado.
- **Píldoras de estado:** texto breve con símbolo y color; ejemplos: Actualizado, Saturado y Disponible.
- **Tarjetas de espacio:** icono, nombre, estado o dato relevante y flecha de acceso.
- **Filtros:** opciones grandes y distinguibles para categorías o necesidades.
- **Botón principal:** verde, texto blanco, altura mínima de 48 px.
- **Navegación inferior:** Mapa, Espacios, Guardados y Perfil; mantenerla consistente.
- **Mensajes:** confirmación visible después de reportar y mensaje comprensible cuando no haya resultados o datos.

## Do's and Don'ts

- Sí: mantener una sola acción principal destacada por pantalla.
- Sí: usar lenguaje cotidiano y etiquetas breves.
- Sí: acompañar estados con texto e iconos, además del color.
- Sí: permitir volver atrás y cambiar de filtro sin perder contexto.
- Sí: asegurar objetivos táctiles de 44 px o más.
- Sí: probar la legibilidad de los textos pequeños en un teléfono real.
- No: presentar datos simulados como mediciones reales o en tiempo real.
- No: mostrar la ubicación de estudiantes individuales.
- No: agregar pantallas del segundo archivo de Figma al flujo seleccionado.
