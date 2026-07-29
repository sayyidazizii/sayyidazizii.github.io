---
name: Nocturne Minimal
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#3a3939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353534'
  on-surface: '#e5e2e1'
  on-surface-variant: '#cbc4d0'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#948e9a'
  outline-variant: '#49454f'
  surface-tint: '#d2bcfd'
  primary: '#d2bcfd'
  on-primary: '#38265c'
  primary-container: '#9b87c4'
  on-primary-container: '#311f55'
  inverse-primary: '#67558e'
  secondary: '#cbc3d9'
  on-secondary: '#322e3f'
  secondary-container: '#494456'
  on-secondary-container: '#b9b2c7'
  tertiary: '#cac4d0'
  on-tertiary: '#322f38'
  tertiary-container: '#948f9a'
  on-tertiary-container: '#2c2932'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#eaddff'
  primary-fixed-dim: '#d2bcfd'
  on-primary-fixed: '#220f46'
  on-primary-fixed-variant: '#4f3d74'
  secondary-fixed: '#e7dff6'
  secondary-fixed-dim: '#cbc3d9'
  on-secondary-fixed: '#1d1929'
  on-secondary-fixed-variant: '#494456'
  tertiary-fixed: '#e7e0ec'
  tertiary-fixed-dim: '#cac4d0'
  on-tertiary-fixed: '#1d1a23'
  on-tertiary-fixed-variant: '#49454f'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353534'
typography:
  headline-xl:
    fontFamily: Geist
    fontSize: 48px
    fontWeight: '600'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Geist
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Geist
    fontSize: 28px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Geist
    fontSize: 24px
    fontWeight: '500'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-md:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.4'
    letterSpacing: 0.02em
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.4'
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 4px
  container-max: 1200px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 48px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
---

## Brand & Style
The design system is built upon a philosophy of "quiet premium"—a digital environment that prioritizes focus, reduces eye strain, and evokes a sense of calm sophistication. Targeted at users who value deep work, high-end editorial content, or refined technical tools, the aesthetic avoids the aggressive vibrations of typical dark modes.

The style is a hybrid of **Soft Minimalism** and **Tonal Layering**. It rejects harsh transitions and neon accents in favor of a desaturated, monochromatic foundation punctuated by a singular, muted lavender accent. The emotional response should be one of stability, luxury, and professional composure.

## Colors
The palette is intentionally restricted to maintain a low-contrast, elegant atmosphere. 

- **Primary:** A desaturated lavender (#9B87C4) used sparingly for interactive states and key brand moments.
- **Secondary:** A muted purple-gray (#4A4557) for secondary actions and subtle borders.
- **Background:** The foundation is a deep, near-black (#0A0A0A). 
- **Typography:** Pure white (#FFFFFF) is prohibited. Primary text uses a soft off-white (#E0E0E0) to prevent "halation" effects on dark backgrounds, while secondary text uses a medium gray (#A0A0A0).

## Typography
The typographic hierarchy utilizes three distinct families to create functional clarity:
- **Geist** provides a sharp, modern geometric feel for headlines, set with tight tracking to emphasize the premium editorial look.
- **Inter** ensures maximum legibility for long-form body text, maintaining a neutral but friendly tone.
- **JetBrains Mono** is reserved for labels, metadata, and technical indicators, providing a structured, "engineered" contrast to the organic curves of the display type.

All type should be rendered with `antialiased` smoothing to preserve the soft edges of the letterforms against the dark background.

## Layout & Spacing
This design system employs a **Fluid Grid** model based on a 4px baseline shift. 

- **Desktop:** 12-column grid with 24px gutters and wide 48px external margins to create a sense of "breathing room."
- **Mobile:** 4-column grid with 16px gutters.
- **Spacing Philosophy:** Use generous vertical padding (Stack-LG) between major sections to reinforce the minimal aesthetic. Horizontal alignment should be strict, favoring left-aligned text blocks to maintain a clean vertical axis.

## Elevation & Depth
Depth is expressed through **Tonal Layering** rather than traditional drop shadows. In this dark environment, light sources are treated as soft ambient glows.

- **Level 0 (Base):** #0A0A0A (Pure void).
- **Level 1 (Cards/Inputs):** #121212 (Subtle lift).
- **Level 2 (Modals/Popovers):** #1A1A1A with a 1px solid border of #2D2A33.
- **Shadows:** When necessary, use extremely diffused, low-opacity shadows (e.g., `box-shadow: 0 10px 30px rgba(0,0,0,0.5)`). Never use colored shadows or glows; keep the elevation purely structural.

## Shapes
The shape language is "Medium Rounded," striking a balance between the precision of a 0px radius and the playfulness of a pill shape. 

Standard components (buttons, inputs) use a **0.5rem (8px)** radius. Larger containers like cards or featured sections use **1rem (16px)** to emphasize their containment. Interactive elements should never be fully circular unless they are icon-only buttons.

## Components
- **Buttons:** Primary buttons are filled with #9B87C4 with #0A0A0A text. Secondary buttons use a ghost style: 1px border of #4A4557 with #E0E0E0 text. Hover states should involve a subtle shift in background opacity, never a sudden jump in brightness.
- **Inputs:** Fields are filled with #121212 and a subtle 1px border of #2D2A33. Focus states transition the border to #9B87C4.
- **Chips:** Small, low-height indicators using JetBrains Mono. Use the secondary color (#4A4557) for the background with #A0A0A0 text.
- **Lists:** Separated by thin, 1px dividers of #1A1A1A. Ensure generous padding (16px) between list items to maintain the minimal feel.
- **Cards:** No borders. Use the #121212 surface color to distinguish the card from the #0A0A0A background. 
- **Additional Components:** "Status Dots" for system health should be desaturated (e.g., a muted sage for success, a dusty rose for error) to stay within the soft-contrast theme.