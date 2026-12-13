# Installation guide

## Requirements

| Tool | Version |
|---|---|
| Node.js | 22 LTS or newer (20.19+ also works) |
| npm | 10 or newer |
| Git | any recent version |

No database, API key, account or environment variable is required. The entire site is static.

## 1. Clone

```bash
git clone https://github.com/FEMZYKENTLTD/Omni-Atlanta-Hotel-at-Centennial-Park.git
cd Omni-Atlanta-Hotel-at-Centennial-Park
```

## 2. Install

```bash
npm install
```

This installs React, Vite, Tailwind CSS, TypeScript, Lucide icons, Fraunces/Inter fonts, and
`sharp` (build-time only, for the image pipeline).

## 3. Run the development server

```bash
npm run dev
```

The app is served with a GitHub Pages-style base path by default:

```
http://localhost:5173/Omni-Atlanta-Hotel-at-Centennial-Park/
```

To serve from the site root instead (useful for Netlify/Vercel parity):

```bash
BASE_PATH=/ npm run dev
```

The dev server binds to `0.0.0.0` and accepts proxied hosts, so it also works inside container
or sandbox preview environments.

## 4. Verify the installation

```bash
npm run typecheck   # TypeScript, no emit
npm run lint        # ESLint (flat config, type-aware)
npm run test:hours  # 11 unit tests for the opening-hours engine
```

## Available scripts

| Script | What it does |
|---|---|
| `npm run dev` | Vite dev server with HMR |
| `npm run build` | Type-check, production build to `dist/`, then post-build (SPA shells, sitemap, robots, manifest) |
| `npm run build:web` | Same, but with `BASE_PATH=/` for root-domain hosts |
| `npm run preview` | Serve the production build locally |
| `npm run typecheck` | `tsc -b --noEmit` |
| `npm run lint` | ESLint over the whole repo |
| `npm run images` | Re-encode `assets-src/` into `public/images/` and regenerate the manifest |
| `npm run test:hours` | Unit tests for opening-hours logic |
| `npm run test:links` | Scan the built `dist/` for broken internal references |
| `npm run test` | `test:hours` + `test:links` |
| `npm run verify` | typecheck → lint → unit tests → build → link check |

## Regenerating images

Source photographs live in `assets-src/`. To re-run the pipeline:

```bash
npm run images
```

This writes WebP derivatives into `public/images/` and rewrites
`src/data/image-manifest.json`. The build has no runtime dependency on any external image host.

## Troubleshooting

**Port 5173 already in use** — Vite picks the next free port; check the terminal output.

**`sharp` install fails** — `sharp` is only needed for `npm run images`. If you never
regenerate images, install with `npm install --omit=optional` or skip the script; the built
site does not require it.

**Paths break on refresh (404)** — this is expected on a static host without SPA rewrites.
`npm run build` writes a `404.html` and per-route directory shells for GitHub Pages; Netlify and
Vercel use their own rewrite rules (see `docs/DEPLOYMENT.md`).
