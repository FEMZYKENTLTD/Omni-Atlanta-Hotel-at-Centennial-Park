import { useMemo, useState } from 'react'
import { Check, Copy, Mail, MessageSquare, Send } from 'lucide-react'
import { hotel } from '@/data/hotel'

/**
 * A message composer, not a form. Nothing is posted anywhere: the visitor
 * builds a briefing and opens it in their own mail client (or copies it), so
 * there is no fake submission, no fake success state and no backend.
 */

const topics = [
  'A room reservation',
  'A meeting or conference',
  'A wedding or celebration',
  'Dining or a table booking',
  'Accessibility requirements',
  'Something else',
] as const

export function EnquiryComposer() {
  const [topic, setTopic] = useState<string>(topics[0])
  const [name, setName] = useState('')
  const [dates, setDates] = useState('')
  const [guests, setGuests] = useState('')
  const [notes, setNotes] = useState('')
  const [copied, setCopied] = useState(false)

  const message = useMemo(() => {
    const lines = [
      `Enquiry: ${topic}`,
      name.trim() ? `Name: ${name.trim()}` : null,
      dates.trim() ? `Dates: ${dates.trim()}` : null,
      guests.trim() ? `Party size: ${guests.trim()}` : null,
      notes.trim() ? `\n${notes.trim()}` : null,
      '',
      'Sent from the Omni Atlanta concept website.',
    ].filter((line) => line !== null)
    return lines.join('\n')
  }, [topic, name, dates, guests, notes])

  const mailto = `${hotel.email.href}?subject=${encodeURIComponent(
    topic,
  )}&body=${encodeURIComponent(message)}`

  const sms = `sms:+14048184320?&body=${encodeURIComponent(message)}`

  async function copy() {
    try {
      await navigator.clipboard.writeText(message)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2400)
    } catch {
      setCopied(false)
    }
  }

  const field =
    'w-full border-0 border-b border-ink-900/20 bg-transparent px-0 py-2.5 font-sans text-[0.9375rem] text-ink-900 placeholder:text-ink-500/70 focus:border-brass-500 focus:outline-none focus:ring-0'

  return (
    <div className="border border-ink-900/12 bg-stone-50">
      <div className="border-b border-ink-900/12 px-6 py-5 sm:px-8">
        <p className="eyebrow text-brass-600">
          <span aria-hidden className="h-px w-6 bg-current opacity-60" />
          Message builder
        </p>
        <h2 className="mt-3 font-display text-[1.5rem] leading-snug text-ink-900">
          Draft your enquiry
        </h2>
        <p className="mt-2 text-[0.8125rem] leading-relaxed text-ink-700/80">
          Build the message here, then open it in your own email or messaging app. Nothing is sent
          from this page and nothing is stored.
        </p>
      </div>

      <div className="space-y-6 px-6 py-6 sm:px-8">
        <fieldset>
          <legend className="font-sans text-[0.5625rem] uppercase tracking-[0.2em] text-ink-600">
            What is this about?
          </legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {topics.map((option) => {
              const active = topic === option
              return (
                <button
                  key={option}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setTopic(option)}
                  className={`border px-3 py-1.5 font-sans text-[0.75rem] transition-colors ${
                    active
                      ? 'border-ink-900 bg-ink-900 text-stone-50'
                      : 'border-ink-900/20 text-ink-700 hover:border-ink-900/45'
                  }`}
                >
                  {option}
                </button>
              )
            })}
          </div>
        </fieldset>

        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block">
            <span className="font-sans text-[0.5625rem] uppercase tracking-[0.2em] text-ink-600">
              Your name
            </span>
            <input
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="e.g. Alex Morgan"
              autoComplete="name"
              className={field}
            />
          </label>
          <label className="block">
            <span className="font-sans text-[0.5625rem] uppercase tracking-[0.2em] text-ink-600">
              Dates
            </span>
            <input
              type="text"
              value={dates}
              onChange={(event) => setDates(event.target.value)}
              placeholder="e.g. 12–15 March"
              className={field}
            />
          </label>
          <label className="block">
            <span className="font-sans text-[0.5625rem] uppercase tracking-[0.2em] text-ink-600">
              Party size
            </span>
            <input
              type="text"
              inputMode="numeric"
              value={guests}
              onChange={(event) => setGuests(event.target.value)}
              placeholder="e.g. 2 guests"
              className={field}
            />
          </label>
          <div className="sm:col-span-2">
            <label className="block">
              <span className="font-sans text-[0.5625rem] uppercase tracking-[0.2em] text-ink-600">
                Notes
              </span>
              <textarea
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                rows={4}
                placeholder="Anything the hotel should know in advance"
                className={`${field} resize-none`}
              />
            </label>
          </div>
        </div>

        <div className="rounded-none border border-ink-900/12 bg-stone-100 p-4">
          <p className="font-sans text-[0.5625rem] uppercase tracking-[0.2em] text-ink-600">
            Message preview
          </p>
          <pre className="mt-2 whitespace-pre-wrap font-sans text-[0.8125rem] leading-relaxed text-ink-800">
            {message}
          </pre>
        </div>

        <div className="flex flex-wrap gap-3">
          <a
            href={mailto}
            className="inline-flex items-center gap-2 bg-ink-900 px-5 py-3 font-sans text-[0.75rem] font-medium uppercase tracking-[0.14em] text-stone-50 transition-colors hover:bg-brass-500 hover:text-ink-950"
          >
            <Mail className="h-4 w-4" aria-hidden />
            Open in email
          </a>
          <a
            href={sms}
            className="inline-flex items-center gap-2 border border-ink-900/25 px-5 py-3 font-sans text-[0.75rem] font-medium uppercase tracking-[0.14em] text-ink-900 transition-colors hover:border-ink-900"
          >
            <MessageSquare className="h-4 w-4" aria-hidden />
            Open in messages
          </a>
          <button
            type="button"
            onClick={() => {
              void copy()
            }}
            className="inline-flex items-center gap-2 border border-ink-900/25 px-5 py-3 font-sans text-[0.75rem] font-medium uppercase tracking-[0.14em] text-ink-900 transition-colors hover:border-ink-900"
          >
            {copied ? <Check className="h-4 w-4 text-park-500" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
            {copied ? 'Copied' : 'Copy text'}
          </button>
        </div>

        <p className="flex items-start gap-2 text-[0.75rem] leading-relaxed text-ink-600">
          <Send className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
          These buttons open your own mail or messaging app with the text pre-filled. Delivery and
          reply come from the hotel, not from this website.
        </p>
      </div>
    </div>
  )
}
