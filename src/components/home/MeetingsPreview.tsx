import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Eyebrow, Reveal } from '@/components/ui/Section'
import { Photo } from '@/components/ui/Photo'

const spaces = [
  { name: 'Grand Ballroom', size: '19,864 sq ft', capacity: 'Up to 2,200' },
  { name: 'International Ballroom', size: '14,196 sq ft', capacity: 'Divisible into six' },
  { name: 'Atrium Terrace', size: '12,000 sq ft', capacity: 'Glass-enclosed' },
  { name: 'Total function space', size: '120,000 sq ft', capacity: '45 rooms' },
]

export function MeetingsPreview() {
  return (
    <section className="relative bg-ink-900 text-stone-200">
      <div className="grid lg:grid-cols-2">
        <div className="relative min-h-[22rem] overflow-hidden lg:min-h-[38rem]">
          <Photo
            name="grand-ballroom"
            alt="The Grand Ballroom at the Omni Atlanta Hotel at Centennial Park set with round tables"
            width={1400}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="absolute inset-0"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-r from-ink-950/30 via-transparent to-ink-900/60 lg:bg-gradient-to-r lg:from-transparent lg:to-ink-900"
          />
          <div className="absolute bottom-6 left-6 border-l border-brass-300/60 pl-4 lg:bottom-10 lg:left-10">
            <p className="font-sans text-[0.625rem] uppercase tracking-[0.22em] text-brass-200">
              Grand Ballroom
            </p>
            <p className="mt-1 font-display text-xl text-stone-50">19,864 sq ft</p>
          </div>
        </div>

        <div className="flex flex-col justify-center px-6 py-16 sm:px-10 lg:px-14 lg:py-24 xl:px-20">
          <Reveal>
            <Eyebrow tone="brass">Meetings &amp; events</Eyebrow>
            <h2 className="mt-5 font-display text-[clamp(1.9rem,1.1rem+2.2vw,3.1rem)] leading-[1.05] text-stone-50">
              A convention address,
              <span className="block italic text-brass-200">wired for the work.</span>
            </h2>
            <p className="mt-6 max-w-lg text-[0.95rem] leading-[1.75] text-stone-300/85">
              120,000 square feet of function space across 45 rooms, with the largest ballroom
              seating 2,200. A connector bridge links the hotel to the Georgia World Congress
              Center and its additional exhibition floor.
            </p>
          </Reveal>

          <ul className="mt-10 divide-y divide-white/10 border-y border-white/10">
            {spaces.map((space, index) => (
              <Reveal as="li" key={space.name} delay={index * 80}>
                <div className="grid grid-cols-[1fr_auto] items-baseline gap-4 py-4">
                  <span className="font-display text-[1.05rem] text-stone-100">{space.name}</span>
                  <span className="text-right font-sans text-[0.6875rem] uppercase tracking-[0.14em] text-stone-400">
                    {space.size}
                    <span className="mx-2 text-brass-500" aria-hidden>
                      /
                    </span>
                    {space.capacity}
                  </span>
                </div>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={180} className="mt-9">
            <Link
              to="/meetings"
              className="group inline-flex items-center gap-2.5 bg-brass-400 px-6 py-3.5 font-sans text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-ink-950 transition-colors hover:bg-brass-300"
            >
              Meeting &amp; event space
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
