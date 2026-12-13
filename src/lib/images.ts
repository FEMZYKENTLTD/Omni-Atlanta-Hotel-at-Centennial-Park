import manifest from '@/data/image-manifest.json'

type Variant = { width: number; height: number; bytes: number; file: string }
type Entry = { name: string; credit: string; sourceWidth: number; variants: Variant[] }

const entries = manifest as Entry[]

const byName = new Map<string, Entry>(entries.map((entry) => [entry.name, entry]))

/** Resolve a manifest key to a versioned URL that respects Vite's base path. */
export function resolveImage(name: string, preferredWidth?: number): string | null {
  const entry = byName.get(name)
  if (!entry || entry.variants.length === 0) return null

  const sorted = [...entry.variants].sort((a, b) => a.width - b.width)
  const chosen =
    preferredWidth === undefined
      ? (sorted.find((v) => v.width >= 1200) ?? sorted[sorted.length - 1])
      : (sorted.find((v) => v.width >= preferredWidth) ?? sorted[sorted.length - 1])

  return `${import.meta.env.BASE_URL}images/${chosen!.file}`
}

export function imageMeta(name: string): Variant | undefined {
  const entry = byName.get(name)
  if (!entry) return undefined
  return entry.variants[entry.variants.length - 1]
}

export function imageCredit(name: string): string | undefined {
  return byName.get(name)?.credit
}

/** Kept for the sources page: the full credit list, deduplicated. */
export const imageCredits = entries.reduce<{ credit: string; images: string[] }[]>(
  (acc, entry) => {
    const existing = acc.find((item) => item.credit === entry.credit)
    if (existing) {
      existing.images.push(entry.name)
    } else {
      acc.push({ credit: entry.credit, images: [entry.name] })
    }
    return acc
  },
  [],
)
