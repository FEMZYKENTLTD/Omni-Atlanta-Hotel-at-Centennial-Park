import { ArrowUpRight, Car, MapPin, TrainFront } from 'lucide-react'
import { PageHero } from '@/components/layout/PageHero'
import { Reveal, SectionHeading } from '@/components/ui/Section'
import { attractions, hotel, policies, transitNotes } from '@/data/hotel'
import { usePageMeta } from '@/lib/seo'

const driving = [
  {
    from: 'From I-75 / I-85 North (from ATL airport)',
    detail:
      'Take I-85 N to the International Boulevard exit (248C). At the second light, turn left onto Andrew Young International Boulevard, then left onto Centennial Olympic Park Drive. First right onto Marietta Street; the Motor Lobby is one block on the left.',
  },
  {
    from: 'From I-75 / I-85 South',
    detail:
      'Follow I-75/85 S into downtown. Take exit 249-C (Williams Street), continue straight, then turn right at the fifth light onto Andrew Young International Boulevard. Left onto Centennial Olympic Park Drive, right onto Marietta Street; the Motor Lobby is on the left.',
  },
  {
    from: 'From I-20 East or West',
    detail:
      'Take exit 56B (Windsor Street / Spring Street). Follow Spring Street as it becomes Ted Turner Drive to Marietta Street. Turn left onto Marietta Street, then left into the Motor Lobby after two blocks.',
  },
]

const airportOptions = [
  { label: 'Taxi', value: 'Approx. $30+ each way' },
  { label: 'Sedan service', value: 'Approx. $70–$75 plus tax and gratuity' },
  { label: 'Limousine', value: 'Approx. $90–$110 plus tax' },
  { label: 'MARTA rail', value: 'Approx. $2.75 each way' },
]

export function LocationPage() {
  usePageMeta({
    title: 'Location & Transport',
    description:
      'Directions to Omni Atlanta Hotel at Centennial Park, 190 Marietta St NW: valet parking rates, MARTA access, airport transfer options and walking distances to downtown attractions.',
  })

  return (
    <>
      <PageHero
        eyebrow="Location & transport"
        title={
          <>
            Where downtown
            <span className="italic text-brass-200"> meets the park.</span>
          </>
        }
        intro="190 Marietta St NW, Atlanta, Georgia 30303. The hotel sits on Centennial Olympic Park, beside a MARTA station and across from Mercedes-Benz Stadium."
        image="exterior-park-sunset"
        imageAlt="The hotel towers above the trees of Centennial Olympic Park at sunset"
        meta={[
          { label: 'MARTA', value: 'Adjacent' },
          { label: 'To ATL', value: '12 miles' },
          { label: 'Parking', value: 'Valet only' },
          { label: 'Amtrak', value: '3.5 miles' },
        ]}
      >
        <div className="mt-9 flex flex-wrap gap-3">
          <a
            href={hotel.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 bg-brass-400 px-6 py-3.5 font-sans text-[0.75rem] font-semibold uppercase tracking-[0.15em] text-ink-950 transition-colors hover:bg-brass-300"
          >
            <MapPin className="h-4 w-4" aria-hidden />
            Open in Google Maps
          </a>
          <a
            href={hotel.phone.href}
            className="inline-flex items-center gap-2.5 border border-white/25 px-6 py-3.5 font-sans text-[0.75rem] font-medium uppercase tracking-[0.15em] text-stone-50 transition-colors hover:border-brass-300 hover:text-brass-200"
          >
            Call for directions
          </a>
        </div>
      </PageHero>

      <section className="bg-stone-50 py-20 lg:py-24">
        <div className="shell grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="On foot"
              title="The district, measured in minutes."
              intro="Walking distances are the property’s own published figures."
            />
            <ul className="mt-9 divide-y divide-ink-900/10 border-y border-ink-900/10">
              {attractions.map((place) => (
                <li key={place.name} className="flex items-baseline justify-between gap-6 py-4">
                  <div>
                    <p className="text-[0.9375rem] text-ink-900">{place.name}</p>
                    <p className="mt-0.5 text-[0.75rem] text-ink-600">{place.detail}</p>
                  </div>
                  <span className="shrink-0 font-sans text-[0.6875rem] uppercase tracking-[0.1em] text-brass-600">
                    {place.walk}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-10 grid grid-cols-2 gap-5">
              {transitNotes.map((note) => (
                <div key={note.label} className="border-t border-ink-900/15 pt-3">
                  <p className="font-sans text-[0.5625rem] uppercase tracking-[0.18em] text-ink-600">
                    {note.label}
                  </p>
                  <p className="mt-1 text-[0.875rem] text-ink-900">{note.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="border border-ink-900/12 bg-stone-100">
              <div className="flex items-center gap-3 border-b border-ink-900/12 px-6 py-4">
                <TrainFront className="h-4 w-4 text-brass-500" aria-hidden />
                <p className="font-sans text-[0.625rem] uppercase tracking-[0.2em] text-ink-700">
                  From Hartsfield-Jackson (ATL)
                </p>
              </div>
              <ul className="divide-y divide-ink-900/10">
                {airportOptions.map((option) => (
                  <li key={option.label} className="flex items-baseline justify-between gap-6 px-6 py-4">
                    <span className="text-[0.875rem] text-ink-800">{option.label}</span>
                    <span className="text-right font-sans text-[0.8125rem] text-ink-700">
                      {option.value}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="border-t border-ink-900/12 bg-stone-50 px-6 py-4">
                <p className="text-[0.75rem] leading-relaxed text-ink-600">
                  MARTA: take the northbound train to Five Points, then one stop west to CNN/GWCC
                  Station and walk through the Center to the hotel entrance.
                </p>
              </div>
            </div>

            <div className="mt-6 border border-ink-900/12 bg-stone-50 p-6">
              <div className="flex items-center gap-3">
                <Car className="h-4 w-4 text-brass-500" aria-hidden />
                <p className="font-sans text-[0.625rem] uppercase tracking-[0.2em] text-ink-700">
                  Parking
                </p>
              </div>
              <p className="mt-4 text-[0.9375rem] text-ink-900">Valet only</p>
              <ul className="mt-3 space-y-1.5 text-[0.8125rem] text-ink-700">
                <li className="flex justify-between gap-4">
                  <span>0–3 hours</span>
                  <span className="tabular-nums">$35</span>
                </li>
                <li className="flex justify-between gap-4">
                  <span>3–6 hours</span>
                  <span className="tabular-nums">$45</span>
                </li>
                <li className="flex justify-between gap-4">
                  <span>6+ hours / overnight</span>
                  <span className="tabular-nums">$75</span>
                </li>
              </ul>
              <p className="mt-4 text-[0.75rem] leading-relaxed text-ink-600">
                Bus and van parking is available nearby and must be arranged in advance. Rates as
                published by the property and subject to change.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-ink-900/10 bg-ink-950 py-16 text-stone-200 lg:py-20">
        <div className="shell">
          <SectionHeading
            eyebrow="By car"
            tone="light"
            title="Driving directions."
            intro="Use 190 Marietta St NW, Atlanta, GA 30303 in GPS — the Motor Lobby entrance is on Marietta Street."
          />
          <ol className="mt-10 grid gap-px overflow-hidden border border-white/10 bg-white/10 lg:grid-cols-3">
            {driving.map((route, index) => (
              <Reveal as="li" key={route.from} delay={index * 100} className="bg-ink-950 p-6">
                <p className="font-display text-[2rem] leading-none text-brass-400/70">0{index + 1}</p>
                <h3 className="mt-4 font-sans text-[0.6875rem] uppercase tracking-[0.16em] text-stone-300">
                  {route.from}
                </h3>
                <p className="mt-3 text-[0.8125rem] leading-relaxed text-stone-400">{route.detail}</p>
              </Reveal>
            ))}
          </ol>

          <div className="mt-10 flex flex-wrap items-center gap-6">
            <a
              href={hotel.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 font-sans text-[0.75rem] uppercase tracking-[0.15em] text-stone-100"
            >
              <span className="border-b border-white/30 pb-1 group-hover:border-brass-300">
                Get live directions
              </span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </a>
            <p className="font-sans text-[0.75rem] text-stone-400">
              Plus code: {hotel.address.what3wordsPlusCode}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-stone-50 py-16 lg:py-20">
        <div className="shell">
          <SectionHeading
            eyebrow="Good to know"
            title="Before you arrive."
          />
          <dl className="mt-10 grid gap-px overflow-hidden border border-ink-900/10 bg-ink-900/10 sm:grid-cols-2 lg:grid-cols-3">
            {policies.slice(0, 3).map((policy, index) => (
              <Reveal key={policy.title} delay={index * 80} className="bg-stone-50 p-6">
                <dt className="font-sans text-[0.5625rem] uppercase tracking-[0.2em] text-ink-600">
                  {policy.title}
                </dt>
                <dd className="mt-2 font-display text-[1.2rem] text-ink-900">{policy.value}</dd>
                <p className="mt-2 text-[0.8125rem] leading-relaxed text-ink-700/80">{policy.detail}</p>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>
    </>
  )
}
