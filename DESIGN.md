---
name: Botanical Vitality
colors:
  surface: '#f8f9ff'
  surface-dim: '#d0dbed'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e6eeff'
  surface-container-high: '#dee9fc'
  surface-container-highest: '#d9e3f6'
  on-surface: '#121c2a'
  on-surface-variant: '#42493e'
  inverse-surface: '#27313f'
  inverse-on-surface: '#eaf1ff'
  outline: '#72796e'
  outline-variant: '#c2c9bb'
  surface-tint: '#3b6934'
  primary: '#154212'
  on-primary: '#ffffff'
  primary-container: '#2d5a27'
  on-primary-container: '#9dd090'
  inverse-primary: '#a1d494'
  secondary: '#416900'
  on-secondary: '#ffffff'
  secondary-container: '#acf847'
  on-secondary-container: '#457000'
  tertiary: '#3f3829'
  on-tertiary: '#ffffff'
  tertiary-container: '#574f3e'
  on-tertiary-container: '#ccc1ac'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#bcf0ae'
  primary-fixed-dim: '#a1d494'
  on-primary-fixed: '#002201'
  on-primary-fixed-variant: '#23501e'
  secondary-fixed: '#acf847'
  secondary-fixed-dim: '#91db2a'
  on-secondary-fixed: '#102000'
  on-secondary-fixed-variant: '#304f00'
  tertiary-fixed: '#ede1cb'
  tertiary-fixed-dim: '#d1c5b0'
  on-tertiary-fixed: '#211b0d'
  on-tertiary-fixed-variant: '#4d4636'
  background: '#f8f9ff'
  on-background: '#121c2a'
  surface-variant: '#d9e3f6'
typography:
  display-lg:
    fontFamily: Noto Serif
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Noto Serif
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-lg-mobile:
    fontFamily: Noto Serif
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
  headline-md:
    fontFamily: Noto Serif
    fontSize: 24px
    fontWeight: '500'
    lineHeight: 32px
  body-lg:
    fontFamily: Manrope
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Manrope
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Manrope
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.05em
  label-sm:
    fontFamily: Manrope
    fontSize: 12px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.08em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 20px
  section-gap: 120px
---

## Brand & Style

This design system embodies a "nature-meets-science" aesthetic, bridging the gap between raw botanical heritage and modern wellness. The brand personality is grounded, premium, and inherently healthy, designed to evoke a sense of purification and organic luxury.

The visual direction follows a **Corporate / Modern** framework infused with **Minimalist** layouts. It prioritizes clarity and whitespace to simulate the "breathable" feel of a detox process. Design elements are structured but organic, utilizing high-quality photography and generous margins to create an editorial, high-end health experience. The target audience seeks transparency, efficacy, and a connection to nature without sacrificing professional reliability.

## Colors

The palette is derived directly from the forest and the orchard.
- **Primary (Forest Green):** A deep, authoritative green used for core branding, primary buttons, and critical iconography. It represents stability and botanical depth.
- **Secondary (Apple Green):** A vibrant, energetic accent used for success states, highlights, and "vitality" markers.
- **Tertiary (Earthy Sand):** A warm, parchment-like tone used for secondary backgrounds and container surfaces to prevent the UI from feeling cold or clinical.
- **Backgrounds:** We utilize a "Clean White" (#FFFFFF) for primary content areas and "Paper" (#FCFBF7) for section transitions to maintain a premium, natural texture.
- **States:** Success states utilize a deep emerald to remain cohesive with the brand, while info states use a soft slate blue to provide functional contrast without breaking the organic mood.

## Typography

This system employs a sophisticated pairing of an organic serif and a technical sans-serif.

**Noto Serif** is used for all headlines and display text. Its elegant curves and classic proportions reflect the premium, natural quality of the product. It should be used with tighter letter-spacing in larger formats to maintain a modern, editorial feel.

**Manrope** serves as the functional workhorse for body copy and labels. It is highly legible, modern, and balanced, providing the "science" to the brand's "nature." Labels are typically set in uppercase with slight tracking to provide a clean, organized hierarchy.

For mobile devices, headlines scale down to ensure readability while maintaining their distinctive serif character.

## Layout & Spacing

The layout philosophy is built on the concept of "Air." To reflect a detoxified, healthy state, we use a 12-column fluid grid with significantly larger-than-average vertical margins between sections (`section-gap`).

Content should never feel cramped. We use a baseline 8px spacing system, but encourage the use of "Safe Areas" around key product imagery. 
- **Desktop:** 64px outer margins to center the content and provide a focused, premium reading experience.
- **Mobile:** 20px margins with a focus on vertical stackability.
- **Rhythm:** Use large padding within cards and containers to maintain the lightweight, breathable feel.

## Elevation & Depth

To maintain a natural and clean aesthetic, this design system avoids heavy shadows. Depth is primarily conveyed through **Tonal Layers**.

- **Surface Tiers:** Use the Tertiary (Earthy Sand) color to create subtle contrast between the page background and content cards.
- **Low-Contrast Outlines:** Instead of shadows, use 1px borders in a very light earthy tone (#E5E7EB or a tint of the tertiary color) to define interactive areas.
- **Ambient Softness:** When depth is absolutely required (e.g., for modals or floating navigation), use a very soft, highly diffused shadow tinted with the primary green: `0 20px 40px rgba(45, 90, 39, 0.05)`.

## Shapes

The shape language is **Rounded**, reflecting the soft edges of leaves and organic forms. 

- **Standard Elements:** Buttons and input fields use a 0.5rem (8px) radius to feel approachable yet structured.
- **Product Containers:** Large cards or feature sections use a 1.5rem (24px) radius to create a soft, inviting frame for content.
- **Decorative Elements:** Occasional use of "Pill" shapes for tags and badges helps soften the overall UI and adds a modern, health-app feel.

## Components

### Buttons
- **Primary:** Solid Forest Green with white text. High contrast, 8px rounded corners.
- **Secondary:** Transparent with Forest Green border or subtle Earthy Sand background.
- **Interaction:** On hover, primary buttons should shift slightly toward the Secondary Apple Green to signal "life" and "activity."

### Input Fields
- Soft, off-white backgrounds with a subtle Earthy Sand border. 
- Labels should use **Manrope Bold** in a small size, all-caps, to provide a structured, professional feel to forms.

### Cards & Containers
- Containers should utilize the "Paper" background color.
- No heavy borders; instead, use generous internal padding (32px+) to let product photography and typography lead the visual hierarchy.

### Chips & Badges
- Used for ingredients or benefits (e.g., "Organic", "Sugar-Free").
- Styled as pill shapes with the Secondary Apple Green at low opacity (10-15%) and deep green text.

### Icons
- Use thin-stroke, linear icons. Avoid filled icons to keep the interface light. Icons should be colored in Forest Green.