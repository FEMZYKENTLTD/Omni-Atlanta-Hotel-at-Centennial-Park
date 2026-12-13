/**
 * Post-build tasks.
 *
 * Vite writes a single `index.html`; GitHub Pages needs each client-side route
 * to resolve, so the same shell is copied to `404.html` (GitHub's SPA fallback)
 * and to a directory index per route. Sitemap, robots.txt and the web manifest
 * are generated here so they always carry the right base path.
 */
import fs from 'node:fs/promises'
import path from 'node:path'

const ROOT = path.resolve(import.meta.dirname, '..')
const DIST = path.join(ROOT, 'dist')

const ORIGIN = process.env.SITE_ORIGIN ?? 'https://femzykentltd.github.io'
const BASE = process.env.BASE_PATH ?? '/Omni-Atlanta-Hotel-at-Centennial-Park/'
const SITE = `${ORIGIN}${BASE.replace(/\/$/, '')}`

const routes = [
  { path: '', priority: '1.0', changefreq: 'monthly' },
  { path: 'accommodations', priority: '0.9', changefreq: 'monthly' },
  { path: 'dining', priority: '0.9', changefreq: 'monthly' },
  { path: 'meetings', priority: '0.9', changefreq: 'monthly' },
  { path: 'weddings', priority: '0.8', changefreq: 'monthly' },
  { path: 'location', priority: '0.8', changefreq: 'monthly' },
  { path: 'about', priority: '0.7', changefreq: 'yearly' },
  { path: 'contact', priority: '0.8', changefreq: 'yearly' },
  { path: 'accessibility', priority: '0.4', changefreq: 'yearly' },
  { path: 'sources', priority: '0.3', changefreq: 'yearly' },
]

async function main() {
  const shell = await fs.readFile(path.join(DIST, 'index.html'), 'utf8')

  // GitHub Pages SPA fallback.
  await fs.writeFile(path.join(DIST, '404.html'), shell)

  // Directory index for each route (works without server rewrites).
  for (const route of routes) {
    if (!route.path) continue
    const dir = path.join(DIST, route.path)
    await fs.mkdir(dir, { recursive: true })
    await fs.writeFile(path.join(dir, 'index.html'), shell)
  }

  // .nojekyll so folders beginning with an underscore are served.
  await fs.writeFile(path.join(DIST, '.nojekyll'), '')

  const today = new Date().toISOString().slice(0, 10)
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (route) => `  <url>
    <loc>${SITE}${route.path ? `/${route.path}/` : '/'}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`
  await fs.writeFile(path.join(DIST, 'sitemap.xml'), sitemap)

  const robots = `# ${SITE}
User-agent: *
Allow: /

Sitemap: ${SITE}/sitemap.xml
`
  await fs.writeFile(path.join(DIST, 'robots.txt'), robots)

  const manifest = {
    name: 'Omni Atlanta Hotel at Centennial Park',
    short_name: 'Omni Atlanta',
    description:
      'A four-star convention hotel on Centennial Olympic Park in downtown Atlanta.',
    start_url: `${BASE}`,
    scope: BASE,
    display: 'standalone',
    background_color: '#fbf8f2',
    theme_color: '#0b1416',
    icons: [
      { src: `${BASE}favicon.svg`, sizes: 'any', type: 'image/svg+xml' },
      { src: `${BASE}icon-192.png`, sizes: '192x192', type: 'image/png' },
      { src: `${BASE}icon-512.png`, sizes: '512x512', type: 'image/png' },
    ],
  }
  await fs.writeFile(
    path.join(DIST, 'site.webmanifest'),
    JSON.stringify(manifest, null, 2) + '\n',
  )

  console.log(`postbuild: shell copied to 404 + ${routes.length - 1} route folders`)
  console.log(`postbuild: sitemap, robots, manifest written for ${SITE}`)
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
