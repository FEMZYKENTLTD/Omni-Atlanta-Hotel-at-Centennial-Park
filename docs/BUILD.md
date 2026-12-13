# Build guide

## What a production build does

```bash
npm run build
```

1. **`tsc -b`** — full TypeScript project build (app + node configs) with strict settings.
2. **`vite build`** — bundles to `dist/` targeting ES2022.
3. **`node scripts/postbuild.mjs`** — writes everything a static host needs:
   - `404.html` (GitHub Pages SPA fallback)
   - `accommodations/index.html`, `dining/index.html`, … one shell per route
   - `.nojekyll`
   - `sitemap.xml`
   - `robots.txt`
   - `site.webmanifest`

## Base paths

The site deploys to two different path shapes from one codebase:

| Target | Command | Base |
|---|---|---|
| GitHub Pages project site | `npm run build` | `/Omni-Atlanta-Hotel-at-Centennial-Park/` |
| Netlify / Vercel (root) | `npm run build:web` | `/` |

`BASE_PATH` is read by `vite.config.ts`, the router's `basename`, the image resolver and the
post-build script, so every generated asset, route and sitemap entry stays consistent.

```bash
BASE_PATH=/ npm run build            # root-domain build
BASE_PATH=/preview/ npm run build    # any other sub-path
```

Override the canonical origin used in the sitemap with `SITE_ORIGIN`:

```bash
SITE_ORIGIN=https://omni-atlanta.example.com npm run build
```

## Output

```
dist/
├─ index.html
├─ 404.html
├─ .nojekyll
├─ robots.txt
├─ sitemap.xml
├─ site.webmanifest
├─ favicon.svg
├─ apple-touch-icon.png
├─ icon-192.png
├─ icon-512.png
├─ images/                 24 WebP derivatives (~2.3 MB)
├─ assets/                 hashed JS, CSS and self-hosted font subsets
├─ accommodations/index.html
├─ dining/index.html
├─ meetings/index.html
├─ weddings/index.html
├─ location/index.html
├─ about/index.html
├─ contact/index.html
├─ accessibility/index.html
└─ sources/index.html
```

Typical bundle: ~112 kB gzipped JS, ~10 kB gzipped CSS, fonts loaded only for Latin where the
browser asks for them.

## Running the full verification

```bash
npm run verify
```

This runs, in order:

1. `typecheck` — strict TypeScript, `noUncheckedIndexedAccess`, `noUnusedLocals`.
2. `lint` — ESLint 9 flat config with type-aware rules and React Hooks rules.
3. `test:hours` — 11 unit tests covering parsing, timezone handling, split services and
   sessions that cross midnight.
4. `build` — production build to `dist/`.
5. `test:links` — scans every route shell in `dist/` for broken internal references, verifies
   all required root files exist, checks image count and reports any derivative over 400 kB.

A clean `npm run verify` is the release gate.

## Performance notes

- **Fonts** are self-hosted variable WOFF2 files shipped by Fontsource, referenced from CSS so
  the browser only fetches the subset it needs. No third-party font connection is made.
- **Images** are pre-encoded WebP at the exact rendered widths. The `<Photo>` component picks a
  derivative by the requested width, and there is a graceful tinted-panel fallback if a file is
  ever missing.
- **Below-the-fold images** use `loading="lazy"`; the hero and every page hero use
  `fetchpriority="high"` with `decoding="sync"`.
- **Motion** collapses to zero under `prefers-reduced-motion`, and reveal animations for
  scroll-triggered content skip observation entirely under that preference.

## Accessibility baseline

- Semantic landmarks (`header`, `nav`, `main`, `footer`), a skip link, and one `h1` per page.
- Visible focus ring on every interactive element, meeting WCAG 2.4.7.
- Keyboard-operable mobile menu with `aria-expanded` / `aria-controls`, Escape to close, and
  scroll locking while open.
- Contrast: body copy and interface text target ≥ 4.5:1; large display type targets ≥ 3:1.
- Reduced-motion support for all transitions and reveal effects.
- Decorative icons are `aria-hidden`; interactive icon-only controls carry an accessible name.

## Code quality conventions

- Feature-first components under `src/components/<area>/`.
- All copy and numbers live in `src/data/hotel.ts` or the page that renders them — never
  hard-coded twice.
- `Photo` is the only component that touches the image manifest.
- No component fetches anything at runtime.
