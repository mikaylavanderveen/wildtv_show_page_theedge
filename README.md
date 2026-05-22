# Wild TV site — global header (prototype)

This repo prototypes the **site-wide header** for the new **wildtv.ca**. The same header will appear on every page (Home, Shows, Watch, Shop, show pages like **The EDGE**, etc.).

`index.html` currently demos that header plus **placeholder show-page content** in `<main>` for The EDGE. Only the block between `<!-- BEGIN site-header -->` and `<!-- END site-header -->` (plus shared `styles.css` / `main.js`) is intended to be global.

Static HTML/CSS/JS. Target: **WCAG 2.2 Level AA**.

## Files

| File | Role |
|------|------|
| `index.html` | Global header markup; `<main>` is page-specific (The EDGE demo) |
| `styles.css` | Global header + layout tokens; page sections can grow separately later |
| `main.js` | Header behaviour only (menu, dropdowns, search) |

## Try it

Open `index.html` in a browser (double-click or “Open with Live Server” in VS Code/Cursor).

**Keyboard:** Tab → skip link → header → Menu → links → Escape to close.

**Resize:** Below `64rem` = hamburger; at `64rem` and up = horizontal Wild TV+ style nav.

## Brand & accessibility colours

| Token | Hex | Use |
|-------|-----|-----|
| `--color-brand` | `#E4002B` | Official red — underlines, borders, skip-link background |
| `--color-brand-text` | `#ED2040` | Hover/active **text** on dark backgrounds (WCAG AA) |
| `--color-header-bg` | `rgba(0,0,0,0.65)` | Header overlay (keeps text readable on bright heroes) |

Replace `assets/wildtv-logo.svg` with official brand file when available. Login/register: phase 2.

Edit tokens at the top of `styles.css` (`:root`).

## When moving to production (wildtv.ca)

- Reuse the same header HTML/CSS/JS on all templates; change only `<main>` per page.
- Nav links and `aria-current="page"` should reflect the **current site page**, not the show name.
- Consider splitting into shared partials later (e.g. `header.html`) when you adopt a CMS or build tool — not required while learning.
