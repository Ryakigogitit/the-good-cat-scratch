---
name: "The Good Cat Scratch"
description: "Neo-Brutalist contemporary tattoo editorial design system pairing raw black ink strokes, hard offset shadows, and bold accent blocks on warm paper beige."
---

# The Good Cat Scratch — Design System

## Overview

The Good Cat Scratch design system merges **Neo-Brutalism** with **contemporary tattoo editorial design**. Built around tactile print-zine energy, the system treats tattoo artwork as the undisputed hero visual content—framing photography, flash sheets, and studio stories inside high-contrast architectural containers.

- **Brand Personality:** Raw, bold, unapologetic, and craft-obsessed. Never sterile, never generic SaaS, never cluttered ecommerce.
- **Visual Direction:** Warm paper-beige canvas (`#F5F1DF`) anchored by thick `2px–3px` solid black (`#000000`) strokes, squared corners, and hard offset shadows (`4px` subtle, `12px` prominent). High-saturation accent blocks in Teal (`#00B7C7`), Magenta (`#EC00D8`), and Yellow (`#FFD600`) direct attention without gradients, glassmorphism, or soft blurs.
- **Editorial Composition:** Asymmetric grid compositions balance oversized `Anton` display headlines with crisp `Space Mono` technical metadata and highly legible `Inter` body copy, maintaining strict `8px` grid alignment across desktop, tablet, and mobile.

## Brand & Logo

The official studio mark for **The Good Cat Scratch** is stored at `uploads/images-3b9f8f.png` (a bold, high-contrast white stylized cat-paw emblem centered on a solid `#000000` square ground).

- **Asset Path:** Reference `../../uploads/images-3b9f8f.png` from screen files under `screens/<id>/`.
- **Framing & Borders:** Present the square mark inside a crisp `2px–3px` solid `#000000` border with `0px` or `4px` corner radius and optional `4px 4px 0px #000000` hard offset shadow in navigation headers, footers, and editorial stamps.
- **Scale & Clear Space:** Maintain a `1:1` aspect ratio at all times. Minimum rendered size is `32px × 32px` on mobile headers and `44px × 44px` on desktop navigation bars. Never apply gradients, soft shadows, or color overlays over the mark.

## Colors

The palette preserves the exact brand and editorial colors of The Good Cat Scratch. High-contrast `#000000` ink is paired with `#F5F1DF` paper beige and `#FFFFFF` card surfaces, while `#00B7C7`, `#EC00D8`, and `#FFD600` act as solid, unmuted accent blocks.

- **Paper Beige (`#F5F1DF`):** Primary editorial canvas and page ground.
- **Black (`#000000`):** Primary ink, borders (`2px–3px`), hard offset shadows, and high-contrast text on all accent fills.
- **White (`#FFFFFF`):** Crisp surface for cards, inputs, tables, and artwork mats.
- **Accent Teal (`#00B7C7`):** Primary interactive action fill, active navigation tabs, progress indicators, and primary badges. Paired exclusively with `#000000` foreground text.
- **Accent Magenta (`#EC00D8`):** High-visibility alert/destructive action fill, editorial callout tags, and featured studio highlights. Paired exclusively with `#000000` foreground text.
- **Accent Yellow (`#FFD600`):** Secondary highlight fill, warning/notice banners, and active step markers. Paired exclusively with `#000000` foreground text.
- **Error Text (`#BA1A1A`):** High-contrast crimson ink reserved for inline form validation messages on `#F5F1DF` or `#FFFFFF` backgrounds.

```yaml
colors:
  accent-teal: "#00B7C7"
  accent-magenta: "#EC00D8"
  accent-yellow: "#FFD600"
  black: "#000000"
  white: "#FFFFFF"
  paper-beige: "#F5F1DF"
  primary: "#00B7C7"
  on-primary: "#000000"
  secondary: "#FFD600"
  on-secondary: "#000000"
  tertiary: "#EC00D8"
  on-tertiary: "#000000"
  surface: "#F5F1DF"
  on-surface: "#000000"
  surface-container: "#FFFFFF"
  on-surface-container: "#000000"
  surface-muted: "#E7E3D1"
  outline: "#000000"
  outline-subtle: "#49473A"
  error: "#EC00D8"
  on-error: "#000000"
  error-text: "#BA1A1A"
  success: "#00B7C7"
  on-success: "#000000"
  warning: "#FFD600"
  on-warning: "#000000"
```

## Typography

A three-font editorial hierarchy separates loud poster impact from functional reading and technical studio metadata:

- **Display & Large Headlines (`Anton`):** Condensed, heavy-impact display type for hero titles, section headers, and editorial statements. Rendered uppercase with tight line-height (`1.0–1.1`).
- **Body & UI Copy (`Inter` 400–700):** Clean, neutral sans-serif for studio descriptions, booking instructions, and card copy. Generous line-height (`1.5`) ensures effortless readability on mobile and desktop.
- **Technical Labels & Metadata (`Space Mono`):** Monospaced uppercase labels for buttons, navigation tabs, breadcrumbs, form labels, badges, table headers, and tattoo session metadata.

**Responsive Typography Rules:**
- Every display and headline level above `32px` pairs with an explicit `-mobile` token (`<= 32px`) for viewports below `768px`.
- Body text remains `16px–18px` on desktop and `16px` minimum on mobile; technical labels never drop below `12px`.

**Iconography Rules:**
- Use **Material Symbols Outlined** rendered with bold stroke weight (`font-variation-settings: 'FILL' 1, 'wght' 700, 'GRAD' 0, 'opsz' 24`) at `20px–28px` so icons match the heavy `2px–3px` border aesthetic.

```yaml
typography:
  display-lg:
    fontFamily: "Anton"
    fontSize: 96px
    fontWeight: 400
    lineHeight: 96px
    letterSpacing: -1px
  display-lg-mobile:
    fontFamily: "Anton"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 36px
    letterSpacing: 0px
  headline-lg:
    fontFamily: "Anton"
    fontSize: 64px
    fontWeight: 400
    lineHeight: 68px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Anton"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 36px
    letterSpacing: 0px
  headline-md:
    fontFamily: "Anton"
    fontSize: 48px
    fontWeight: 400
    lineHeight: 52px
    letterSpacing: 0px
  headline-md-mobile:
    fontFamily: "Anton"
    fontSize: 28px
    fontWeight: 400
    lineHeight: 32px
    letterSpacing: 0px
  headline-sm:
    fontFamily: "Anton"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 36px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Inter"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: -0.25px
  title-md:
    fontFamily: "Inter"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 26px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Inter"
    fontSize: 18px
    fontWeight: 500
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Space Mono"
    fontSize: 14px
    fontWeight: 700
    lineHeight: 20px
    letterSpacing: 0.5px
  label-md:
    fontFamily: "Space Mono"
    fontSize: 12px
    fontWeight: 700
    lineHeight: 16px
    letterSpacing: 0.5px
  label-sm:
    fontFamily: "Space Mono"
    fontSize: 12px
    fontWeight: 700
    lineHeight: 16px
    letterSpacing: 0.5px
```

## Layout & Spacing

The layout uses a **strict 8px spacing scale** (with a `4px` half-step for tight micro-alignments) and crisp architectural grid lines:

- **Desktop (`>= 1024px`):** 12-column grid within a `1280px` max-width container, `24px` gutters, `32px` page margins, and `64px–96px` vertical section spacing. Supports asymmetric editorial splits (e.g., 7/5 or 8/4 column ratios) to showcase tattoo artwork alongside metadata.
- **Tablet (`768px – 1023px`):** 8-column grid, `16px` gutters, `24px` page margins, `48px` section spacing. Multi-column editorial grids collapse to 2 columns.
- **Mobile (`< 768px`):** 4-column fluid grid, `16px` gutters, `16px` page margins, `32px–48px` section spacing. All asymmetric splits stack cleanly with artwork first or headline first depending on section hierarchy. Minimum interactive hit area is `44px × 44px`.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 48px
  section-md: 64px
  section-lg: 96px
  page-margin: 24px
```

## Elevation & Depth

Depth is achieved exclusively through **thick solid black borders** and **hard, zero-blur offset shadows**—never soft drop shadows, blurs, or translucent glass layers:

- **Borders:** All cards, buttons, inputs, tables, badges, and media frames use a `2px` or `3px` solid `#000000` border (`border-2 border-black` or `border-[3px] border-black`).
- **Shadow-0 (Flat):** `none` — used for inline table rows, divider-separated lists, and nested artwork captions.
- **Shadow-1 (Subtle — 4px):** `4px 4px 0px #000000` — standard elevation for filled/outlined buttons, form inputs, badges, list items, and compact UI controls.
- **Shadow-2 (Prominent — 12px):** `12px 12px 0px #000000` — reserved for hero tattoo artwork frames, primary editorial feature cards, confirmation modals, and floating alert/toast stacks.
- **Interactive & Focus States:**
  - **Hover:** Subtle `-2px, -2px` lift with shadow expanding by `2px` (`6px 6px 0px #000000` on Shadow-1).
  - **Active / Pressed:** Element translates `(+4px, +4px)` into its shadow, collapsing the offset shadow to `0px`.
  - **Focus Visible:** Always visible `3px` solid `#000000` outline with `2px` offset (or `3px` `#00B7C7` ring on dark/black backgrounds) so keyboard navigation is unmistakable.

## Shapes

Corners are **squared or minimally rounded** (`0px–4px`) to preserve the sharp, cut-paper Neo-Brutalist edge. Large pill corners or soft `16px–24px` card radii are prohibited.

- `0px` (`none`): Editorial grid dividers, tables, full-bleed artwork frames, and section bands.
- `4px` (`DEFAULT` / `md`): Buttons, form inputs, cards, badges, and modal dialogs.
- `9999px` (`full`): Reserved strictly for circular radio buttons and circular artist/user avatars.

```yaml
rounded:
  none: 0px
  sm: 2px
  DEFAULT: 4px
  md: 4px
  lg: 6px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp, mechanical, and immediate—like a physical stamp or risograph press. Nothing floats, bounces softly, or loops decoratively.

- **State Changes:** Instant `80ms` linear snap for button presses, checkbox toggles, and hover shifts.
- **Surface Enter / Exit:** Decisive `180ms` entry and `120ms` exit for modals, drawers, and toast notifications using `transform` and `opacity` only.
- **Reduced Motion:** Respect `prefers-reduced-motion: reduce` by disabling translations and keeping instant state indicators.

```yaml
motion:
  state-change:
    duration: 80ms
    delay: 0ms
    timingFunction: linear
  surface-enter:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 120ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of Voice:** Direct, grounded, and studio-authentic. Speak like a working tattoo studio—clear, welcoming, and confident without corporate fluff or hype.
- **Truthfulness Constraint:** Never invent artist names, studio awards, claims, prices, or services. Every screen built from this system uses verified studio content or clearly marked structural placeholders when copy is pending.
- **Capitalization:** Uppercase for `Anton` display headings and `Space Mono` technical labels/buttons; Sentence case for `Inter` body text, descriptions, and form helper text.
- **Action Labels:** Specific verb-first labels (`BOOK CONSULTATION`, `VIEW FLASH`, `EXPLORE GALLERY`, `SEND INQUIRY`) rather than vague generic labels (`SUBMIT`, `OK`, `CLICK HERE`).
- **Empty & Error States:** Plain, helpful statements paired with a clear next action and high-contrast `#BA1A1A` or `#EC00D8` visual indicator.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
