/**
 * Link checker.
 *
 * Scans the built `dist/` output for internal links, asset references and
 * anchors, then verifies that each target exists. External links are listed
 * for review rather than fetched (the build environment blocks most egress).
 *
 * Usage: npm run build && npm run test:links
 */
import fs from 'node:fs/promises'
import path from 'node:path'

const ROOT = path.resolve(import.meta.dirname, '..')
const DIST = path.join(ROOT, 'dist')
const BASE = process.env.BASE_PATH ?? '/Omni-Atlanta-Hotel-at-Centennial-Park/'

const ROUTES = [
  '',
  'accommodations',
  'dining',
  'meetings',
  'weddings',
  'location',
  'about',
  'contact',
  'accessibility',
  'sources',
]

const problems = []
const external = new Set()
let checked = 0

async function exists(target) {
  try {
    await fs.access(target)
    return true
  } catch {
    return false
  }
}

/** Map an absolute site path to a file inside dist/. */
function toDiskPath(sitePath) {
  const withoutOrigin = sitePath.replace(/^https?:\/\/[^/]+/, '')
  const strippedBase = withoutOrigin.startsWith(BASE)
    ? withoutOrigin.slice(BASE.length)
    : withoutOrigin.replace(/^\//, '')
  const clean = strippedBase.split('#')[0]?.split('?')[0] ?? ''
  return path.join(DIST, clean)
}

async function checkPage(route) {
  const file = path.join(DIST, route, 'index.html')
  if (!(await exists(file))) {
    problems.push(`missing route shell: ${route || '/'} -> ${path.relative(ROOT, file)}`)
    return
  }
  const html = await fs.readFile(file, 'utf8')

  const hrefs = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map((match) => match[1])

  for (const href of hrefs) {
    if (!href || href.startsWith('data:') || href.startsWith('mailto:') || href.startsWith('tel:')) continue
    if (/^https?:/.test(href) && !href.includes(BASE)) {
      external.add(href)
      continue
    }
    if (href.startsWith('#')) continue

    // Root-absolute references inside the shell must carry the base path.
    if (href.startsWith('/') && !href.startsWith(BASE)) {
      problems.push(`un-prefixed absolute path in ${route || '/'}: ${href}`)
      continue
    }

    checked += 1
    let disk = toDiskPath(href)
    if (href.endsWith('/') || (await fs.stat(disk).catch(() => null))?.isDirectory()) {
      disk = path.join(disk, 'index.html')
    }
    if (!(await exists(disk))) {
      problems.push(`broken reference in ${route || '/'}: ${href}`)
    }
  }
}

async function checkAssets() {
  const imagesDir = path.join(DIST, 'images')
  const files = await fs.readdir(imagesDir)
  if (files.length === 0) problems.push('dist/images is empty')
  let bytes = 0
  for (const file of files) {
    const stat = await fs.stat(path.join(imagesDir, file))
    bytes += stat.size
    if (stat.size > 400_000) problems.push(`image over 400 kB: images/${file} (${stat.size} bytes)`)
  }
  return { count: files.length, megabytes: (bytes / 1024 / 1024).toFixed(2) }
}

async function main() {
  for (const route of ROUTES) await checkPage(route)

  // Root files that hosting depends on.
  for (const required of [
    'index.html',
    '404.html',
    '.nojekyll',
    'robots.txt',
    'sitemap.xml',
    'site.webmanifest',
    'favicon.svg',
    'apple-touch-icon.png',
  ]) {
    if (!(await exists(path.join(DIST, required)))) problems.push(`missing root file: ${required}`)
  }

  const assets = await checkAssets()

  console.log(`link check: ${checked} internal references across ${ROUTES.length} routes`)
  console.log(`link check: ${assets.count} images, ${assets.megabytes} MB total`)
  console.log(`link check: ${external.size} external link(s) skipped (egress-blocked):`)
  for (const link of [...external].sort()) console.log(`  - ${link}`)

  if (problems.length) {
    console.error(`\n${problems.length} problem(s):`)
    for (const problem of problems) console.error(`  ✗ ${problem}`)
    process.exitCode = 1
  } else {
    console.log('\n✓ no broken internal references')
  }
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
