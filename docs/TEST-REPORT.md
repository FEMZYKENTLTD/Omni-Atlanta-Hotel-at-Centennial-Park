# Test report

**Build under test:** `npm run build` (GitHub Pages base path)
**Preview:** `npx vite preview` serving `dist/`
**Browser:** Chromium 160 (Playwright, headless)
**Date:** 13 December 2026

| Gate | Command | Result |
|---|---|---|
| TypeScript (strict) | `npm run typecheck` | **Pass** — 0 errors |
| ESLint (type-aware) | `npm run lint` | **Pass** — 0 errors, 0 warnings |
| Unit tests (hours engine) | `npm run test:hours` | **Pass** — 11 / 11 |
| Production build | `npm run build` | **Pass** — ~114 kB gzip JS, ~10 kB gzip CSS |
| Root-domain build | `BASE_PATH=/ npm run build` | **Pass** — assets resolve from `/` |
| Link / asset check | `npm run test:links` | **Pass** — 0 broken references |
| Interaction & a11y audit | Playwright script | **Pass** — 66 / 66 |
| Contrast audit | Playwright + WCAG maths | **Pass** after fixes — see §4 |

---

## 1. Unit tests — opening-hours engine

The live "open / closed" indicator parses the property's published hours and evaluates them in
`America/New_York`, so it cannot drift with the visitor's own timezone.

| # | Test | Result |
|---|---|---|
| 1 | Time tokens (`6:30 AM`, `12 PM`, `12 AM`, `Midnight`, invalid) | ✓ |
| 2 | En-dash **and** hyphen ranges parse identically | ✓ |
| 3 | Day expansion (`Daily`, `Monday – Saturday`, `Friday – Saturday`, `Sat–Sun` with a `·` prefix) | ✓ |
| 4 | Hotel timezone honoured (EDT **and** EST instants) | ✓ |
| 5 | `06:00 – Midnight` daily: closed 05:00, opens 06:00, open 23:59, closed 00:30 | ✓ |
| 6 | Bar closing at 1 AM keeps the previous day's session open | ✓ |
| 7 | Sunday session closing at midnight | ✓ |
| 8 | Sunday tail does not leak into Monday | ✓ |
| 9 | Split service: breakfast gap, lunch, dinner with a 5 PM reopen | ✓ |
| 10 | Sunday buffet but no Sunday dinner → "opens 6:30 AM tomorrow" | ✓ |
| 11 | No published hours → `unknown`, never `open` | ✓ |

Nine intermittent failures were found and fixed during development:

- En-dash (`–`) was not recognised as a range separator.
- `Midnight` was not parsed as a time token.
- A midnight close was mis-classified as an overnight session.
- Sessions running to 24:00 were evaluated against the wrong day.

## 2. Interaction audit (66 checks, all passing)

**Structure**

- One `<h1>` per route, on all 10 routes.
- Skip link is the first tab stop on every route.
- Every route has a unique `<title>` and meta description.
- `rel="noopener noreferrer"` on every `target="_blank"` link.

**Responsive**

- No horizontal overflow at **1440 px** on any of the 10 routes.
- No horizontal overflow at **360 px** on any of the 10 routes.
- No broken images on any route (all `naturalWidth > 0`).

**Mobile navigation**

- Menu button exposes `aria-expanded` and `aria-controls`.
- Panel expands, body scroll is locked while open.
- `Escape` closes the panel and restores scroll.

**Enquiry composer (no fake submission)**

- Topic chip selection updates the preview.
- Name and party-size fields feed the preview.
- "Open in email" produces `mailto:ATLCNNleads%40omnihotels.com` with an encoded subject and body.
- "Open in messages" produces `sms:+14048184320` with the encoded body.
- Copy control present (clipboard requires a secure context).

**Verified contact links**

- `tel:+14046590000` (hotel) and `tel:+14048184320` (group sales) present.
- `mailto:ATLCNNleads%40omnihotels.com` present.
- Google Maps directions link present.

**Live status**

- Four independent open/closed states render on `/dining`, each derived from its own hours.

**Reduced motion**

- With `prefers-reduced-motion: reduce`, **0** elements remain at `opacity: 0` — all content is
  visible immediately and no reveal observer runs.

## 3. Link and asset check

- **50 internal references** across 10 route shells: 0 broken.
- **24 image derivatives**: 0 over 400 kB; total 2.41 MB.
- Required root files present: `index.html`, `404.html`, `.nojekyll`, `robots.txt`,
  `sitemap.xml`, `site.webmanifest`, `favicon.svg`, `apple-touch-icon.png`.
- **0 external assets** requested — fonts, icons and photography are all self-hosted. The only
  external links are navigational (`omnihotels.com`, Google Maps) and are never fetched.

## 4. Contrast audit

A WCAG 2.2 relative-luminance calculation over every text node on all 10 routes.

**Defects found and fixed**

| Defect | Measured | Fix |
|---|---|---|
| Brass eyebrow text on stone-50 | 4.03 : 1 (needs 4.5) | `brass-500` → `#a37c36`, `brass-600` → `#866328` |
| "Directions, parking & transport" link | 3.76 : 1 | Uses the darkened `brass-600` |
| Walking distances on `/location` | 4.03 : 1 | Uses the darkened `brass-600` |
| Wordmark on non-home routes | 1 : 1 on light pages | Header is now solid-light on every route except the home hero |

**After fixes:** every measured text node on every route meets WCAG AA (≥ 4.5 : 1 for body text,
≥ 3 : 1 for large text). The only remaining flag is a false positive on the home hero wordmark,
where the sampled background is a dark photograph; a pixel crop of that region shows cream text
on near-black at well over 12 : 1.

**Known limitation:** text placed directly over photography (page heroes, the quote band) cannot
be measured by computed style. Each of these is backed by an explicit dark gradient scrim, and
manual review of desktop and mobile captures confirms legibility.

## 5. Visual QA

Screenshots captured and reviewed at 1440×900 and 390×844 for every route, including the
open mobile menu. Defects found and resolved during review:

| Defect | Resolution |
|---|---|
| Header invisible against the dark hero | Light-on-dark bar over the hero, solid on scroll |
| `New South Kitchen` used a ballroom photograph | Replaced with the restaurant's own dining-room photo |
| The weddings hero was too dark to read | Swapped for the brighter Grand Ballroom image |
| Scroll-reveal caused a flash of empty layout | `reveal` class is applied only after hydration |
| Missing vertical space above the hours rule | Increased to 36 px / 28 px |
| Amenities column was visually lopsided | Grid rebalanced to equal halves |

## 6. Defects intentionally not "fixed"

These are product decisions, not bugs:

- **No booking flow.** The site links to the hotel's own channel. Simulating a reservation
  would be a false interaction.
- **No form endpoint.** The composer opens the visitor's own mail or messaging app.
- **No rates.** Prices on the listing are time-sensitive and belong to the booking engine.

## 7. Reproducing the audit

```bash
npm ci
npm run verify                 # typecheck + lint + unit tests + build + link check
npx vite preview --port 4173 &
# then point the Playwright scripts at http://127.0.0.1:4173/Omni-Atlanta-Hotel-at-Centennial-Park/
```
