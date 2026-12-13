import { ArrowUpRight, Clock } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Reveal, SectionHeading } from '@/components/ui/Section'
import { Photo } from '@/components/ui/Photo'
import { OpenStatus } from '@/components/ui/OpenStatus'
import { dining } from '@/data/hotel'

export function DiningPreview() {
  const [feature, ...rest] = dining

  return (
    <section className="relative overflow-hidden bg-ink-950 py-20 text-stone-200 lg:py-[var(--spacing-section)]">
      <div aria-hidden className="blueprint absolute inset-0 opacity-50" />
      <div className="shell relative">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Dining"
            tone="light"
            title={
              <>
                Four kitchens under
                <br className="hidden sm:block" /> one roof.
              </>
            }
            intro="A scratch Southern kitchen, a sports bar with a park-facing terrace, a lobby bar with a long bourbon list and a gourmet coffee bar — all on the lobby level."
          />
          <Reveal delay={120} className="shrink-0">
            <Link
              to="/dining"
              className="group inline-flex items-center gap-2.5 border border-white/25 px-6 py-3.5 font-sans text-[0.75rem] font-medium uppercase tracking-[0.16em] text-stone-100 transition-colors hover:border-brass-300 hover:text-brass-200"
            >
              Dining in detail
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.35fr_1fr] lg:gap-7">
          <Reveal as="article" className="group">
            <Link to="/dining" className="block">
              <div className="relative overflow-hidden">
                <div className="aspect-[16/11]">
                  <Photo
                    name={feature.image}
                    alt={`${feature.name} at the Omni Atlanta Hotel at Centennial Park`}
                    width={1200}
                    sizes="(min-width: 1024px) 55vw, 100vw"
                    className="transition-transform duration-[900ms] ease-[var(--ease-out-soft)] group-hover:scale-[1.03]"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 lg:p-8">
                  <p className="font-sans text-[0.625rem] uppercase tracking-[0.22em] text-brass-300">
                    {feature.kind}
                  </p>
                  <h3 className="mt-2 font-display text-[clamp(1.5rem,1.2rem+1vw,2.1rem)] text-stone-50">
                    {feature.name}
                  </h3>
                  <p className="mt-2 max-w-lg text-[0.875rem] leading-relaxed text-stone-300/85">
                    {feature.blurb}
                  </p>
                </div>
              </div>
            </Link>
          </Reveal>

          <ul className="flex flex-col divide-y divide-white/10 border-y border-white/10">
            {rest.map((venue, index) => (
              <Reveal as="li" key={venue.slug} delay={index * 100}>
                <Link
                  to="/dining"
                  className="group flex flex-1 items-start justify-between gap-5 py-6 transition-colors"
                >
                  <div>
                    <p className="font-sans text-[0.5625rem] uppercase tracking-[0.24em] text-brass-300/85">
                      {venue.kind}
                    </p>
                    <h3 className="mt-2 font-display text-[1.35rem] text-stone-50 group-hover:text-brass-200">
                      {venue.name}
                    </h3>
                    <p className="mt-2 max-w-[40ch] text-[0.8125rem] leading-relaxed text-stone-400">
                      {venue.blurb}
                    </p>
                    <p className="mt-3 inline-flex items-center gap-2 font-sans text-[0.6875rem] text-stone-300/70">
                      <Clock className="h-3 w-3" aria-hidden />
                      {venue.hours[0]?.label}: <span className="tabular-nums">{venue.hours[0]?.value}</span>
                    </p>
                    <OpenStatus hours={venue.hours} className="mt-2 text-stone-300/80" />
                  </div>
                  <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-stone-500 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brass-300" aria-hidden />
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
