# AGENTS.md — DesignBundlesPro Architecture

A premium digital design marketplace built with TanStack Start + Tailwind CSS v4, deployed on Netlify.

## Project Overview

**DesignBundlesPro** sells SVG, PNG, EPS, and PDF design bundles to Etsy sellers, POD businesses, and crafters. It redirects buyers to Gumroad for payment and uses Netlify Forms for the custom order form.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start (React SSR) |
| Routing | TanStack Router v1 (file-based) |
| Build | Vite 7 |
| Styling | Tailwind CSS v4 + custom CSS |
| Forms | Netlify Forms (AJAX) |
| Fonts | Google Fonts (Playfair Display + Inter) |
| Deployment | Netlify |

## Directory Structure

```
src/
  routes/
    __root.tsx        # HTML shell — Nav + Footer on every page
    index.tsx         # Home page (hero, features, bundle preview, gallery preview, CTA)
    bundles.tsx       # Bundle pricing cards with Gumroad buy links
    gallery.tsx       # 50-item filterable gallery with category state
    license.tsx       # License comparison (Basic vs Full Commercial) + FAQ
    custom-order.tsx  # Custom order form (Netlify Forms via AJAX)
    contact.tsx       # Contact page (WhatsApp, email, social)
  components/
    Nav.tsx           # Sticky nav with mobile hamburger menu
    Footer.tsx        # Footer: links, contact info, social icons
  styles.css          # Global CSS: Tailwind @theme + custom utility classes
public/
  __forms.html        # Static HTML skeleton — Netlify Forms build-time detection
  favicon.ico
```

## Theme System

All colors and animations live in `src/styles.css`. Custom properties defined via `@theme`:

- `--color-gold: #d4af37` (primary accent)
- `--color-dark: #0a0a0a` (background)
- `--color-surface: #111111`
- `--color-card: #1a1a1a`

Key CSS utility classes:
- `.gold-text` / `.gold-text-shimmer` — gradient animated gold text
- `.btn-gold` / `.btn-outline-gold` — CTA button variants with glow animation
- `.card-luxury` — dark card with gold hover border + lift effect
- `.gallery-item` — zoom-on-hover gallery card
- `.input-luxury` — dark form input with gold focus ring
- `.badge-gold` — small pill label

## Netlify Forms

The custom order form submits via AJAX to `/__forms.html` (not `/`). The static skeleton at `public/__forms.html` registers the form at build time. Do **not** change the fetch target — SSR would intercept requests to `/`.

Form name: `custom-order` — must match in both the static skeleton and the React component.

## File-Based Routing

TanStack Router auto-generates `src/routeTree.gen.ts` from files in `src/routes/`. Add pages by creating new `.tsx` files. Never manually edit `routeTree.gen.ts`.

## Gumroad Integration

Each bundle in `src/routes/bundles.tsx` has a `gumroadUrl` field (currently `https://gumroad.com`). Replace with actual Gumroad product URLs when products are set up.

## Conventions

- **Components**: PascalCase
- **Routes**: file in `src/routes/` = URL path
- **No comments** except when WHY is non-obvious
- **Inline event handlers** used for hover color changes (simpler than Tailwind group/peer for dynamic color values not in the theme)
