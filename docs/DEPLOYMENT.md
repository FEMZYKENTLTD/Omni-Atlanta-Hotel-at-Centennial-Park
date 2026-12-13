# Deployment guide

## Current live deployment

| Host | Status | URL |
|---|---|---|
| **Vercel** | **Live, production** | <https://omni-atlanta-centennial-park-kerifem.vercel.app> |
| GitHub Pages | Workflow builds green; deploy blocked on a repo setting | see §1 |
| Netlify | Config ready, not connected | — |

`npm run build:web` bakes the Vercel origin into `sitemap.xml` and `robots.txt`.
Client-side canonical tags derive from `window.location`, so each host emits its own
correct canonical URL without a rebuild.

Nothing here creates accounts, buys domains, installs paid services or stores credentials.

---

## 1. GitHub Pages — requires one manual setting

### Automatic (recommended)

The repository ships `.github/workflows/deploy-pages.yml`.

> **Status:** the workflow's `build` job (type check, lint, build, artifact upload)
> passes. The `deploy` job fails with
> `Failed to create deployment (status: 404) … Ensure GitHub Pages has been enabled`.
> The automation token carries `contents: write` but not repository **admin**, so Pages
> cannot be switched on programmatically. Enabling it is a one-time human step.

1. Open **Settings → Pages** in the repository.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Push to `main`. The workflow runs type check, lint, build and deploy.
4. The site appears at:

   ```
   https://femzykentltd.github.io/Omni-Atlanta-Hotel-at-Centennial-Park/
   ```

The workflow uses the project-site base path automatically (`npm run build`).

### Manual

```bash
npm ci
npm run verify
npm run build
# upload the contents of dist/ to the gh-pages branch, or use:
npx gh-pages -d dist
```

### Why the extra files matter

`scripts/postbuild.mjs` writes:

| File | Why |
|---|---|
| `404.html` | GitHub Pages serves it for unknown paths; the React router takes over and resolves the route |
| `<route>/index.html` | Lets deep links resolve even before the SPA fallback fires |
| `.nojekyll` | Stops Jekyll from ignoring files and folders |

---

## 2. Netlify — backup

`netlify.toml` is committed and self-contained.

| Setting | Value |
|---|---|
| Build command | `npm run build:web` |
| Publish directory | `dist` |
| Node | 22 |
| SPA rewrite | `/*` → `/index.html` (200) |
| Cache headers | Immutable for `/assets/*` and `/images/*` |

**Option A — Git integration**

1. Sign in to Netlify and choose **Add new site → Import an existing project**.
2. Select the GitHub repository. Netlify reads `netlify.toml` automatically.
3. Deploy. No environment variables are needed.

**Option B — CLI**

```bash
npm run build:web
npx netlify deploy --prod --dir=dist
```

---

## 3. Vercel — optional

`vercel.json` is committed and aligns the build with the root base path.

| Setting | Value |
|---|---|
| Framework preset | Vite |
| Build command | `npm run build:web` |
| Output directory | `dist` |
| Rewrites | `/(.*)` → `/index.html` |

**Option A — Git integration**

1. In Vercel, choose **Add New → Project** and import the repository.
2. Vercel detects Vite; `vercel.json` overrides the command and rewrite rule.
3. Deploy.

**Option B — CLI**

```bash
npx vercel --prod
```

If you deploy with Vercel's default Vite preset *without* `vercel.json`, set the build command to
`npm run build:web` so assets resolve from `/`.

---

## Environment parity check

| Host | Base path | Router basename | Sitemap origin |
|---|---|---|---|
| GitHub Pages | `/Omni-Atlanta-Hotel-at-Centennial-Park/` | derived from `BASE_URL` | `https://femzykentltd.github.io` |
| Netlify | `/` | `''` | override with `SITE_ORIGIN` |
| Vercel | `/` | `''` | override with `SITE_ORIGIN` |

To make the sitemap point at a custom domain:

```bash
SITE_ORIGIN=https://omni-atlanta.example.com BASE_PATH=/ npm run build:web
```

---

## What is intentionally **not** configured

- No domain has been purchased or connected.
- No analytics, tag manager or tracking pixel is installed.
- No forms endpoint, database, authentication or serverless function exists.
- No secrets, tokens or environment variables are required at build or runtime.
- No paid third-party service is used.
