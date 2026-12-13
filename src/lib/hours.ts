/**
 * Opening-hours logic.
 *
 * The published hours are string ranges in the hotel's local timezone
 * (America/New_York). Parsing them lets the interface show an honest
 * "open now" indicator driven by real data rather than a hard-coded claim.
 *
 * Ranges such as 11 AM – 1 AM cross midnight and are handled explicitly.
 */

export type DayKey = 'sun' | 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat'

export type HoursRow = {
  /** Day keys the row applies to. */
  days: DayKey[]
  /** Minutes from midnight. */
  open: number
  close: number
  label: string
  value: string
}

const DAY_INDEX: Record<string, DayKey> = {
  Sun: 'sun',
  Mon: 'mon',
  Tue: 'tue',
  Wed: 'wed',
  Thu: 'thu',
  Fri: 'fri',
  Sat: 'sat',
}

const WEEK: DayKey[] = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat']

/** Time tokens that appear in published copy but are not clock times. */
const WORDS: Record<string, number> = {
  midnight: 0,
  noon: 720,
}

/** "6:30 AM" -> 390, "Midnight" -> 0 */
export function toMinutes(time: string): number | null {
  const word = WORDS[time.trim().toLowerCase()]
  if (word !== undefined) return word
  const match = /^(\d{1,2})(?::(\d{2}))?\s*(AM|PM)$/i.exec(time.trim())
  if (!match) return null
  let hour = Number(match[1])
  const minute = Number(match[2] ?? '0')
  const meridiem = match[3]!.toUpperCase()
  if (meridiem === 'PM' && hour !== 12) hour += 12
  if (meridiem === 'AM' && hour === 12) hour = 0
  return hour * 60 + minute
}

/** "11 AM – 1 AM" -> { open: 660, close: 60 } (close wraps past midnight) */
export function parseRange(value: string): { open: number; close: number } | null {
  const parts = value.split(/[\u2010-\u2015\u2212-]/).map((part) => part.trim())
  if (parts.length !== 2) return null
  const open = toMinutes(parts[0]!)
  const close = toMinutes(parts[1]!)
  if (open === null || close === null) return null
  // A midnight-to-midnight statement means all day; represent that as 24 h.
  if (open === 0 && close === 0) return { open: 0, close: 1440 }
  return { open, close }
}

const DAY_NAMES: Record<DayKey, string> = {
  sun: 'Sunday',
  mon: 'Monday',
  tue: 'Tuesday',
  wed: 'Wednesday',
  thu: 'Thursday',
  fri: 'Friday',
  sat: 'Saturday',
}

/** Expand a human label like "Monday – Saturday" or "Daily" into day keys. */
export function expandDays(label: string): DayKey[] {
  const normalised = label.split('·').pop()!.trim()
  if (/^daily$/i.test(normalised)) return [...WEEK]

  const range = /^(Sun|Mon|Tue|Wed|Thu|Fri|Sat)[a-z]*\s*[\u2010-\u2015\u2212-]\s*(Sun|Mon|Tue|Wed|Thu|Fri|Sat)/i.exec(
    normalised,
  )
  if (range) {
    const from = WEEK.indexOf(DAY_INDEX[range[1]!.slice(0, 3)]!)
    const to = WEEK.indexOf(DAY_INDEX[range[2]!.slice(0, 3)]!)
    if (from === -1 || to === -1) return []
    const days: DayKey[] = []
    let cursor = from
    for (let step = 0; step < 7; step += 1) {
      days.push(WEEK[cursor]!)
      if (cursor === to) break
      cursor = (cursor + 1) % 7
    }
    return days
  }

  const single = /^(Sun|Mon|Tue|Wed|Thu|Fri|Sat)/i.exec(normalised)
  if (single) return [DAY_INDEX[single[1]!.slice(0, 3)]!]
  return []
}

export function buildRows(rows: readonly { label: string; value: string }[]): HoursRow[] {
  const result: HoursRow[] = []
  for (const row of rows) {
    const range = parseRange(row.value)
    const days = expandDays(row.label)
    if (!range || days.length === 0) continue
    result.push({ days, ...range, label: row.label, value: row.value })
  }
  return result
}

/** Local hotel time as day + minutes, regardless of the visitor's timezone. */
export function hotelNow(now = new Date()): { day: DayKey; minutes: number } {
  const formatted = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/New_York',
    weekday: 'short',
    hour: 'numeric',
    minute: 'numeric',
    hour12: false,
  }).formatToParts(now)

  const get = (type: string) => formatted.find((part) => part.type === type)?.value
  const day = DAY_INDEX[(get('weekday') ?? 'Mon').slice(0, 3)] ?? 'mon'
  const hour = Number(get('hour') ?? '0') % 24
  const minute = Number(get('minute') ?? '0')
  return { day, minutes: hour * 60 + minute }
}

export type OpenState =
  | { kind: 'open'; closesAt: string }
  | { kind: 'closed'; opensAt?: string; opensDay?: string }
  | { kind: 'unknown' }

const FULL_DAY = 1440

function formatMinutes(total: number): string {
  const minutes = ((total % 1440) + 1440) % 1440
  const hour24 = Math.floor(minutes / 60)
  const minute = minutes % 60
  const suffix = hour24 >= 12 ? 'PM' : 'AM'
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12
  return `${hour12}${minute ? `:${String(minute).padStart(2, '0')}` : ''} ${suffix}`
}

/**
 * Is the venue open right now?
 *
 * Each listed session is interpreted on the day it is listed. A session whose
 * close is earlier than its open runs past midnight and therefore also covers
 * the small hours of the *following* day. A midnight close (00:00) runs to the
 * very end of its listed day instead.
 */
export function openState(rows: HoursRow[], now = new Date()): OpenState {
  if (rows.length === 0) return { kind: 'unknown' }

  const { day, minutes } = hotelNow(now)
  const todayIndex = WEEK.indexOf(day)
  const yesterday = WEEK[(todayIndex + 6) % 7]!

  // 1. Small hours: a session listed yesterday that spills past midnight.
  for (const row of rows) {
    if (!row.days.includes(yesterday)) continue
    if (row.open === 0 && row.close === FULL_DAY) {
      return { kind: 'open', closesAt: 'Midnight' }
    }
    if (row.close < row.open && minutes < row.close) {
      return { kind: 'open', closesAt: formatMinutes(row.close) }
    }
    // Listed as running to midnight: the session is still in progress during
    // the first minutes of the new day, then ends at 00:00.
    if (row.close === 0 && row.open > 0 && minutes === 0) {
      return { kind: 'open', closesAt: 'Midnight' }
    }
  }

  // 2. Any session that opened earlier today and is still running.
  for (const row of rows) {
    if (!row.days.includes(day)) continue
    const open = row.open
    const end = row.close === 0 && open > 0 ? FULL_DAY : row.close
    if (minutes >= open && (minutes < end || (end < open && minutes < FULL_DAY))) {
      return { kind: 'open', closesAt: formatMinutes(end) }
    }
  }

  // 3. Closed: find the next session, starting with the rest of today.
  const laterToday = rows
    .filter((row) => row.days.includes(day) && row.open > minutes)
    .sort((a, b) => a.open - b.open)[0]
  if (laterToday) return { kind: 'closed', opensAt: formatMinutes(laterToday.open) }

  // 4. Otherwise look ahead through the week.
  for (let step = 1; step <= 7; step += 1) {
    const nextDay = WEEK[(todayIndex + step) % 7]!
    const next = rows
      .filter((row) => row.days.includes(nextDay))
      .sort((a, b) => a.open - b.open)[0]
    if (next) {
      return {
        kind: 'closed',
        opensAt: formatMinutes(next.open),
        opensDay: step === 1 ? 'tomorrow' : DAY_NAMES[nextDay],
      }
    }
  }

  return { kind: 'unknown' }
}
