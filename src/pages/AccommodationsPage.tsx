import { BedDouble, Maximize, Users, Waves } from 'lucide-react'
import { PageHero } from '@/components/layout/PageHero'
import { CTASection } from '@/components/layout/CTASection'
import { Reveal, SectionHeading } from '@/components/ui/Section'
import { Photo } from '@/components/ui/Photo'
import { amenities, hotel, policies, roomTypes } from '@/data/hotel'
import { usePageMeta } from '@/lib/seo'

const roomDetail = [
  {
    headline: 'Guest rooms',
    body: 'One king, two queen or two double beds with floor-to-ceiling windows, individual climate control and oversized work desks. Largest rooms offer up to 392 square feet.',
    image: 'guestroom-double-ferris',
    stats: [
      { icon: Users, label: 'Guests', value: 'Up to 4' },
      { icon: Maximize, label: 'Size', value: 'Up to 392 sq ft' },
      { icon: BedDouble, label: 'Beds', value: 'King, queen or double' },
    ],
  },
  {
    headline: 'Park view rooms',
    body: 'A panoramic line over Centennial Olympic Park and the Fountain of Rings, from the hotel’s south side.',
    image: 'guestroom-king-atrium',
    stats: [
      { icon: Users, label: 'Guests', value: 'Up to 4' },
      { icon: Maximize, label: 'View', value: 'Centennial Park' },
      { icon: BedDouble, label: 'Beds', value: 'King or double' },
    ],
  },
  {
    headline: 'Suites',
    body: 'One-, two- and three-bedroom suites with separated living space, appointed furnishings and skyline windows, accommodating up to seven guests.',
    image: 'guestroom-king-balcony',
    stats: [
      { icon: Users, label: 'Guests', value: 'Up to 7' },
      { icon: Maximize, label: 'Bedrooms', value: '1 – 3' },
      { icon: Waves, label: 'Access', value: 'Pool & fitness' },
    ],
  },
]

export function AccommodationsPage() {
  usePageMeta({
    title: 'Accommodations',
    description:
      'Browse the rooms and suites at Omni Atlanta Hotel at Centennial Park: 1,035 guest rooms, 32 suites, floor-to-ceiling windows and park or skyline views.',
  })

  return (
    <>
      <PageHero
        eyebrow="Accommodations"
        title={
          <>
            Rooms with the
            <span className="italic text-brass-200"> city at the glass.</span>
          </>
        }
        intro="Floor-to-ceiling windows run the length of every guest room, with views of downtown Atlanta, Centennial Olympic Park or the Centre. The largest rooms measure 392 square feet."
        image="guestroom-double-ferris"
        imageAlt="A guest room with two beds looking out across downtown Atlanta toward the SkyView ferris wheel"
        meta={[
          { label: 'Guest rooms', value: '1,035' },
          { label: 'Suites', value: '32' },
          { label: 'Largest room', value: '392 sq ft' },
          { label: 'Check-in', value: hotel.checkIn },
        ]}
      />

      <section className="bg-stone-50 py-20 lg:py-24">
        <div className="shell space-y-16 lg:space-y-24">
          {roomDetail.map((room, index) => (
            <article
              key={room.headline}
              className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
                index % 2 === 1 ? 'lg:[&>figure]:order-2' : ''
              }`}
            >
              <Reveal className="relative">
                <figure className="overflow-hidden">
                  <div className="aspect-[5/4]">
                    <Photo
                      name={room.image}
                      alt={`${room.headline} at the Omni Atlanta Hotel at Centennial Park`}
                      width={1200}
                      sizes="(min-width: 1024px) 50vw, 100vw"
                    />
                  </div>
                </figure>
              </Reveal>
              <Reveal delay={120}>
                <p className="eyebrow text-brass-600">
                  <span aria-hidden className="h-px w-6 bg-current opacity-60" />
                  {String(index + 1).padStart(2, '0')} / {String(roomDetail.length).padStart(2, '0')}
                </p>
                <h2 className="mt-4 font-display text-[clamp(1.8rem,1.2rem+1.8vw,2.7rem)] leading-[1.08] text-ink-900">
                  {room.headline}
                </h2>
                <p className="mt-5 max-w-lg text-[0.9375rem] leading-[1.8] text-ink-700/85">
                  {room.body}
                </p>
                <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-ink-900/12 pt-6">
                  {room.stats.map((stat) => (
                    <div key={stat.label}>
                      <dt className="flex items-center gap-1.5 font-sans text-[0.5625rem] uppercase tracking-[0.18em] text-ink-600">
                        <stat.icon className="h-3 w-3" aria-hidden />
                        {stat.label}
                      </dt>
                      <dd className="mt-1.5 text-[0.8125rem] leading-snug text-ink-900">{stat.value}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-ink-900/10 bg-stone-100 py-16 lg:py-20">
        <div className="shell">
          <SectionHeading
            eyebrow="Room categories"
            title="Choose by view, not by compromise."
            intro="Each category below is offered by the property; bedding and view configurations vary by room. Confirm the exact room when booking directly."
          />
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {roomTypes.map((room, index) => (
              <Reveal as="li" key={room.slug} delay={index * 100}>
                <div className="flex h-full flex-col border border-ink-900/12 bg-stone-50 p-6">
                  <h3 className="font-display text-[1.35rem] text-ink-900">{room.name}</h3>
                  <p className="mt-3 flex-1 text-[0.875rem] leading-relaxed text-ink-700/85">
                    {room.summary}
                  </p>
                  <dl className="mt-6 space-y-2 border-t border-ink-900/10 pt-4 text-[0.75rem] text-ink-700">
                    <div className="flex items-center justify-between gap-3">
                      <dt className="text-ink-600">Occupancy</dt>
                      <dd>{room.sleeps}</dd>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <dt className="text-ink-600">Bedding</dt>
                      <dd className="text-right">{room.beds}</dd>
                    </div>
                  </dl>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-stone-50 py-20 lg:py-24">
        <div className="shell grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <SectionHeading
            eyebrow="In every stay"
            title="The essentials, included."
            intro="Amenities listed by the property for all guests. Where a service carries a charge — parking, pets, in-room dining — the published rate is stated with the policy."
          />
          <div>
            <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {amenities.slice(0, 4).map((item, index) => (
                <Reveal as="li" key={item.title} delay={index * 80} className="border-t border-ink-900/12 pt-4">
                  <h3 className="font-display text-[1.1rem] text-ink-900">{item.title}</h3>
                  <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-ink-700/80">{item.detail}</p>
                </Reveal>
              ))}
            </ul>

            <dl className="mt-10 divide-y divide-ink-900/10 border-y border-ink-900/10">
              {policies.map((policy) => (
                <div key={policy.title} className="grid gap-1.5 py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
                  <dt className="font-sans text-[0.625rem] uppercase tracking-[0.18em] text-ink-600">
                    {policy.title}
                  </dt>
                  <dd>
                    <p className="text-[0.9375rem] text-ink-900">{policy.value}</p>
                    <p className="mt-1 text-[0.8125rem] leading-relaxed text-ink-700/80">{policy.detail}</p>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 text-[0.75rem] leading-relaxed text-ink-600">
              Policies as published by the property and subject to change. Rates and availability are
              confirmed on the official booking site.
            </p>
          </div>
        </div>
      </section>

      <CTASection
        title="Check availability on the official site."
        intro="Booking is handled by Omni Hotels & Resorts. This concept site does not process reservations — use the hotel’s own booking channel or call the front desk."
      />
    </>
  )
}
