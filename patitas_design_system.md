---
name: "Patitas — Design System"
description: "Sistema de diseño cálido, amigable y táctil para una app de cuidado de mascotas, inspirado en superficies crema, tarjetas blancas limpias, acentos pastel suaves y botones píldora de alto contraste."
---

## Overview

**Patitas** es una aplicación móvil para el cuidado integral de mascotas (rutinas diarias, recordatorios veterinarios, alimentación y bienestar). Su personalidad es **cálida, cercana, alegre y confiable**, pensada para dueños de mascotas que buscan claridad sin frialdad clínica.

El estilo visual combina **minimalismo cálido** con **capas tonales pastel**: fondos crema suaves (`#FBF9F6`), tarjetas blancas nítidas (`#FFFFFF`) con bordes sutiles, acentos pastel (ámbar miel, rosa rubor, menta salvia, cielo y lavanda) para categorizar y dar calidez emocional, y botones principales tipo píldora en carbón profundo (`#1E1E1E`) que anclan la jerarquía de acciones.

## Colors

La paleta parte de un neutro cálido como lienzo (`#FBF9F6`), un carbón profundo (`#1E1E1E`) como color primario para llamadas a la acción de máximo contraste, un ámbar miel (`#F5A623`) como acento de marca y energía, y una familia de contenedores pastel para estados, categorías y bloques ilustrativos.

- **Primary (`#1E1E1E`):** Botones principales tipo píldora, iconos activos y texto de máxima jerarquía.
- **Secondary (`#835500` / `#FEAE2C`):** Acento cálido de marca (isotipo de huella, filtros, destacados).
- **Pastel Accents (`pastel-amber`, `pastel-pink`, `pastel-mint`, `pastel-sky`, `pastel-lavender`):** Fondos suaves para tarjetas de bienvenida, categorías, insignias y fondos de ilustraciones.
- **Error (`#BA1A1A`):** Reservado exclusivamente para mensajes de validación y alertas críticas.

```yaml
colors:
  accent-amber: "#F5A623"
  pastel-amber: "#FFE8A3"
  on-pastel-amber: "#452B00"
  pastel-pink: "#FCE2EC"
  on-pastel-pink: "#5C1333"
  pastel-mint: "#E2F0D9"
  on-pastel-mint: "#1E3A1E"
  pastel-sky: "#DCF0FA"
  on-pastel-sky: "#00344A"
  pastel-lavender: "#E7E4F8"
  on-pastel-lavender: "#2A2456"
  light:
    primary: "#1E1E1E"
    on-primary: "#FFFFFF"
    primary-container: "#F5A623"
    on-primary-container: "#291800"
    secondary: "#835500"
    on-secondary: "#FFFFFF"
    secondary-container: "#FFE8A3"
    on-secondary-container: "#452B00"
    tertiary: "#964261"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#FCE2EC"
    on-tertiary-container: "#5C1333"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FBF9F6"
    on-background: "#1B1C1A"
    surface: "#FBF9F6"
    surface-dim: "#E4E2DF"
    surface-bright: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F5F3F0"
    surface-container: "#EFEEEB"
    surface-container-high: "#EAE8E5"
    surface-container-highest: "#E4E2DF"
    on-surface: "#1B1C1A"
    surface-variant: "#EAE8E5"
    on-surface-variant: "#4E4D4A"
    outline: "#747471"
    outline-variant: "#DFDDD8"
    inverse-surface: "#1E1E1E"
    inverse-on-surface: "#FBF9F6"
    inverse-primary: "#FFB955"
  dark:
    primary: "#E5E2E1"
    on-primary: "#1B1B1C"
    primary-container: "#F5A623"
    on-primary-container: "#291800"
    secondary: "#FFB955"
    on-secondary: "#452B00"
    secondary-container: "#633F00"
    on-secondary-container: "#FFDDB4"
    tertiary: "#FFB0C9"
    on-tertiary: "#5C1333"
    tertiary-container: "#792B4A"
    on-tertiary-container: "#FFD9E2"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#131412"
    on-background: "#E4E2DF"
    surface: "#131412"
    surface-dim: "#131412"
    surface-bright: "#393938"
    surface-container-lowest: "#0E0E0D"
    surface-container-low: "#1B1C1A"
    surface-container: "#1F201E"
    surface-container-high: "#2A2A28"
    surface-container-highest: "#343533"
    on-surface: "#E4E2DF"
    surface-variant: "#444748"
    on-surface-variant: "#C4C7C7"
    outline: "#8E9192"
    outline-variant: "#444748"
    inverse-surface: "#E4E2DF"
    inverse-on-surface: "#1B1C1A"
    inverse-primary: "#5F5E5E"
```

## Typography

La jerarquía tipográfica combina **Fredoka** para titulares y marcas (trazos redondeados, amigables y expresivos) con **Capriola** para cuerpo, etiquetas de formularios e instrucciones (excelente legibilidad en pantallas móviles pequeñas) y **DM Mono** para códigos o datos tabulares.

```yaml
typography:
  display-lg:
    fontFamily: "Fredoka"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 46px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Fredoka"
    fontSize: 30px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Fredoka"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.2px
  headline-md:
    fontFamily: "Fredoka"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Fredoka"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  title-md:
    fontFamily: "Capriola"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Capriola"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  body-md:
    fontFamily: "Capriola"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0.1px
  body-sm:
    fontFamily: "Capriola"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0.2px
  label-lg:
    fontFamily: "Capriola"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Capriola"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Capriola"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 14px
    letterSpacing: 0.3px
  mono-sm:
    fontFamily: "DM Mono"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

El diseño móvil (viewport base `390px`) utiliza una **retícula fluida de una columna** con márgenes laterales generosos de `24px` (`page-margin`) y una escala estricta de `4px` / `8px`. Los bloques principales se separan mediante espacio negativo (`24px`–`32px`), mientras que los elementos internos de formularios y tarjetas mantienen `12px`–`16px` de separación.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 12px
  gutter-lg: 16px
  gutter-xl: 24px
  section: 32px
  page-margin: 24px
```

## Elevation & Depth

La profundidad se construye mediante **capas tonales** y **sombras ambientales muy suaves**, evitando sombras pesadas o bordes gruesos:

- **Superficie base (`surface`):** `#FBF9F6` crema cálido para el lienzo completo.
- **Tarjetas e inputs (`surface-container-lowest`):** `#FFFFFF` con borde sutil de `1px` en `outline-variant` (`#DFDDD8`) y sombra ambiental mínima (`0 4px 16px rgba(27, 28, 26, 0.04)`).
- **Contenedores pastel:** Superficies planas tintadas sin borde para áreas ilustrativas, insignias y banners.

## Shapes

Lenguaje de formas **suave y redondeado** inspirado en píldoras y cápsulas amigables:

- **Botones principales (CTA) y campos de búsqueda/entrada:** `full` (`9999px`) o `lg` (`16px`) para inputs de formulario multilínea.
- **Tarjetas y contenedores principales:** `xl` (`24px`) o `2xl` (`32px`).
- **Chips, insignias y botones secundarios de iconos:** `md` (`12px`) o `full` (`9999px`).

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 16px
  lg: 20px
  xl: 24px
  2xl: 32px
  full: 9999px
```

## Motion & Micro-interaction

Las transiciones son ágiles y orgánicas: respuesta inmediata al tacto (`120ms`) en botones y campos de texto, y entradas suaves (`220ms`) para paneles y estados de validación. Solo se animan `transform`, `opacity` y colores, respetando `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tono de voz:** Cercano, cálido y directo (tuteo en español: *"Bienvenido de vuelta"*, *"Crea tu cuenta"*). Evitar tecnicismos fríos o frases corporativas genéricas.
- **Mayúsculas:** Tipo oración (*Sentence case*) en títulos, etiquetas de campos, botones y enlaces.
- **Botones de acción:** Verbos claros orientados al resultado (*"Iniciar sesión"*, *"Crear cuenta"*, *"Continuar con Google"*), nunca *"Enviar"* u *"OK"*.
- **Estados de error y ayuda:** Mensajes breves y constructivos debajo del campo afectado, indicando cómo corregirlo.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Checkbox** → `@components/checkbox.html` — `checkbox-standard`, `checkbox-group`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
