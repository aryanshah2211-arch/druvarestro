# Druva Resto — Design System & Architecture

Single-page hospitality website for **Druva Resto**, a Maharashtrian fine-casual dining room in Koregaon Park, Pune rooted in recipes from a Kasba Peth wada kitchen.

## Brand Motif

*Druva* is the Marathi name for the pole star—the fixed point around which the sky turns. The identity centers on a geometric four-point star mark (`DruvaStar`) and the **Saptarishi** (Big Dipper) constellation whose pointer stars sight directly onto the pole star on the hero thali.

## Color Palette

All surfaces, ink, and accents are defined once in `src/index.css` (`@theme` and `:root`) and restricted strictly to seven brand tokens:

| Token | Hex | Usage |
| --- | --- | --- |
| `--color-kokum-wine` | `#3A0E1C` | Hero, Reservation section, scrolled Header |
| `--color-deep-wine` | `#511629` | Elevated dark surfaces (reservation card, footer) |
| `--color-neem-green` | `#1D382C` | About and Contact sections, vegetarian markers |
| `--color-chalk-white` | `#EFEAE0` | Menu canvas, primary text on dark surfaces |
| `--color-turmeric-gold` | `#E8A838` | Primary CTAs, focus rings, constellation lines, active reservation chips |
| `--color-kokum-pink` | `#C4405A` | Menu prices, active menu tab underline, non-vegetarian markers |
| `--color-ink` | `#1C1416` | Primary text on Chalk White and Turmeric Gold buttons |

## Fluid Typography

- **Display serif:** `Gloock` (400) for hero wordmark, section headings, and dish names.
- **Body & UI sans:** `Hanken Grotesk` (400, 500, 600), body line-height `1.68`, editorial measure capped under `65ch`, tabular numerals (`tabular-nums`) for prices, hours, phone numbers, and reservation counts.
- **Fluid scale:**
  - Hero wordmark (`.type-hero`): `clamp(3.15rem, 6.6vw, 6.25rem)`
  - Section headings (`.type-h2`): `clamp(2.125rem, 3.8vw, 3.25rem)`
  - Dish & sub-headings (`.type-h3`): `clamp(1.25rem, 1.6vw, 1.5rem)`
  - Lede (`.type-lede`): `clamp(1.0625rem, 1.45vw, 1.25rem)`
  - Body (`.type-body`): `clamp(0.975rem, 1.05vw, 1.0625rem)`

## Spacing & Geometry

- **8px base grid** with generous responsive section vertical rhythm (`--section-py: clamp(4.5rem, 8vw, 8rem)` / 72px to 128px).
- **Consistent radius:** `6px` on cards, image frames, inputs, and map panels; full pill (`rounded-full`) reserved for interactive buttons and time-slot chips.
- **Touch targets:** Minimum `44px × 44px` on all buttons, links, tabs, steppers, and form controls.

## Component Structure

- `src/components/Header.tsx` — Fixed three-zone navigation bar (transparent over hero, transitions to Kokum Wine with blur on scroll) and accessible mobile slide-down menu.
- `src/components/Hero.tsx` — Full-viewport split hero with orchestrated wordmark load sequence, scroll-linked rotating brass thali (`useScroll` + `useTransform`), animated Saptarishi SVG constellation, and quiet info bar.
- `src/components/About.tsx` — Neem Green story section with three grounded kitchen pillars and gentle scroll-parallax wada kitchen photography.
- `src/components/Menu.tsx` — Chalk White interactive menu with keyboard-navigable tabs, sliding `layoutId` underline, 16 dishes across 4 categories, Indian standard Veg/Non-Veg marks, and allergy disclosure.
- `src/components/DishIllustration.tsx` — Hand-crafted botanical and brass-plate SVG illustrations matching the Druva palette.
- `src/components/Reservation.tsx` — Local-state table reservation flow with Monday blocking, 1–10 guest stepper, lunch/dinner availability chips, 10-digit Indian phone validation, and animated confirmation view.
- `src/components/Contact.tsx` — Koregaon Park address, dynamic opening-hours table highlighting today's row, and a stylised architectural street map with an animated pole-star pin.
- `src/components/Footer.tsx` — Quiet Deep Wine footer with brand mark, anchor links, and copyright.

## Accessibility & Motion

- Wrapped in `<MotionConfig reducedMotion="user">` alongside a CSS `@media (prefers-reduced-motion: reduce)` safeguard.
- Semantic landmarks (`header`, `main`, `section`, `footer`, `nav`, `address`, `table`), skip-to-content link, `role="tablist"` keyboard navigation, inline `role="alert"` validation, and WCAG AA contrast ratios throughout.
