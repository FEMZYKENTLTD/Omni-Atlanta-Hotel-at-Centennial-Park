import { ArrowUpRight, Building2, Mail, Network, Ruler } from 'lucide-react'
import { PageHero } from '@/components/layout/PageHero'
import { Reveal, SectionHeading } from '@/components/ui/Section'
import { Photo } from '@/components/ui/Photo'
import { hotel, meetingSpaces } from '@/data/hotel'
import { usePageMeta } from '@/lib/seo'

const capabilities = [
  {
    icon: Ruler,
    title: '120,000 sq ft of function space',
    detail: 'Across 45 meeting rooms, from executive boardrooms to two divisible ballrooms.',
  },
  {
    icon: Network,
    title: 'Direct convention access',
    detail:
      'A connector links the hotel to the Georgia World Congress Center and its 1.5 million sq ft of exhibition space.',
  },
  {
    icon: Building2,
    title: '2,200 in the largest ballroom',
    detail: 'The Grand Ballroom seats 2,200, with the International Ballroom adding 14,196 sq ft.',
  },
]

export function MeetingsPage() {
  usePageMeta({
    title: 'Meetings & Events',
    description:
      '120,000 sq ft of event space across 45 rooms at Omni Atlanta Hotel at Centennial Park, connected to the Georgia World Congress Center and State Farm Arena.',
  })

  return (
    <>
      <PageHero
        eyebrow="Meetings & events"
        title={
          <>
            Space for 2,200
            <span className="italic text-brass-200"> and rooms for eight.</span>
          </>
        }
        intro="A convention hotel in the truest sense: two divisible ballrooms, a glass-enclosed atrium, breakouts and boardrooms, all connected to the congress campus next door."
        image="grand-ballroom"
        imageAlt="The Grand Ballroom at the Omni Atlanta Hotel at Centennial Park, set theatre-style"
        meta={[
          { label: 'Function space', value: '120,000 sq ft' },
          { label: 'Meeting rooms', value: '45' },
          { label: 'Largest capacity', value: '2,200' },
          { label: 'GWCC access', value: 'Connected' },
        ]}
      >
        <div className="mt-9 flex flex-wrap gap-3">
          <a
            href={hotel.email.href}
            className="inline-flex items-center gap-2.5 bg-brass-400 px-6 py-3.5 font-sans text-[0.75rem] font-semibold uppercase tracking-[0.15em] text-ink-950 transition-colors hover:bg-brass-300"
          >
            <Mail className="h-4 w-4" aria-hidden />
            Email group sales
          </a>
          <a
            href={hotel.groupSalesPhone.href}
            className="inline-flex items-center gap-2.5 border border-white/25 px-6 py-3.5 font-sans text-[0.75rem] font-medium uppercase tracking-[0.15em] text-stone-50 transition-colors hover:border-brass-300 hover:text-brass-200"
          >
            {hotel.groupSalesPhone.display}
          </a>
        </div>
      </PageHero>

      <section className="bg-stone-50 py-20 lg:py-24">
        <div className="shell">
          <SectionHeading
            eyebrow="The footprint"
            title="One address, an entire convention campus."
            intro="Event space is counted in the property’s own terms. Room dimensions, set-up capacities and floor plans are supplied on request by the sales team."
          />

          <ul className="mt-12 grid gap-px overflow-hidden border border-ink-900/10 bg-ink-900/10 md:grid-cols-3">
            {capabilities.map((item, index) => (
              <Reveal as="li" key={item.title} delay={index * 90} className="bg-stone-50 p-7">
                <item.icon className="h-5 w-5 text-brass-500" strokeWidth={1.4} aria-hidden />
                <h3 className="mt-4 font-display text-[1.2rem] leading-snug text-ink-900">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[0.8125rem] leading-relaxed text-ink-700/80">
                  {item.detail}
                </p>
              </Reveal>
            ))}
          </ul>

          <div className="mt-16 space-y-16 lg:space-y-20">
            {meetingSpaces.map((space, index) => (
              <article
                key={space.name}
                className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
                  index % 2 === 1 ? 'lg:[&>figure]:order-2' : ''
                }`}
              >
                <Reveal>
                  <figure className="overflow-hidden">
                    <div className="aspect-[16/10]">
                      <Photo
                        name={space.image}
                        alt={`${space.name} at the Omni Atlanta Hotel at Centennial Park`}
                        width={1300}
                        sizes="(min-width: 1024px) 50vw, 100vw"
                      />
                    </div>
                  </figure>
                </Reveal>
                <Reveal delay={110}>
                  <p className="eyebrow text-brass-600">
                    <span aria-hidden className="h-px w-6 bg-current opacity-60" />
                    {space.size}
                  </p>
                  <h2 className="mt-4 font-display text-[clamp(1.7rem,1.2rem+1.6vw,2.5rem)] leading-[1.08] text-ink-900">
                    {space.name}
                  </h2>
                  <p className="mt-4 max-w-lg text-[0.9375rem] leading-[1.8] text-ink-700/85">
                    {space.detail}
                  </p>
                </Reveal>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-ink-900/10 bg-ink-950 py-16 text-stone-200 lg:py-20">
        <div className="shell grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Request a proposal"
              tone="light"
              title="Start with the sales team."
              intro="Rate proposals, holds and floor plans are issued by hotel staff. This concept site does not submit enquiries or hold space — it points you to the hotel’s own contacts."
            />
          </div>
          <Reveal delay={120}>
            <ul className="divide-y divide-white/10 border-y border-white/10">
              {[
                { label: 'Group sales', value: hotel.groupSalesPhone.display, href: hotel.groupSalesPhone.href },
                { label: 'Hotel switchboard', value: hotel.phone.display, href: hotel.phone.href },
                { label: 'Group enquiries', value: hotel.email.display, href: hotel.email.href },
                { label: 'Official meetings site', value: 'omnihotels.com', href: `${hotel.website}/meetings` },
              ].map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    {...(item.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="group flex items-center justify-between gap-4 py-5"
                  >
                    <span className="font-sans text-[0.625rem] uppercase tracking-[0.2em] text-stone-400">
                      {item.label}
                    </span>
                    <span className="flex items-center gap-2 text-[0.9375rem] text-stone-100 group-hover:text-brass-200">
                      {item.value}
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
    </>
  )
}
