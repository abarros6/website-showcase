# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What This Project Is

A single-page **design showcase** — linked from the owner's portfolio so prospective clients can see the range of design styles available. It is not a personal portfolio (no "About me", no skills list). The scroll journey IS the product: three full-viewport sections that each look like a completely different, polished website template a client could hire the designer to build.

No build step. No framework. Open `index.html` in a browser directly.

## The Three Showcase Sections

Each section must feel like a genuinely different site — different font family, color world, layout structure, and fake UI elements. The current three:

| Section | ID | Aesthetic | Font | Bg | Accent |
|---|---|---|---|---|---|
| Fashion | `#fashion` | High-fashion editorial (think Maison Margiela, SSENSE) | `Bebas Neue` | `#fff` | `#e52020` red |
| App | `#app` | Premium fintech/app (think Revolut, Cash App) | `Plus Jakarta Sans` | Deep purple gradient | `#8b5cf6` violet |
| Shop | `#shop` | Artisan e-commerce (think a real Shopify store) | `Lora` serif | `#faf8f4` linen | `#c26b2e` terracotta |

**What makes them feel distinct (non-negotiable):** different font family, radically different background color, different layout structure (not just the same 2-col grid with different colors), different fake UI elements (the App has a CSS phone mockup, the Shop has a product grid with Quick Add hover, the Fashion section uses massive type as the visual).

## Architecture

```
index.html   — all markup, one file
styles.css   — all styles, sectioned with ═══ banner comments
scripts.js   — vanilla JS, one init function per concern
assets/      — placeholder for images/icons (currently unused)
website-showcase.md — original design spec (reference only)
```

### CSS conventions
- One CSS custom property per font family in `:root` (`--fashion`, `--app`, `--shop`, `--sans`)
- BEM-ish naming: `.section__element--modifier`, scoped per section (`.fashion__*`, `.app__*`, `.shop__*`)
- Scroll entrance animations use the `.sa` class + `--d` CSS custom property for stagger delay. A section gets `.entered` when it intersects, which triggers all child `.sa` elements to animate in.
- Header theming: `data-theme="light"` on `#siteHeader` swaps colors for light-background sections. Set via JS IntersectionObserver in `initScrollNav()`.

### JS conventions
- No dependencies. All scroll detection via `IntersectionObserver`.
- Each concern is one named `init*` function, all called from `DOMContentLoaded`.
- Showcase entrance: `.showcase` gets `.entered` → children with `.sa` transition in (CSS handles the rest).
- Scroll nav dots: visibility, active state, and light/dark theme all driven by `data-theme` attribute on the section element.

## The Site's Purpose vs. What to Avoid

**DO:** Make each section feel like a polished, real website template. Add fake UI specifics (product cards, phone screens, nav bars, announcement strips) that sell the illusion.

**DON'T:** Add a real "About" section, skills list, or project cards — that turns it into a personal portfolio, which defeats the point. The showcases should speak for themselves.

## Contact Form

The form submission is simulated (`setTimeout` 1.5s). Replace the `await new Promise(r => setTimeout(r, 1500))` line in `initForm()` with a real endpoint (Formspree, EmailJS, etc.) when deploying.
