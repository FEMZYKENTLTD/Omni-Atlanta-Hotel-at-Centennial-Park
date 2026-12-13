import { ArrowUpRight, BookOpen, Camera, Quote } from 'lucide-react'
import { PageHero } from '@/components/layout/PageHero'
import { Reveal, SectionHeading } from '@/components/ui/Section'
import { hotel, sourceNotes } from '@/data/hotel'
import { imageCredits } from '@/lib/images'
import { usePageMeta } from '@/lib/seo'

const verified = [
  ['Business name', hotel.name],
  ['Category', 'Hotel · described as a 4-star hotel'],
  ['Address', '190 Marietta St NW, Atlanta, GA 30303'],
  ['Telephone', hotel.phone.display],
  ['Group sales telephone', hotel.groupSalesPhone.display],
  ['Published email', hotel.email.display],
  ['Check-in / check-out', '4:00 PM / 11:00 AM'],
  ['Guest rooms', '1,035 rooms, 32 suites'],
  ['Event space', '120,000 sq ft across 45 rooms'],
  ['Ballrooms', 'Grand 19,864 sq ft · International 14,196 sq ft'],
  ['Atrium Terrace', '12,000 sq ft'],
  ['Dining', 'New South Kitchen, Top Draft, Vues Lobby Bar, Centennial Grounds'],
  ['Parking', 'Valet only · $75 overnight'],
  ['Pets', 'Welcome under 25 lbs · $100 cleaning fee per stay'],
]

export function SourcesPage() {
  usePageMeta({
    title: 'Sources & Photo Credits',
    description:
      'Where the facts and photographs on this concept website came from, and what the published sources did not state.',
  })

  return (
    <>
      <PageHero
        eyebrow="Sources"
        title={
          <>
            Every fact, and
            <span className="italic text-brass-200"> where it came from.</span>
          </>
        }
        intro="This is a design proposal built from the supplied Google Maps listing and the property’s own published pages. Nothing on the site is invented; where a source is silent, the site stays silent."
        image="lobby-compass"
        imageAlt="Detail of the marble lobby floor with its inlaid compass"
        meta={[
          { label: 'Primary source', value: 'Google Maps' },
          { label: 'Supporting', value: 'Property site' },
          { label: 'Photography', value: 'Property galleries' },
          { label: 'Status', value: 'Proposal' },
        ]}
      />

      <section className="bg-stone-50 py-20 lg:py-24">
        <div className="shell grid gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Records consulted"
              title="The paper trail."
              intro="Each link opens the exact page a fact was read from at the time of build."
            />
            <ul className="mt-9 space-y-4">
              {sourceNotes.map((source, index) => (
                <Reveal as="li" key={source.href} delay={index * 80}>
                  <a
                    href={source.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-4 border-t border-ink-900/12 pt-4"
                  >
                    <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-brass-500" aria-hidden />
                    <span>
                      <span className="block text-[0.9375rem] text-ink-900 group-hover:text-brass-600">
                        {source.label}
                      </span>
                      <span className="mt-1 block text-[0.8125rem] leading-relaxed text-ink-700/80">
                        {source.detail}
                      </span>
                    </span>
                    <ArrowUpRight className="ml-auto mt-0.5 h-4 w-4 shrink-0 text-ink-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                  </a>
                </Reveal>
              ))}
            </ul>

            <Reveal delay={220} className="mt-10">
              <div className="border-l-2 border-brass-400 bg-stone-100 p-5">
                <p className="flex items-start gap-2 text-[0.8125rem] leading-relaxed text-ink-700">
                  <Quote className="mt-0.5 h-4 w-4 shrink-0 text-brass-500" aria-hidden />
                  Google Maps served this listing through a mirror host, and the property site is a
                  JavaScript-heavy application. Some amenities were only readable in the listing’s
                  structured summary. A few third-party aggregators disagree about pool hours and
                  internet charges; this site therefore repeats only what the property or the listing
                  states, and omits anything that varies between sources.
                </p>
              </div>
            </Reveal>
          </div>

          <div>
            <SectionHeading eyebrow="Field by field" title="Verified data set." />
            <dl className="mt-8 divide-y divide-ink-900/10 border-y border-ink-900/10">
              {verified.map(([label, value]) => (
                <div key={label} className="grid gap-1.5 py-3.5 sm:grid-cols-[10rem_1fr] sm:gap-6">
                  <dt className="font-sans text-[0.5625rem] uppercase tracking-[0.18em] text-ink-600">
                    {label}
                  </dt>
                  <dd className="text-[0.875rem] leading-snug text-ink-900">{value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-10 border border-ink-900/12 bg-stone-100 p-6">
              <h3 className="font-display text-[1.2rem] text-ink-900">What is deliberately absent</h3>
              <ul className="mt-4 space-y-2.5 text-[0.8125rem] leading-relaxed text-ink-700">
                <li>— No room rates, availability or booking engine.</li>
                <li>— No reviews or star ratings invented for this site.</li>
                <li>— No ownership or management claims beyond the Omni brand.</li>
                <li>— No spa, shuttle schedule or service the sources do not confirm.</li>
                <li>— No live chat, form endpoint or email capture.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-ink-900/10 bg-stone-100 py-16 lg:py-20">
        <div className="shell">
          <SectionHeading
            eyebrow="Photography"
            title="Image credits."
            intro="Photographs were retrieved from public listing galleries and the property’s published photo sets. They are attributed below and would be replaced by licensed originals in a commissioned build."
          />
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {imageCredits.map((credit, index) => (
              <Reveal as="li" key={credit.credit} delay={index * 50}>
                <div className="flex items-start gap-3 border-t border-ink-900/12 pt-3">
                  <Camera className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brass-500" aria-hidden />
                  <div>
                    <p className="text-[0.8125rem] leading-snug text-ink-900">{credit.credit}</p>
                    <p className="mt-1 font-sans text-[0.6875rem] text-ink-600">
                      {credit.images.length} image{credit.images.length === 1 ? '' : 's'}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
          <p className="mt-10 max-w-3xl text-[0.8125rem] leading-relaxed text-ink-700">
            All images are used here solely to illustrate a design proposal. Ownership remains with
            the respective photographers and Omni Hotels &amp; Resorts. No licence is asserted by
            KERIFEM DIGITAL VENTURES.
          </p>
        </div>
      </section>
    </>
  )
}
