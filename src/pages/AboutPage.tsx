import { Link } from 'react-router-dom'
import { usePageMeta } from '@/lib/seo'
import { PageHero } from '@/components/layout/PageHero'
import { CTASection } from '@/components/layout/CTASection'
import { Reveal, SectionHeading } from '@/components/ui/Section'
import { Photo } from '@/components/ui/Photo'
import { hotel } from '@/data/hotel'

const facts = [
  { label: 'Category', value: 'Hotel · four-star' },
  { label: 'Brand', value: 'Omni Hotels & Resorts' },
  { label: 'Guest rooms', value: '1,035' },
  { label: 'Suites', value: '32' },
  { label: 'Function space', value: '120,000 sq ft' },
  { label: 'Meeting rooms', value: '45' },
  { label: 'Telephone', value: hotel.phone.display },
  { label: 'Address', value: '190 Marietta St NW, Atlanta, GA 30303' },
]

const pillars = [
  {
    title: 'A park address',
    detail:
      'The hotel faces Centennial Olympic Park, one of the city’s defining public spaces, and steps from the Fountain of Rings.',
  },
  {
    title: 'A convention engine',
    detail:
      'Two divisible ballrooms and a connector to the Georgia World Congress Center make it a working venue, not just a place to sleep.',
  },
  {
    title: 'A southern kitchen',
    detail:
      'Four restaurants, from a scratch Southern kitchen to a park-facing sports terrace and a bourbon-led lobby bar.',
  },
]

export function AboutPage() {
  usePageMeta({
    title: 'The Hotel',
    description:
      'About Omni Atlanta Hotel at Centennial Park — a four-star convention hotel on Centennial Olympic Park in downtown Atlanta with 1,035 rooms and 120,000 sq ft of event space.',
  })

  return (
    <>
      <PageHero
        eyebrow="The Hotel"
        title={
          <>
            Two towers, one
            <span className="italic text-brass-200"> park-side address.</span>
          </>
        }
        intro="Omni Atlanta Hotel at Centennial Park is a four-star convention hotel in the Centennial Park District, directly connected to State Farm Arena and the Georgia World Congress Center."
        image="lobby-wide"
        imageAlt="The marble lobby of the Omni Atlanta Hotel with its inlaid compass rosette"
        meta={[
          { label: 'Category', value: '4-star hotel' },
          { label: 'Rooms', value: '1,035' },
          { label: 'Built', value: '1975' },
          { label: 'Renovated', value: '2024' },
        ]}
      />

      <section className="bg-stone-50 py-20 lg:py-24">
        <div className="shell grid gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Orientation"
              title="A hotel built around arrival."
              intro="The lobby is a broad, pale marble hall with a brass compass laid into the floor — a deliberate sense of place, set where the park, the arena and the convention centre meet."
            />
            <div className="mt-8 space-y-5 text-[0.9375rem] leading-[1.85] text-ink-700/90">
              <p>
                Guest rooms rise in two towers, each with floor-to-ceiling windows. From the south
                side the view runs across Centennial Olympic Park; elsewhere, the downtown skyline and
                the Centre. The largest of the 1,035 rooms measure 392 square feet, and 32 suites add
                separated living space for families and long stays.
              </p>
              <p>
                For events, the hotel pairs two divisible ballrooms with the 12,000 sq ft
                glass-enclosed Atrium Terrace and 45 total rooms, all connected to the Georgia World
                Congress Center next door. For leisure, it is the closest hotel to Mercedes-Benz
                Stadium, adjacent to State Farm Arena and a short walk from the aquarium, the
                College Football Hall of Fame and the World of Coca-Cola.
              </p>
            </div>

            <Reveal delay={140} className="mt-10">
              <figure>
                <div className="aspect-[3/2]">
                  <Photo
                    name="lobby-compass"
                    alt="The brass compass rosette inlaid in the hotel lobby floor"
                    width={900}
                    sizes="(min-width: 1024px) 40vw, 100vw"
                  />
                </div>
                <figcaption className="mt-4 text-[0.75rem] leading-relaxed text-ink-600">
                  The compass rosette in the lobby floor.
                </figcaption>
              </figure>
            </Reveal>
          </div>

          <aside>
            <Reveal>
              <div className="border border-ink-900/12">
                <div className="border-b border-ink-900/12 bg-ink-900 px-6 py-4">
                  <p className="font-sans text-[0.625rem] uppercase tracking-[0.22em] text-brass-300">
                    Fact sheet
                  </p>
                </div>
                <dl className="divide-y divide-ink-900/10">
                  {facts.map((fact) => (
                    <div key={fact.label} className="grid grid-cols-[8rem_1fr] gap-4 px-6 py-3.5">
                      <dt className="font-sans text-[0.5625rem] uppercase tracking-[0.16em] text-ink-600">
                        {fact.label}
                      </dt>
                      <dd className="text-[0.8125rem] leading-snug text-ink-900">{fact.value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="border-t border-ink-900/12 bg-stone-100 px-6 py-4">
                  <p className="text-[0.6875rem] leading-relaxed text-ink-600">
                    Figures as published by the property. See{' '}
                    <Link to="/sources" className="underline decoration-brass-400 underline-offset-2 hover:text-ink-900">
                      sources
                    </Link>{' '}
                    for the record.
                  </p>
                </div>
              </div>
            </Reveal>

            <div className="mt-8 space-y-6">
              {pillars.map((pillar, index) => (
                <Reveal key={pillar.title} delay={index * 90}>
                  <div className="border-t border-ink-900/12 pt-4">
                    <h3 className="font-display text-[1.15rem] text-ink-900">{pillar.title}</h3>
                    <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-ink-700/80">
                      {pillar.detail}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </aside>
        </div>
      </section>

      <CTASection />
    </>
  )
}
