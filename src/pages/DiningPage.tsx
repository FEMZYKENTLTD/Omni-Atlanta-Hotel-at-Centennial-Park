import { Clock, Info, Utensils } from 'lucide-react'
import { PageHero } from '@/components/layout/PageHero'
import { CTASection } from '@/components/layout/CTASection'
import { Reveal, SectionHeading } from '@/components/ui/Section'
import { Photo } from '@/components/ui/Photo'
import { OpenStatus } from '@/components/ui/OpenStatus'
import { dining, hotel, inRoomDining } from '@/data/hotel'
import { usePageMeta } from '@/lib/seo'

export function DiningPage() {
  usePageMeta({
    title: 'Dining',
    description:
      'Four restaurants at Omni Atlanta Hotel at Centennial Park: New South Kitchen, Top Draft sports bar, Vues Lobby Bar and Centennial Grounds coffee bar, with in-room dining.',
  })

  return (
    <>
      <PageHero
        eyebrow="Dining"
        title={
          <>
            A scratch kitchen, a terrace
            <span className="italic text-brass-200"> and a long bourbon list.</span>
          </>
        }
        intro="Four dining destinations sit on the hotel’s lobby level, plus breakfast and dinner served in-room daily. Hours below are exactly as the property publishes them."
        image="top-draft"
        imageAlt="The interior of Top Draft sports bar, with its long bar and wall of screens"
        meta={[
          { label: 'Restaurants', value: 'Four' },
          { label: 'Coffee bar', value: '6 AM daily' },
          { label: 'Room service', value: 'Daily' },
          { label: 'Terrace', value: 'Park-facing' },
        ]}
      />

      <section className="bg-stone-50 py-20 lg:py-24">
        <div className="shell space-y-20 lg:space-y-28">
          {dining.map((venue, index) => (
            <article key={venue.slug} id={venue.slug} className="scroll-mt-28">
              <div
                className={`grid items-stretch gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-14 ${
                  index % 2 === 1 ? 'lg:[&>figure]:order-2' : ''
                }`}
              >
                <Reveal className="relative">
                  <figure className="h-full overflow-hidden">
                    <div className="aspect-[16/10] h-full">
                      <Photo
                        name={venue.image}
                        alt={`${venue.name} at the Omni Atlanta Hotel at Centennial Park`}
                        width={1300}
                        sizes="(min-width: 1024px) 58vw, 100vw"
                      />
                    </div>
                  </figure>
                </Reveal>

                <Reveal delay={110} className="flex flex-col justify-center">
                  <p className="eyebrow text-brass-600">
                    <span aria-hidden className="h-px w-6 bg-current opacity-60" />
                    {venue.kind}
                  </p>
                  <h2 className="mt-4 font-display text-[clamp(1.9rem,1.3rem+1.8vw,2.8rem)] leading-[1.06] text-ink-900">
                    {venue.name}
                  </h2>
                  <p className="mt-5 max-w-lg text-[0.9375rem] leading-[1.8] text-ink-700/85">
                    {venue.blurb}
                  </p>

                  <div className="mt-9 border-t border-ink-900/12 pt-7">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="flex items-center gap-2 font-sans text-[0.625rem] uppercase tracking-[0.2em] text-ink-600">
                        <Clock className="h-3.5 w-3.5" aria-hidden />
                        Hours of operation
                      </h3>
                      <OpenStatus hours={venue.hours} className="text-ink-700" />
                    </div>
                    <dl className="mt-4 space-y-2">
                      {venue.hours.map((row) => (
                        <div key={row.label} className="flex items-baseline justify-between gap-4 border-b border-ink-900/8 pb-2">
                          <dt className="text-[0.8125rem] text-ink-700">{row.label}</dt>
                          <dd className="shrink-0 font-sans text-[0.8125rem] tabular-nums text-ink-900">
                            {row.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                    {venue.note ? (
                      <p className="mt-3 text-[0.75rem] leading-relaxed text-ink-600">{venue.note}</p>
                    ) : null}
                    <p className="mt-3 text-[0.75rem] leading-relaxed text-ink-500">
                      Hours subject to change.
                    </p>
                  </div>

                  <a
                    href={hotel.phone.href}
                    className="mt-6 inline-flex items-center gap-2 self-start border-b border-ink-900/25 pb-1 font-sans text-[0.75rem] uppercase tracking-[0.14em] text-ink-900 transition-colors hover:border-brass-500 hover:text-brass-600"
                  >
                    Speak to the hotel · {hotel.phone.display}
                  </a>
                </Reveal>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-ink-900/10 bg-stone-100 py-16 lg:py-20">
        <div className="shell grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Restaurant in room"
              title="Breakfast and dinner, brought up."
              intro="In-room dining runs twice a day. Menus and hours are published by the property and may change seasonally."
            />
          </div>
          <Reveal delay={100}>
            <div className="grid gap-px overflow-hidden border border-ink-900/12 bg-ink-900/10 sm:grid-cols-2">
              {[inRoomDining.breakfast, inRoomDining.dinner].map((service) => (
                <div key={service.label} className="bg-stone-50 p-6">
                  <Utensils className="h-5 w-5 text-brass-500" strokeWidth={1.4} aria-hidden />
                  <h3 className="mt-4 font-display text-[1.2rem] text-ink-900">{service.label}</h3>
                  <p className="mt-2 font-sans text-[0.9375rem] tabular-nums text-ink-700">
                    {service.value}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-4 flex items-start gap-2 text-[0.75rem] leading-relaxed text-ink-600">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
              {inRoomDining.disclaimer} Restaurant reservations are managed by the hotel; this site
              does not take bookings.
            </p>
          </Reveal>
        </div>
      </section>

      <CTASection
        title="Ask about private dining and group menus."
        intro="Top Draft, New South Kitchen and Vues all host private groups. The hotel’s group sales team can quote menus and space."
      />
    </>
  )
}
