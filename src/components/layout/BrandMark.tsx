/**
 * Wordmark: a compass-rose glyph (a direct nod to the brass rosette inlaid in
 * the hotel lobby floor) alongside a typographic lock-up.
 */
export function BrandMark({
  tone = 'dark',
  compact = false,
}: {
  tone?: 'dark' | 'light'
  compact?: boolean
}) {
  const primary = tone === 'light' ? 'text-stone-50' : 'text-ink-900'
  const secondary = tone === 'light' ? 'text-stone-300/80' : 'text-ink-600'

  return (
    <span className="flex items-center gap-3">
      <CompassRose className={tone === 'light' ? 'text-brass-300' : 'text-brass-500'} />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display ${compact ? 'text-[1.05rem]' : 'text-[1.15rem]'} tracking-[-0.01em] ${primary}`}
        >
          Omni Atlanta
        </span>
        <span
          className={`mt-1 font-sans text-[0.5625rem] font-medium uppercase tracking-[0.24em] ${secondary}`}
        >
          at Centennial Park
        </span>
      </span>
    </span>
  )
}

function CompassRose({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      aria-hidden="true"
      className={`h-8 w-8 shrink-0 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
    >
      <circle cx="20" cy="20" r="15.2" opacity="0.55" />
      <circle cx="20" cy="20" r="11" opacity="0.3" />
      <path d="M20 3.4 22.5 17.5 20 20 17.5 17.5Z" fill="currentColor" stroke="none" />
      <path d="M20 36.6 22.5 22.5 20 20 17.5 22.5Z" opacity="0.5" stroke="none" fill="currentColor" />
      <path d="M3.4 20 17.5 17.5 20 20 17.5 22.5Z" opacity="0.5" stroke="none" fill="currentColor" />
      <path d="M36.6 20 22.5 17.5 20 20 22.5 22.5Z" opacity="0.5" stroke="none" fill="currentColor" />
      <circle cx="20" cy="20" r="1.6" fill="currentColor" stroke="none" />
    </svg>
  )
}
