import { ArrowUpRight, Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Reveal, SectionHeading } from '@/components/ui/Section'
import { Photo } from '@/components/ui/Photo'
import { hotel } from '@/data/hotel'

const notes = [
  'Direct indoor access to State Farm Arena and the Georgia World Congress Center',
  'One minute on foot from Centennial Olympic Park; MARTA station adjacent',
  'Closest hotel to Mercedes-Benz Stadium, across the street',
]

export function Welcome() {
  return (
    <section id="welcome" className="relative bg-stone-50 py-20 lg:py-[var(--spacing-section)]">
      <div className="shell grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow="The property"
            title={
              <>
                Built for the park, the arena and{' '}
                <span className="italic text-brass-600">everything between.</span>
              </>
            }
            intro="Two glass towers rise above Centennial Olympic Park, joined at the base by a marble lobby with a brass compass set into its floor. The hotel is a working convention address and a leisure base at once — the city's headline venues are reached without stepping outside."
          />

          <Reveal delay={120} className="mt-9">
            <ul className="space-y-4 border-t border-ink-900/10 pt-8">
              {notes.map((note) => (
                <li key={note} className="flex gap-3.5 text-[0.9375rem] leading-relaxed text-ink-700">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-park-500" aria-hidden />
                  {note}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={200} className="mt-9">
            <Link
              to="/about"
              className="group inline-flex items-center gap-2 font-sans text-[0.75rem] font-medium uppercase tracking-[0.16em] text-ink-900"
            >
              <span className="border-b border-ink-900/25 pb-1 transition-colors group-hover:border-brass-500">
                Read about the hotel
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            </Link>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <Reveal className="relative">
            <figure className="relative overflow-hidden">
              <div className="aspect-[4/3]">
                <Photo
                  name="exterior-park-sunset"
                  alt="The hotel's south tower framed by trees in Centennial Olympic Park at golden hour"
                  width={900}
                  sizes="(min-width: 1024px) 55vw, 100vw"
                />
              </div>
              <figcaption className="sr-only">
                Omni Atlanta Hotel at Centennial Park, seen from the park
              </figcaption>
            </figure>

            <div className="relative -mt-14 ml-auto mr-4 w-[min(19rem,80%)] bg-ink-900 px-6 py-6 text-stone-100 shadow-[0_30px_60px_-30px_rgba(11,20,22,0.7)] sm:-mt-20 sm:mr-8 lg:mr-10">
              <p className="font-display text-[1.05rem] leading-snug text-stone-50">
                &ldquo;The closest hotel to Mercedes-Benz Stadium &mdash; and adjacent to State Farm
                Arena.&rdquo;
              </p>
              <p className="mt-3 font-sans text-[0.625rem] uppercase tracking-[0.2em] text-brass-300">
                As described by the property
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {[
              { label: 'Check-in', value: hotel.checkIn },
              { label: 'Check-out', value: hotel.checkOut },
              { label: 'To ATL', value: `${hotel.airportDistanceMiles} miles` },
            ].map((item, index) => (
              <Reveal key={item.label} delay={index * 90}>
                <div className="border-t border-ink-900/15 pt-3">
                  <dt className="font-sans text-[0.625rem] uppercase tracking-[0.2em] text-ink-600">
                    {item.label}
                  </dt>
                  <dd className="mt-1.5 font-display text-[1.15rem] text-ink-900 tabular-nums">
                    {item.value}
                  </dd>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
