# AGENTS.md — Stonecraft Construction Landing Page

## Project Overview

Single-page marketing site for Stonecraft Construction (Kitwe, Zambia). Built with TanStack Start + React + Tailwind CSS v4. All content lives in one route file; no database, no auth, no API routes.

## Key Directories

```
src/
  routes/
    __root.tsx      # HTML shell, Google Fonts import, meta tags
    index.tsx       # Entire landing page (all sections in one component)
  styles.css        # Global CSS: variables, utility classes, component styles
public/             # Static assets (favicon, placeholder image)
netlify.toml        # Build config for Netlify
vite.config.ts      # Vite + TanStack Start + Tailwind + Netlify plugins
```

## Architecture Decisions

- **Single-file page**: All sections (Hero, Services, About, Gallery, Reviews, CTA, Footer) are in `src/routes/index.tsx`. This keeps the landing page easy to edit in one place. If the site grows to multiple pages, split into separate route files.
- **Inline SVG icons**: No icon library installed — all icons are hand-coded SVGs inside `index.tsx`. This avoids bundle overhead for a landing page.
- **CSS variables over Tailwind utilities for theming**: The dark monochrome palette is defined in `styles.css` using CSS custom properties (`--black`, `--charcoal`, `--slate-dark`, etc.). Tailwind is used for layout utilities; color/typography use the CSS vars directly via inline styles.
- **No external image dependencies**: Gallery and hero use procedurally generated SVG placeholders. Replace with real `<img>` tags pointing to Netlify Image CDN URLs when real photos are available.
- **Modal state in-component**: The quotation modal state (`quoteOpen`, `quoteService`) is local React state in the root component.

## Coding Conventions

- Prefer inline `style` props for one-off values; use CSS class names defined in `styles.css` for reusable patterns (`btn-primary`, `service-card`, `review-card`, etc.).
- All SVG icons follow the pattern: named `Icon*` component, returns a `<svg>` element, no external dependencies.
- Section IDs (`#hero`, `#services`, `#about`, `#projects`, `#reviews`, `#contact`) must stay stable — they are referenced in nav links and anchor hrefs.
- Data arrays (`SERVICES`, `GALLERY_ITEMS`, `REVIEWS`) are defined at module scope above the component. Add/edit content there, not inside JSX.

## Adding Real Images

Replace `<GalleryPlaceholder />` components in the gallery grid with:
```tsx
// Netlify Image CDN (recommended):
<img src="/.netlify/images?url=/images/project.jpg&w=800&fit=cover" alt="Project description" />
```

## Extending Services

Add entries to the `SERVICES` array. The grid is `auto-fill minmax(290px, 1fr)` — new cards flow automatically. The "View All Services" toggle shows the first 6 items; everything beyond index 5 is hidden until expanded.

## Development Commands

```bash
npm run dev    # Start Vite dev server on port 3000
npm run build  # Production build
```
