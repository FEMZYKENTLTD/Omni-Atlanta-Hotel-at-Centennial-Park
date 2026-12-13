import { ArrowUpRight, Check, Mail, Sparkles } from 'lucide-react'
import { PageHero } from '@/components/layout/PageHero'
import { Reveal, SectionHeading } from '@/components/ui/Section'
import { Photo } from '@/components/ui/Photo'
import { hotel } from '@/data/hotel'
import { usePageMeta } from '@/lib/seo'

const offerings = [
  {
    title: 'Two ballrooms',
    detail:
      'A Grand Ballroom of 19,864 sq ft and an International Ballroom of 14,196 sq ft, each dividing into six for ceremony, dinner and dancing.',
  },
  {
    title: 'The Atrium Terrace',
    detail:
      '12,000 sq ft of glass-enclosed space under the hotel’s sculpted roof — an unusual backdrop for cocktails and receptions.',
  },
  {
    title: 'A planning team',
    detail:
      'Property planners coordinate flowers, menus, guest activities and timelines, with in-house audio-visual support.',
  },
  {
    title: 'Room blocks',
    detail:
      '1,035 guest rooms and 32 suites make the hotel practical for destination weddings and multi-day celebrations.',
  },
]

export function WeddingsPage() {
  usePageMeta({
    title: 'Weddings',
    description:
      'Weddings at Omni Atlanta Hotel at Centennial Park: two ballrooms, a 12,000 sq ft glass atrium, southern charm and a planning team, in the heart of downtown Atlanta.',
  })

  return (
    <>
      <PageHero
        eyebrow="Weddings"
        title={
          <>
            Southern charm,
            <span className="italic text-brass-200"> with a city skyline.</span>
          </>
        }
        intro="120,000 square feet of flexible venues — two ballrooms, an open glass atrium and 45 rooms beyond — make a downtown wedding as elaborate or as intimate as you would like."
        image="ballroom-theatre"
        imageAlt="The Grand Ballroom at the Omni Atlanta Hotel set for a wedding reception"
        meta={[
          { label: 'Ballrooms', value: 'Two' },
          { label: 'Atrium', value: '12,000 sq ft' },
          { label: 'Guest rooms', value: '1,035' },
          { label: 'Suites', value: '32' },
        ]}
      >
        <div className="mt-9 flex flex-wrap gap-3">
          <a
            href={hotel.email.href}
            className="inline-flex items-center gap-2.5 bg-brass-400 px-6 py-3.5 font-sans text-[0.75rem] font-semibold uppercase tracking-[0.15em] text-ink-950 transition-colors hover:bg-brass-300"
          >
            <Mail className="h-4 w-4" aria-hidden />
            Ask the wedding team
          </a>
          <a
            href={hotel.phone.href}
            className="inline-flex items-center gap-2.5 border border-white/25 px-6 py-3.5 font-sans text-[0.75rem] font-medium uppercase tracking-[0.15em] text-stone-50 transition-colors hover:border-brass-300 hover:text-brass-200"
          >
            {hotel.phone.display}
          </a>
        </div>
      </PageHero>

      <section className="bg-stone-50 py-20 lg:py-24">
        <div className="shell grid gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="The setting"
              title="An address the city already knows."
              intro="The hotel dresses for a wedding as readily as for a convention: a marble lobby, a brass compass underfoot and floor-to-ceiling windows that keep the skyline part of the room."
            />
            <Reveal delay={140} className="mt-9 overflow-hidden">
              <figure>
                <div className="aspect-[4/3]">
                  <Photo
                    name="atrium"
                    alt="The glass-roofed atrium at the Omni Atlanta Hotel, set for a reception"
                    width={1000}
                    sizes="(min-width: 1024px) 46vw, 100vw"
                  />
                </div>
                <figcaption className="mt-4 text-[0.75rem] leading-relaxed text-ink-600">
                  The atrium, beneath the hotel’s rooftop globe.
                </figcaption>
              </figure>
            </Reveal>
          </div>

          <ul className="space-y-6">
            {offerings.map((item, index) => (
              <Reveal as="li" key={item.title} delay={index * 90}>
                <div className="border-t border-ink-900/12 pt-5">
                  <div className="flex items-baseline gap-4">
                    <span className="font-sans text-[0.625rem] tabular-nums text-brass-600">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h3 className="font-display text-[1.3rem] text-ink-900">{item.title}</h3>
                      <p className="mt-2 text-[0.875rem] leading-relaxed text-ink-700/85">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
            <Reveal as="li" delay={360}>
              <div className="flex items-start gap-3 bg-stone-100 p-5">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-brass-500" aria-hidden />
                <p className="text-[0.8125rem] leading-relaxed text-ink-700">
                  Menus, minimums and seasonal offers are set by the property. Enquire directly for a
                  current wedding proposal.
                </p>
              </div>
            </Reveal>
          </ul>
        </div>
      </section>

      <section className="border-t border-ink-900/10 bg-stone-100 py-16 lg:py-20">
        <div className="shell">
          <SectionHeading
            eyebrow="Before the day"
            title="What the property handles."
            intro="As described by the hotel’s weddings team."
          />
          <ul className="mt-10 grid gap-x-10 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              'Flowers and tablescapes',
              'Menus and bar packages',
              'Guest activities',
              'Timelines and run-of-show',
              'State-of-the-art audio-visual',
              'Room blocks and suites',
            ].map((item, index) => (
              <Reveal as="li" key={item} delay={index * 60}>
                <div className="flex items-start gap-2.5 border-b border-ink-900/10 pb-3 text-[0.875rem] text-ink-800">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-park-500" aria-hidden />
                  {item}
                </div>
              </Reveal>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap gap-6">
            <a
              href={`${hotel.website}/weddings`}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 font-sans text-[0.75rem] uppercase tracking-[0.15em] text-ink-900"
            >
              <span className="border-b border-ink-900/25 pb-1 group-hover:border-brass-500">
                The hotel’s wedding pages
              </span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </a>
            <a
              href={hotel.groupSalesPhone.href}
              className="inline-flex items-center gap-2 font-sans text-[0.75rem] uppercase tracking-[0.15em] text-ink-900"
            >
              <span className="border-b border-ink-900/25 pb-1 hover:border-brass-500">
                Group sales {hotel.groupSalesPhone.display}
              </span>
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
