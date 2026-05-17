# AGENTS.md

Project overview for AI agents and developers working on this codebase.

## Project

A single-page informational website for the **Maslov Oral Health Initiative** — a student-led oral health education outreach project helping children in Ukraine through workshops and hygiene kit distribution. The site is purely informational/educational; it is not a clinic, registered charity, or e-commerce site.

## Tech stack

| Layer | Technology |
|---|---|
| Framework | TanStack Start (SSR, file-based routing) |
| Frontend | React 19 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 (utility-first, no component library) |
| Forms | Netlify Forms (static skeleton in `public/contact-form.html`) |
| Deployment | Netlify |

## Directory structure

```
public/
  contact-form.html      # Static form skeleton — required for Netlify Forms detection
  favicon.ico
  placeholder.png
src/
  routes/
    __root.tsx           # Root layout: SiteNav (sticky, transparent→white on scroll), head metadata
    index.tsx            # Entire single-page site: Hero, About, What We Do, Outreach 2026, Get Involved, Contact + Footer
  styles.css             # Tailwind import + scroll-behavior: smooth
  router.tsx             # TanStack Router setup
netlify.toml             # Build config: vite build, publish dist/client
```

## Architecture decisions

### Single-page layout
The entire site lives in `src/routes/index.tsx`. All sections use HTML anchor IDs (`#home`, `#about`, etc.) and the nav links are plain `<a href="#section">` elements. This keeps the site simple and avoids unnecessary routing complexity for a purely informational site.

### Navigation
`SiteNav` is defined in `__root.tsx` so it persists across any future routes. It uses a `scrolled` state to transition from transparent (over the hero) to a white/blurred background on scroll. Mobile menu is a toggle with a hamburger icon.

### Netlify Forms
Form submissions use the Netlify Forms AJAX pattern (required for TanStack Start / React-rendered forms):
1. `public/contact-form.html` — static skeleton Netlify scans at build time to register the form
2. `ContactForm` in `index.tsx` — React component that POSTs via `fetch` to `/contact-form.html` with `application/x-www-form-urlencoded` encoding

**Do not change the `fetch` target to `/`** — that would route to the SSR function and bypass Netlify's form handler.

### Styling conventions
- Tailwind CSS 4 utility classes only — no component library
- Color palette: `slate-*` for text/backgrounds, `sky-*` for brand/CTA, `yellow-300` accent in hero
- `text-slate-600` for body copy, `text-slate-800` for headings
- Section backgrounds alternate: `bg-white` and `bg-slate-50`
- Rounded: `rounded-xl` (cards), `rounded-2xl` (larger panels), `rounded-lg` (buttons/inputs)

### TypeScript
- Strict mode; `@/` alias maps to `src/`
- Use `type` keyword for type-only imports

## Development commands

```bash
npm run dev      # Start dev server on port 3000
npm run build    # Production build
```

## Content tone

Warm, professional, and honest. The site consistently clarifies:
> "Not a registered charity, dental clinic, or treatment service."

This disclaimer appears in the About section, the What We Do notice, and the footer. Preserve it wherever content is updated.
