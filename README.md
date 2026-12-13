# Omni Atlanta Hotel at Centennial Park — website concept

A complete, production-ready marketing website for **Omni Atlanta Hotel at Centennial Park**,
designed and built as a **proposed** digital product by
**[KERIFEM DIGITAL VENTURES](https://github.com/FEMZYKENTLTD)**.

> **This is a proposal, not a commissioned build.** It is not an official
> Omni Hotels & Resorts website and is not affiliated with, authorised by or endorsed by the
> property. It exists to demonstrate what a modern, premium web presence for the hotel could
> look like.

---

**Live preview:** <https://omni-atlanta-centennial-park-kerifem.vercel.app>  
**Repository:** <https://github.com/FEMZYKENTLTD/Omni-Atlanta-Hotel-at-Centennial-Park>

## What this is

A static, front-end-only React application that presents the hotel's verified offering — its
rooms, four restaurants, event space, wedding venues and downtown location — through a
considered editorial design language drawn from the property itself: warm limestone, deep
ink-blue curtain wall, brass, and the compass rosette inlaid in the lobby floor.

| | |
|---|---|
| **Business** | Omni Atlanta Hotel at Centennial Park |
| **Category** | Hotel · four-star · Omni Hotels & Resorts |
| **Address** | 190 Marietta St NW, Atlanta, GA 30303 |
| **Telephone** | (404) 659-0000 |
| **Group sales** | (404) 818-4320 · ATLCNNleads@omnihotels.com |
| **Stack** | React 19 · TypeScript · Vite 7 · Tailwind CSS 4 |
| **Hosting** | Vercel (live) · GitHub Pages (workflow ready) · Netlify (backup) |
| **Backend** | None. No database, auth, payments or API keys. |

## Pages

| Route | Purpose |
|---|---|
| `/` | Home — hero, orientation, rooms, dining, amenities, events, location, contact |
| `/accommodations` | Room categories, suites, amenities and published policies |
| `/dining` | The four restaurants with exact published hours and live open/closed status |
| `/meetings` | 120,000 sq ft of event space, ballrooms, group sales contacts |
| `/weddings` | Venues, atrium, room blocks and the planning team |
| `/location` | Walking distances, parking rates, airport transfer, driving directions |
| `/about` | The hotel's story and a verified fact sheet |
| `/contact` | Direct lines, address and a message builder (opens your own mail app) |
| `/sources` | Every fact and every photograph, with its source |
| `/accessibility` | Accessibility commitments and known limitations |

## Design direction

- **Type** — Fraunces (an optical-size serif with genuine character) for display, Inter for
  interface and long-form text. Both self-hosted via Fontsource; no third-party font requests.
- **Colour** — ink `#0b1416`–`#2b464c`, stone `#fbf8f2`–`#dbcfb9`, brass `#d3ae63`, park
  green `#5c8a6b`. Brass is used only as an accent, never for body text.
- **Photography** — genuine property photographs, self-hosted as optimised WebP derivatives.
- **Motion** — restrained. Scroll-reveal, image scale on hover, and a one-pixel under-line
  transition. Everything collapses to instant under `prefers-reduced-motion`.
- **Layout** — a 12-column considered grid with generous negative space, asymmetric image
  placement and a recurring brass hairline.

## Genuine interactions only

There is no fake form, no fake booking, no fake payment and no invented confirmation message.

- The **message builder** on `/contact` composes a briefing and opens it in the visitor's own
  email or messaging client (`mailto:` / `sms:`), or copies it to the clipboard. Nothing is
  posted and nothing is stored.
- The **open/closed indicator** on dining pages is computed from the property's published
  hours in the hotel's own timezone (`America/New_York`), refreshed every minute, and is
  unit-tested. It is hidden until hydrated so it can never overstate availability.
- All telephone, email and Maps links use the hotel's **verified published details**, with
  `tel:`, `mailto:` and Google Maps directions.

## Documentation

- [`docs/INSTALLATION.md`](docs/INSTALLATION.md) — local setup and commands
- [`docs/BUILD.md`](docs/BUILD.md) — production builds and QA workflow
- [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md) — GitHub Pages, Netlify and Vercel
- [`CONTENT-SOURCES.md`](CONTENT-SOURCES.md) — the verified fact trail and photo credits
- [`docs/TEST-REPORT.md`](docs/TEST-REPORT.md) — what was tested, and the results

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173/Omni-Atlanta-Hotel-at-Centennial-Park/
npm run verify     # typecheck + lint + unit tests + build + link check
```

## Project structure

```
src/
├─ components/
│  ├─ layout/      Header, Footer, BrandMark, PageHero, CTASection
│  ├─ home/        Hero, Welcome, RoomsPreview, DiningPreview, Amenities,
│  │               MeetingsPreview, LocationTeaser, QuoteBand
│  ├─ ui/          Section, Photo, OpenStatus
│  └─ contact/     EnquiryComposer
├─ pages/          One component per route
├─ data/           hotel.ts (verified facts), image-manifest.json
├─ lib/            seo.ts, images.ts, hours.ts
├─ hooks/          useReveal.ts
└─ index.css       Design tokens and component classes
```

## Licence

Code: MIT. Text content derives from the property's published material.
Photographs remain the property of their respective owners — see
[`CONTENT-SOURCES.md`](CONTENT-SOURCES.md). No rights are asserted by KERIFEM DIGITAL
VENTURES over any Omni Hotels & Resorts material.
