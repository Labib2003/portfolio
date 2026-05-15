---
name: Cold Terminal
colors:
  surface: '#0e1224'
  surface-dim: '#0e1224'
  surface-bright: '#34384c'
  surface-container-lowest: '#090d1f'
  surface-container-low: '#161b2d'
  surface-container: '#1a1f31'
  surface-container-high: '#25293c'
  surface-container-highest: '#303447'
  on-surface: '#dee1fb'
  on-surface-variant: '#c6c5d1'
  inverse-surface: '#dee1fb'
  inverse-on-surface: '#2b2f43'
  outline: '#90909a'
  outline-variant: '#45464f'
  surface-tint: '#bac3ff'
  primary: '#d8dbff'
  on-primary: '#212c62'
  primary-container: '#b4befe'
  on-primary-container: '#414b83'
  inverse-primary: '#505b93'
  secondary: '#87d5c8'
  on-secondary: '#003731'
  secondary-container: '#02655b'
  on-secondary-container: '#91dfd2'
  tertiary: '#cedeff'
  on-tertiary: '#003062'
  tertiary-container: '#a0c3ff'
  on-tertiary-container: '#1c4f8f'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#dee0ff'
  primary-fixed-dim: '#bac3ff'
  on-primary-fixed: '#09154c'
  on-primary-fixed-variant: '#38437a'
  secondary-fixed: '#a3f1e4'
  secondary-fixed-dim: '#87d5c8'
  on-secondary-fixed: '#00201c'
  on-secondary-fixed-variant: '#005048'
  tertiary-fixed: '#d5e3ff'
  tertiary-fixed-dim: '#a8c8ff'
  on-tertiary-fixed: '#001b3c'
  on-tertiary-fixed-variant: '#0e4685'
  background: '#0e1224'
  on-background: '#dee1fb'
  surface-variant: '#303447'
typography:
  headline-lg:
    fontFamily: JetBrains Mono
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-md:
    fontFamily: JetBrains Mono
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: JetBrains Mono
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
  label-md:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1'
    letterSpacing: 0.05em
  code-sm:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: '400'
    lineHeight: '1.4'
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 48px
  gutter: 20px
  margin: 32px
---

## Brand & Style

This design system is built for environments where focus, precision, and long-term legibility are paramount. It draws inspiration from high-performance developer environments, blending the cozy familiarity of modern terminal themes with a sophisticated, professional UI framework.

The style is a hybrid of **Minimalism** and **Glassmorphism**, characterized by deep, receding backgrounds and elevated translucent surfaces. It avoids the aggressive saturation of typical "cyber" aesthetics in favor of a "frosted" look—where light is diffused through cool-toned glass. The emotional response is one of calm authority and technical clarity.

**Key Stylistic Pillars:**
- **Atmospheric Depth:** Deep navy bases provide a stable foundation that reduces eye strain.
- **Diffused Accents:** Instead of harsh neon, accents use soft glows and semi-transparent fills.
- **Technical Precision:** Monospaced typography and thin, cool-toned borders reinforce a high-fidelity, "code-first" appearance.

## Colors

This design system utilizes a palette optimized for dark mode, focusing on low-frequency cool tones to maintain a "cold" atmosphere.

- **Base Layers:** The primary background is a deep charcoal-navy (#1E1E2E). Secondary surfaces use slightly lighter cool grays to create hierarchy without breaking the immersion.
- **Accents:** 
    - **Lavender (#B4BEFE):** Used for primary actions and highlights; it provides a soft but legible contrast against the dark base.
    - **Teal (#94E2D5):** Reserved for success states, active indicators, or secondary focal points.
    - **Muted Blue (#89B4FA):** Utilized for informational elements and links.
- **Borders:** Cool-toned borders (#45475A) define structure with subtle contrast, preventing the UI from feeling "mushy."

## Typography

This design system exclusively employs **JetBrains Mono** across all levels. This choice reinforces the technical "terminal" aesthetic and ensures that numeric data and symbols are perfectly legible.

- **Hierarchy:** Contrast is achieved through weight and scale rather than font switching. Headlines use Bold or ExtraBold weights to stand out against the utilitarian body text.
- **Rhythm:** A generous line height (1.5–1.6) is applied to body text to offset the inherent density of monospaced fonts, ensuring the interface remains breathable.
- **Micro-copy:** Labels and captions often use uppercase with increased letter spacing to provide a "metadata" feel, common in sophisticated IDEs.

## Layout & Spacing

This design system follows a strict **4px grid** to align with the geometric nature of monospaced typography. 

- **Layout Model:** A 12-column fluid grid is preferred for dashboard-style layouts, while fixed-width containers (max 1200px) are used for content-heavy pages.
- **Rhythm:** Padding and margins should always be multiples of 4px. Use `16px` (md) as the standard padding for cards and containers, and `8px` (sm) for internal element grouping.
- **Density:** The layout favors "Comfortable" density, using whitespace to delineate sections rather than heavy lines, allowing the "cold" background to act as a natural separator.

## Elevation & Depth

Elevation in this design system is conveyed through **Tonal Layering** and **Backdrop Blurs** rather than traditional shadows.

- **Surface Stacking:** 
    - Level 0: Background (#1E1E2E).
    - Level 1: Surface (#313244) - used for cards and sidebars.
    - Level 2: Surface-High (#45475A) - used for tooltips and floating menus.
- **Frosted Glass:** For modals or floating headers, apply a backdrop filter blur (12px–20px) with a semi-transparent fill of the Surface color (alpha 70%). This creates a "chilled glass" effect.
- **Glows:** Interactive elements (like active buttons) may feature a very soft, low-spread outer glow using the primary accent color at 15% opacity to simulate a CRT-like screen luminescence.

## Shapes

The shape language of this design system is **Soft (Level 1)**. 

- **Radius:** Standard components (buttons, inputs) use a `0.25rem` (4px) radius. This provides a subtle nod to modern software without losing the structural, "boxy" feel of a terminal.
- **Containers:** Larger containers like cards or modals use `0.5rem` (8px). 
- **Consistency:** Avoid pill shapes or fully circular elements except for status indicators or avatars, as they conflict with the monospaced, grid-aligned aesthetic.

## Components

- **Buttons:** Primary buttons use a solid Lavender (#B4BEFE) fill with dark text. Secondary buttons use a ghost style: transparent fill with a cool-gray border (#45475A) and Teal (#94E2D5) text.
- **Inputs:** Fields are dark (#1E1E2E) with a subtle bottom-border or full-border in #45475A. On focus, the border transitions to Muted Blue (#89B4FA) with a faint 2px outer glow.
- **Cards:** Use the "Surface" color with a 1px solid border. Headers within cards should be separated by a subtle horizontal rule or a slight tonal shift.
- **Chips/Badges:** Use low-saturation background tints of the accent colors (e.g., Teal at 10% opacity) with high-saturation text of the same color for status indicators.
- **Lists:** Use subtle hover states that lighten the background row by 3-5%. Use monospaced glyphs or chevrons for navigation cues.
- **Scrollbars:** Custom-styled to be thin, dark, and rounded, using the #45475A color to remain unobtrusive.