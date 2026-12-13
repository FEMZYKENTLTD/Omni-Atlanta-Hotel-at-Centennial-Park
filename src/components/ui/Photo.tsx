import { useState } from 'react'
import { resolveImage } from '@/lib/images'

type Props = {
  name: string
  alt: string
  className?: string
  /** Rendered width hint used to choose an appropriately sized derivative. */
  width?: number
  sizes?: string
  priority?: boolean
  /** Object-position override for art-directed cropping. */
  position?: string
}

/**
 * Local, self-hosted photograph with a graceful fallback: if a derivative is
 * missing the block renders as a tinted panel rather than a broken image.
 */
export function Photo({
  name,
  alt,
  className = '',
  width,
  sizes = '100vw',
  priority = false,
  position = 'center',
}: Props) {
  const [failed, setFailed] = useState(false)
  const src = resolveImage(name, width)

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`bg-gradient-to-br from-ink-800 via-ink-700 to-ink-900 ${className}`}
      />
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      sizes={sizes}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      onError={() => setFailed(true)}
      style={{ objectPosition: position }}
      className={`h-full w-full object-cover ${className}`}
    />
  )
}
