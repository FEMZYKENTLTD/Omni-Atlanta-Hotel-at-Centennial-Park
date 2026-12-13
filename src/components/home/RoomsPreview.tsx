import { Link } from 'react-router-dom'
import { ArrowUpRight, BedDouble, Users } from 'lucide-react'
import { Reveal, SectionHeading } from '@/components/ui/Section'
import { Photo } from '@/components/ui/Photo'
import { roomTypes } from '@/data/hotel'

export function RoomsPreview() {
  return (
    <section className="bg-stone-100 py-20 lg:py-[var(--spacing-section)]">
      <div className="shell">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Accommodations"
            title={
              <>
                Floor-to-ceiling windows.
                <br className="hidden sm:block" /> Skyline on three sides.
              </>
            }
            intro="Every one of the 1,035 guest rooms opens onto Atlanta or the park. Rooms run to 392 square feet, with one king, two queen or two double beds."
          />
          <Reveal delay={120} className="shrink-0">
            <Link
              to="/accommodations"
              className="group inline-flex items-center gap-2.5 border border-ink-900/20 px-6 py-3.5 font-sans text-[0.75rem] font-medium uppercase tracking-[0.16em] text-ink-900 transition-colors hover:border-ink-900/50 hover:bg-ink-900 hover:text-stone-50"
            >
              All accommodations
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3 lg:gap-7">
          {roomTypes.map((room, index) => (
            <Reveal key={room.slug} delay={index * 110} as="article" className="group">
              <Link to="/accommodations" className="block">
                <div className="relative overflow-hidden bg-ink-900">
                  <div className="aspect-[4/3]">
                    <Photo
                      name={room.image}
                      alt={`${room.name} at the Omni Atlanta Hotel at Centennial Park`}
                      width={900}
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="transition-transform duration-[900ms] ease-[var(--ease-out-soft)] group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent opacity-80" />
                  <span className="absolute bottom-4 left-4 font-sans text-[0.625rem] uppercase tracking-[0.2em] text-stone-100/90">
                    {String(index + 1).padStart(2, '0')} — {room.sleeps}
                  </span>
                </div>

                <div className="flex items-start justify-between gap-4 border-t border-ink-900/15 pt-5">
                  <div>
                    <h3 className="font-display text-[1.4rem] leading-tight text-ink-900 group-hover:text-brass-600">
                      {room.name}
                    </h3>
                    <p className="mt-2 max-w-[32ch] text-[0.875rem] leading-relaxed text-ink-700/85">
                      {room.summary}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[0.6875rem] text-ink-600">
                      <span className="inline-flex items-center gap-1.5">
                        <Users className="h-3.5 w-3.5" aria-hidden /> {room.sleeps}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <BedDouble className="h-3.5 w-3.5" aria-hidden /> {room.beds}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="mt-1.5 h-4 w-4 shrink-0 text-ink-600 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
