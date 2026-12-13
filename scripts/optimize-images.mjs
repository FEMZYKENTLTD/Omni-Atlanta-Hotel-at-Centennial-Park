import fs from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

/**
 * Image pipeline.
 *
 * Source photographs were sourced through listings and the property's own
 * published galleries (see CONTENT-SOURCES.md). They are staged in
 * `assets-src/` and re-encoded here into responsive WebP derivatives used by
 * the site. Nothing at runtime depends on a third-party image host.
 *
 * Run with: npm run images
 */

const ROOT = path.resolve(import.meta.dirname, '..')
const SRC = path.join(ROOT, 'assets-src')
const OUT = path.join(ROOT, 'public', 'images')

/** @type {{src: string, name: string, widths: number[], credit: string}[]} */
const MANIFEST = [
  { src: 'exterior-daylight.webp', name: 'exterior-daylight', widths: [845], credit: 'Omni Hotels & Resorts / property gallery' },
  { src: 'exterior-park-sunset.jpg', name: 'exterior-park-sunset', widths: [750], credit: 'Business Travel News listing gallery' },
  { src: 'exterior-tower.jpg', name: 'exterior-tower', widths: [656], credit: 'Travel Weekly listing gallery' },
  { src: 'guestroom-king-atrium.webp', name: 'guestroom-king-atrium', widths: [960], credit: 'Property booking gallery' },
  { src: 'guestroom-double-ferris.jpg', name: 'guestroom-double-ferris', widths: [1170], credit: 'Omni Hotels & Resorts' },
  { src: 'guestroom-king-balcony.jpg', name: 'guestroom-king-balcony', widths: [1000], credit: 'Discover Atlanta listing gallery' },
  { src: 'lobby-compass.jpg', name: 'lobby-compass', widths: [843], credit: 'Teneo Hospitality Group property gallery' },
  { src: 'lobby-wide.jpg', name: 'lobby-wide', widths: [1500], credit: 'Teneo Hospitality Group property gallery' },
  { src: 'lobby-lounge.jpg', name: 'lobby-lounge', widths: [1169], credit: 'Omni Hotels & Resorts' },
  { src: 'fitness-center.jpg', name: 'fitness-center', widths: [1170], credit: 'Omni Hotels & Resorts wellness gallery' },
  { src: 'grand-ballroom.jpg', name: 'grand-ballroom', widths: [1170], credit: 'Omni Hotels & Resorts meetings gallery' },
  { src: 'ballroom-rounds.jpg', name: 'ballroom-rounds', widths: [720], credit: 'Omni Hotels & Resorts meetings gallery' },
  { src: 'meeting-room.jpg', name: 'meeting-room', widths: [1170], credit: 'Omni Hotels & Resorts meetings gallery' },
  { src: 'atrium.jpg', name: 'atrium', widths: [800], credit: 'Omni Hotels & Resorts weddings gallery' },
  { src: 'top-draft.jpg', name: 'top-draft', widths: [1170], credit: 'ArtVue Glass / Top Draft project' },
  { src: 'centennial-grounds.jpg', name: 'centennial-grounds', widths: [1169], credit: 'Omni Hotels & Resorts dining gallery' },
  { src: 'vues-bar.jpg', name: 'vues-bar', widths: [1000], credit: 'The Incentivist / Omni Hotels & Resorts' },
  { src: 'fountain-of-rings.jpg', name: 'fountain-of-rings', widths: [1500], credit: 'Tripadvisor traveler photograph, Fountain of Rings' },
  { src: 'exterior-hero.webp', name: 'exterior-hero', widths: [1080], credit: 'Property photography, Omni Atlanta Hotel at Centennial Park' },
  { src: 'pool-deck.jpg', name: 'pool-deck', widths: [1500, 900], credit: 'Tripadvisor traveler photograph, pool deck' },
  { src: 'top-draft-terrace.jpg', name: 'top-draft-terrace', widths: [560], credit: 'ResortPass property gallery, Top Draft terrace' },
  { src: 'terrace-banquet.jpg', name: 'terrace-banquet', widths: [1170], credit: 'Omni Hotels & Resorts weddings gallery, Atrium Terrace' },
  { src: 'ballroom-theatre.jpg', name: 'ballroom-theatre', widths: [1170], credit: 'Omni Hotels & Resorts weddings gallery, Grand Ballroom' },
  { src: 'new-south-kitchen.png', name: 'new-south-kitchen', widths: [500], credit: 'OpenTable guest photograph, New South Kitchen' },
]

const QUALITY = 80

async function main() {
  await fs.mkdir(OUT, { recursive: true })

  /** @type {Record<string, unknown>[]} */
  const report = []
  let totalBytes = 0

  for (const item of MANIFEST) {
    const inputPath = path.join(SRC, item.src)
    let meta
    try {
      meta = await sharp(inputPath).metadata()
    } catch {
      console.warn(`skip: ${item.src} (not staged)`)
      continue
    }

    /** @type {{width: number, height: number, bytes: number, file: string}[]} */
    const variants = []

    for (const targetWidth of item.widths) {
      const width = Math.min(targetWidth, meta.width ?? targetWidth)
      const file = `${item.name}-${width}.webp`
      const outPath = path.join(OUT, file)
      const info = await sharp(inputPath)
        .rotate()
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: QUALITY, effort: 5 })
        .toFile(outPath)
      variants.push({ width: info.width, height: info.height, bytes: info.size, file })
      totalBytes += info.size
    }

    report.push({
      name: item.name,
      credit: item.credit,
      sourceWidth: meta.width,
      variants,
    })
  }

  await fs.writeFile(
    path.join(ROOT, 'src', 'data', 'image-manifest.json'),
    JSON.stringify(report, null, 2) + '\n',
  )

  console.log(`Processed ${report.length} photographs · ${(totalBytes / 1024 / 1024).toFixed(2)} MB total`)
}

main().catch((err) => {
  console.error(err)
  process.exitCode = 1
})
