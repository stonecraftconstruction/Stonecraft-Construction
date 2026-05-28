# Stonecraft Construction — Landing Page

A premium, minimalist landing page for **Stonecraft Construction**, a premier construction and renovation company based in Kitwe, Zambia.

## About

Stonecraft offers construction, paving, landscaping, fencing, painting, electrical services, interior design, and comprehensive property renovations across the Copperbelt and Zambia.

## Tech Stack

- **Framework**: TanStack Start (React, file-based routing)
- **Styling**: Tailwind CSS v4 + custom CSS variables (monochrome/dark palette)
- **Fonts**: Cormorant Garamond (display) + Outfit (body) via Google Fonts
- **Icons**: Inline SVG (no external icon library dependency)
- **Platform**: Netlify (deployed via `@netlify/vite-plugin-tanstack-start`)

## Features

- Hero section with bold headline, stats strip, and dual CTA
- Service grid (6 visible, expandable to 8) with per-service "Book Now" buttons
- About section with company philosophy + CEO blockquote
- Masonry-style project gallery with hover overlays
- Client testimonials grid
- Instant quotation CTA panel with contact details
- Full-width branded footer with social links, quick links, contact info
- Floating WhatsApp + Instagram action buttons
- Modal quotation form with success state
- Fully responsive across mobile and desktop
- Strict monochrome palette: deep blacks, off-whites, slate/charcoal grays

## Running Locally

```bash
npm install
npm run dev
```

The dev server starts at `http://localhost:3000`.

To use Netlify features locally (edge functions, forms, etc.):
```bash
netlify dev
```
This runs the site at `http://localhost:8888`.
