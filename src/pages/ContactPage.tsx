import { ArrowUpRight, Clock, Mail, MapPin, Phone } from 'lucide-react'
import { PageHero } from '@/components/layout/PageHero'
import { Reveal, SectionHeading } from '@/components/ui/Section'
import { EnquiryComposer } from '@/components/contact/EnquiryComposer'
import { hotel } from '@/data/hotel'
import { usePageMeta } from '@/lib/seo'

export function ContactPage() {
  usePageMeta({
    title: 'Contact',
    description:
      'Contact Omni Atlanta Hotel at Centennial Park: (404) 659-0000, 190 Marietta St NW, Atlanta, GA 30303. Group sales (404) 818-4320.',
  })

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Reach the desk,
            <span className="italic text-brass-200"> not a call centre.</span>
          </>
        }
        intro="Call the hotel directly, write to the group sales team, or build an enquiry to open in your own mail app."
        image="lobby-lounge"
        imageAlt="A quiet seating area in the hotel lobby"
        meta={[
          { label: 'Hotel', value: hotel.phone.display },
          { label: 'Group sales', value: hotel.groupSalesPhone.display },
          { label: 'Check-in', value: hotel.checkIn },
          { label: 'Check-out', value: hotel.checkOut },
        ]}
      />

      <section className="bg-stone-50 py-20 lg:py-24">
        <div className="shell grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Direct lines"
              title="Three ways to start."
              intro="No enquiry forms that vanish. These are the hotel’s own published channels, plus a message builder that composes an email or text in your own app."
            />

            <div className="mt-10 space-y-4">
              <Reveal>
                <a
                  href={hotel.phone.href}
                  className="group flex items-start gap-4 border border-ink-900/12 bg-stone-50 p-5 transition-colors hover:border-ink-900/30"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-ink-900 text-brass-300">
                    <Phone className="h-4 w-4" aria-hidden />
                  </span>
                  <span className="flex-1">
                    <span className="block font-sans text-[0.5625rem] uppercase tracking-[0.2em] text-ink-600">
                      Hotel switchboard
                    </span>
                    <span className="mt-1 block font-display text-[1.3rem] tabular-nums text-ink-900">
                      {hotel.phone.display}
                    </span>
                    <span className="mt-0.5 block text-[0.75rem] text-ink-600">
                      Reservations, dining and general enquiries
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                </a>
              </Reveal>

              <Reveal delay={80}>
                <a
                  href={hotel.email.href}
                  className="group flex items-start gap-4 border border-ink-900/12 bg-stone-50 p-5 transition-colors hover:border-ink-900/30"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-ink-900 text-brass-300">
                    <Mail className="h-4 w-4" aria-hidden />
                  </span>
                  <span className="flex-1">
                    <span className="block font-sans text-[0.5625rem] uppercase tracking-[0.2em] text-ink-600">
                      Group sales
                    </span>
                    <span className="mt-1 block break-all font-display text-[1.05rem] text-ink-900">
                      {hotel.email.display}
                    </span>
                    <span className="mt-0.5 block text-[0.75rem] text-ink-600">
                      Meetings, weddings and room blocks · {hotel.groupSalesPhone.display}
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                </a>
              </Reveal>

              <Reveal delay={160}>
                <a
                  href={hotel.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-4 border border-ink-900/12 bg-stone-50 p-5 transition-colors hover:border-ink-900/30"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-ink-900 text-brass-300">
                    <MapPin className="h-4 w-4" aria-hidden />
                  </span>
                  <span className="flex-1">
                    <span className="block font-sans text-[0.5625rem] uppercase tracking-[0.2em] text-ink-600">
                      Address
                    </span>
                    <span className="mt-1 block font-display text-[1.05rem] leading-snug text-ink-900">
                      190 Marietta St NW, Atlanta, GA 30303
                    </span>
                    <span className="mt-0.5 block text-[0.75rem] text-ink-600">
                      Motor Lobby entrance on Marietta Street
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                </a>
              </Reveal>
            </div>

            <div className="mt-8 flex items-start gap-3 border-t border-ink-900/12 pt-6">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brass-500" aria-hidden />
              <p className="text-[0.8125rem] leading-relaxed text-ink-700">
                Check-in from <strong className="font-medium text-ink-900">{hotel.checkIn}</strong>,
                check-out by <strong className="font-medium text-ink-900">{hotel.checkOut}</strong>.
                Guests must be 21 or older to book a room.
              </p>
            </div>
          </div>

          <EnquiryComposer />
        </div>
      </section>

      <section className="border-t border-ink-900/10 bg-stone-100 py-16 lg:py-20">
        <div className="shell">
          <SectionHeading
            eyebrow="Opening the map"
            title="Find the motor lobby."
            intro="GPS will take you to 190 Marietta St NW. Look for the Motor Lobby on the left side of the street, one block after Andrew Young International Boulevard."
          />
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={hotel.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-ink-900 px-6 py-3.5 font-sans text-[0.75rem] font-medium uppercase tracking-[0.15em] text-stone-50 transition-colors hover:bg-brass-500 hover:text-ink-950"
            >
              <MapPin className="h-4 w-4" aria-hidden />
              Get directions
            </a>
            <a
              href={hotel.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 border border-ink-900/25 px-6 py-3.5 font-sans text-[0.75rem] font-medium uppercase tracking-[0.15em] text-ink-900 transition-colors hover:bg-ink-900 hover:text-stone-50"
            >
              View on the map
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
