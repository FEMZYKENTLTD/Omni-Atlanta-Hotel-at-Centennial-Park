import { useEffect, useMemo, useState } from 'react'
import { buildRows, openState } from '@/lib/hours'

/**
 * Live "open now" indicator. The status is computed in the hotel's own
 * timezone from published hours, so it cannot drift or overstate availability.
 * It re-evaluates every minute and is never shown before hydration.
 */
export function OpenStatus({
  hours,
  className = '',
}: {
  hours: readonly { label: string; value: string }[]
  className?: string
}) {
  const rows = useMemo(() => buildRows(hours), [hours])
  const [now, setNow] = useState<Date | null>(null)

  useEffect(() => {
    setNow(new Date())
    const timer = window.setInterval(() => setNow(new Date()), 60_000)
    return () => window.clearInterval(timer)
  }, [])

  if (!now) return <span className={`inline-block h-4 w-24 animate-pulse rounded-sm bg-ink-900/10 ${className}`} aria-hidden />

  const state = openState(rows, now)

  const dot =
    state.kind === 'open' ? 'bg-park-500' : state.kind === 'unknown' ? 'bg-ink-400' : 'bg-brass-500'

  let text: string
  if (state.kind === 'open') text = `Open now · until ${state.closesAt}`
  else if (state.kind === 'closed' && state.opensAt)
    text = `Closed · opens ${state.opensAt}${state.opensDay ? ` ${state.opensDay}` : ''}`
  else if (state.kind === 'unknown') text = 'Call to confirm hours'
  else text = 'Closed today'

  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <span aria-hidden className={`h-1.5 w-1.5 rounded-full ${dot}`} />
      <span className="font-sans text-[0.6875rem] uppercase tracking-[0.12em]">{text}</span>
    </span>
  )
}
