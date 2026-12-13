/**
 * Unit tests for the opening-hours engine.
 * Run with: npm run test:hours
 */
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'

// Transpile the TypeScript module to plain ESM so it can be imported directly.
fs.mkdirSync('/tmp/omni-test', { recursive: true })
execFileSync(
  'npx',
  ['esbuild', 'src/lib/hours.ts', '--format=esm', '--outfile=/tmp/omni-test/hours.mjs', '--log-level=error'],
  { stdio: 'inherit' },
)

const { buildRows, openState, hotelNow, expandDays, parseRange, toMinutes } = await import(
  '/tmp/omni-test/hours.mjs'
)

// Fixed instants written in New York local time (2026-08-12 is a Wednesday).
const at = (iso) => new Date(iso)
const WED = (hh, mm = 0) => at(`2026-08-12T${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}:00-04:00`)
const SUN = (hh, mm = 0) => at(`2026-08-16T${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}:00-04:00`)
const MON = (hh, mm = 0) => at(`2026-08-17T${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}:00-04:00`)

let passed = 0
const test = (name, fn) => {
  fn()
  passed += 1
  console.log(`  ✓ ${name}`)
}

const grounds = buildRows([{ label: 'Daily', value: '6 AM – Midnight' }])
const topDraft = buildRows([
  { label: 'Monday – Saturday', value: '11 AM – 1 AM' },
  { label: 'Sunday', value: '11 AM – Midnight' },
])
const nsk = buildRows([
  { label: 'Breakfast · Mon–Fri', value: '6:30 AM – 11 AM' },
  { label: 'Breakfast buffet · Sat–Sun', value: '6:30 AM – 12 PM' },
  { label: 'Lunch · Mon–Fri', value: '11 AM – 2 PM' },
  { label: 'Dinner · Mon–Sat', value: '5 PM – 10 PM' },
])

console.log('parsing')

test('time tokens', () => {
  assert.equal(toMinutes('6:30 AM'), 390)
  assert.equal(toMinutes('12 PM'), 720)
  assert.equal(toMinutes('12 AM'), 0)
  assert.equal(toMinutes('Midnight'), 0)
  assert.equal(toMinutes('nonsense'), null)
})

test('en-dash and hyphen ranges', () => {
  assert.deepEqual(parseRange('11 AM – 1 AM'), { open: 660, close: 60 })
  assert.deepEqual(parseRange('11 AM - 1 AM'), { open: 660, close: 60 })
  assert.deepEqual(parseRange('6 AM – Midnight'), { open: 360, close: 0 })
})

test('day expansion', () => {
  assert.deepEqual(expandDays('Daily'), ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'])
  assert.deepEqual(expandDays('Monday – Saturday'), ['mon', 'tue', 'wed', 'thu', 'fri', 'sat'])
  assert.deepEqual(expandDays('Friday – Saturday'), ['fri', 'sat'])
  assert.deepEqual(expandDays('Breakfast · Sat–Sun'), ['sat', 'sun'])
})

test('hotel timezone is honoured', () => {
  assert.deepEqual(hotelNow(at('2026-08-12T16:00:00Z')), { day: 'wed', minutes: 720 })
  assert.deepEqual(hotelNow(at('2026-01-14T16:00:00Z')), { day: 'wed', minutes: 660 })
})

console.log('sessions')

test('daily 06:00–midnight across the day', () => {
  assert.equal(openState(grounds, WED(5)).kind, 'closed')
  assert.deepEqual(openState(grounds, WED(5)), { kind: 'closed', opensAt: '6 AM' })
  assert.deepEqual(openState(grounds, WED(6)), { kind: 'open', closesAt: '12 AM' })
  assert.equal(openState(grounds, WED(23, 59)).kind, 'open')
  assert.equal(openState(grounds, WED(0, 30)).kind, 'closed')
})

test('bar closing at 1 AM keeps the previous day open', () => {
  assert.deepEqual(openState(topDraft, WED(0, 30)), { kind: 'open', closesAt: '1 AM' })
  assert.equal(openState(topDraft, WED(2)).kind, 'closed')
  assert.deepEqual(openState(topDraft, WED(12)), { kind: 'open', closesAt: '1 AM' })
  assert.equal(openState(topDraft, WED(23, 30)).kind, 'open')
})

test('sunday closes at midnight', () => {
  assert.deepEqual(openState(topDraft, SUN(12)), { kind: 'open', closesAt: '12 AM' })
  assert.deepEqual(openState(topDraft, SUN(23, 59)), { kind: 'open', closesAt: '12 AM' })
  assert.equal(openState(topDraft, SUN(9)).kind, 'closed')
})

test('the sunday bar tail rolls into monday', () => {
  // Sunday lists 11 AM – Midnight; at 00:30 Monday the bar has shut.
  assert.equal(openState(topDraft, MON(0, 30)).kind, 'closed')
  // But Monday's own 11 AM–1 AM session means it reopens at 11 AM.
  assert.deepEqual(openState(topDraft, MON(0, 30)), { kind: 'closed', opensAt: '11 AM' })
})

test('split service days report the right gaps', () => {
  assert.deepEqual(openState(nsk, WED(10)), { kind: 'open', closesAt: '11 AM' })
  assert.deepEqual(openState(nsk, WED(11, 30)), { kind: 'open', closesAt: '2 PM' })
  assert.deepEqual(openState(nsk, WED(15)), { kind: 'closed', opensAt: '5 PM' })
  assert.deepEqual(openState(nsk, WED(6)), { kind: 'closed', opensAt: '6:30 AM' })
  assert.deepEqual(openState(nsk, WED(6, 45)), { kind: 'open', closesAt: '11 AM' })
})

test('sunday has a buffet but no dinner', () => {
  assert.deepEqual(openState(nsk, SUN(10)), { kind: 'open', closesAt: '12 PM' })
  assert.deepEqual(openState(nsk, SUN(13)), {
    kind: 'closed',
    opensAt: '6:30 AM',
    opensDay: 'tomorrow',
  })
})

test('no published hours reads as unknown, never open', () => {
  assert.deepEqual(openState([], WED(12)), { kind: 'unknown' })
})

console.log(`\n${passed} tests passed`)

// Also exercise the pure helpers in isolation.
assert.deepEqual(parseRange('Midnight – 2 AM'), { open: 0, close: 120 })
console.log('edge: midnight open parses correctly')
