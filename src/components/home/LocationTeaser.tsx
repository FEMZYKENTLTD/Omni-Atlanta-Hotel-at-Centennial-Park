import { MapPin, TrainFront } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Reveal, SectionHeading } from '@/components/ui/Section'
import { hotel, transitNotes } from '@/data/hotel'

const nearby = [
  { name: 'Centennial Olympic Park', meta: '1-minute walk' },
  { name: 'College Football Hall of Fame', meta: '2–3-minute walk' },
  { name: 'State Farm Arena', meta: 'Direct indoor access' },
  { name: 'Georgia World Congress Center', meta: 'Direct indoor access' },
  { name: 'Mercedes-Benz Stadium', meta: 'Across the street' },
  { name: 'Georgia Aquarium', meta: '7-minute walk' },
]

export function LocationTeaser() {
  return (
    <section className="bg-stone-100 py-20 lg:py-[var(--spacing-section)]">
      <div className="shell">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Location"
              title={
                <>
                  Downtown, without
                  <br className="hidden sm:block" /> the guesswork.
                </>
              }
              intro="Two blocks from the Fountain of Rings, beside a MARTA station and 12 miles from Hartsfield-Jackson. Getting out of the hotel is as easy as arriving."
            />

            <Reveal delay={120} className="mt-9">
              <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-t border-ink-900/10 pt-8">
                {transitNotes.map((note) => (
                  <div key={note.label}>
                    <dt className="inline-flex items-center gap-2 font-sans text-[0.625rem] uppercase tracking-[0.18em] text-ink-600">
                      <TrainFront className="h-3 w-3" aria-hidden />
                      {note.label}
                    </dt>
                    <dd className="mt-1.5 text-[0.875rem] text-ink-800">{note.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={180} className="mt-8">
              <a
                href={hotel.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 text-[0.75rem] font-medium uppercase tracking-[0.15em] text-ink-900"
              >
                <MapPin className="h-4 w-4 text-brass-500" aria-hidden />
                <span className="border-b border-ink-900/25 pb-1 group-hover:border-brass-500">
                  {hotel.address.street}, {hotel.address.city}
                </span>
              </a>
              <Link
                to="/location"
                className="mt-4 block font-sans text-[0.75rem] uppercase tracking-[0.15em] text-brass-600 hover:text-ink-900"
              >
                Directions, parking &amp; transport &rarr;
              </Link>
            </Reveal>
          </div>

          <Reveal className="relative">
            <div className="relative overflow-hidden border border-ink-900/10 bg-stone-50">
              <div className="flex items-center justify-between border-b border-ink-900/10 px-6 py-4">
                <p className="font-sans text-[0.625rem] uppercase tracking-[0.2em] text-ink-600">
                  Walking from the hotel
                </p>
                <span className="font-sans text-[0.625rem] uppercase tracking-[0.16em] text-brass-600">
                  Centennial Park District
                </span>
              </div>
              <ul className="divide-y divide-ink-900/8">
                {nearby.map((place, index) => (
                  <li key={place.name}>
                    <div className="flex items-center justify-between gap-6 px-6 py-4">
                      <div className="flex items-baseline gap-4">
                        <span className="font-sans text-[0.625rem] tabular-nums text-ink-400">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span className="text-[0.9375rem] text-ink-800">{place.name}</span>
                      </div>
                      <span className="shrink-0 font-sans text-[0.6875rem] uppercase tracking-[0.1em] text-ink-600">
                        {place.meta}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="border-t border-ink-900/10 bg-ink-900 px-6 py-4">
                <p className="text-[0.75rem] leading-relaxed text-stone-300/85">
                  Walking times as published by the property.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
