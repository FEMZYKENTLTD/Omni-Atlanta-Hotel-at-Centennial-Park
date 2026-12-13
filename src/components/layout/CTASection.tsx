import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { Reveal } from '@/components/ui/Section'
import { hotel } from '@/data/hotel'
import { Link } from 'react-router-dom'

export function CTASection({
  title = 'Plan the stay, the meeting or the celebration.',
  intro = 'Call the hotel directly, write to the group sales team, or open the official booking site to check availability.',
}: {
  title?: string
  intro?: string
}) {
  return (
    <section className="bg-stone-50 py-20 lg:py-24">
      <div className="shell">
        <div className="relative overflow-hidden border border-ink-900/10 bg-stone-100 px-6 py-12 sm:px-10 lg:px-16 lg:py-16">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-brass-400/30"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-32 -left-16 h-80 w-80 rounded-full border border-ink-900/10"
          />
          <div className="relative grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-16">
            <Reveal>
              <p className="eyebrow text-brass-600">
                <span aria-hidden className="h-px w-6 bg-current opacity-60" />
                Contact
              </p>
              <h2 className="mt-5 max-w-xl font-display text-[clamp(1.9rem,1.1rem+2.3vw,3rem)] leading-[1.06] text-ink-900">
                {title}
              </h2>
              <p className="mt-5 max-w-lg text-[0.9375rem] leading-[1.75] text-ink-700/85">{intro}</p>

              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href={hotel.phone.href}
                  className="group inline-flex items-center gap-2.5 bg-ink-900 px-6 py-3.5 font-sans text-[0.75rem] font-medium uppercase tracking-[0.15em] text-stone-50 transition-colors hover:bg-brass-500 hover:text-ink-950"
                >
                  <Phone className="h-4 w-4" aria-hidden />
                  {hotel.phone.display}
                </a>
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-2.5 border border-ink-900/25 px-6 py-3.5 font-sans text-[0.75rem] font-medium uppercase tracking-[0.15em] text-ink-900 transition-colors hover:bg-ink-900 hover:text-stone-50"
                >
                  Contact &amp; directions
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={140}>
              <ul className="space-y-5 border-t border-ink-900/15 pt-7 text-[0.875rem]">
                <li>
                  <p className="font-sans text-[0.625rem] uppercase tracking-[0.2em] text-ink-600">
                    Hotel
                  </p>
                  <a href={hotel.phone.href} className="mt-1.5 inline-flex items-center gap-2 text-ink-900 hover:text-brass-600 tabular-nums">
                    <Phone className="h-3.5 w-3.5 text-brass-500" aria-hidden />
                    {hotel.phone.display}
                  </a>
                  <br />
                  <a href={hotel.email.href} className="mt-1 inline-flex items-center gap-2 break-all text-ink-900 hover:text-brass-600">
                    <Mail className="h-3.5 w-3.5 shrink-0 text-brass-500" aria-hidden />
                    {hotel.email.display}
                  </a>
                </li>
                <li>
                  <p className="font-sans text-[0.625rem] uppercase tracking-[0.2em] text-ink-600">
                    Group sales
                  </p>
                  <a href={hotel.groupSalesPhone.href} className="mt-1.5 inline-flex items-center gap-2 text-ink-900 hover:text-brass-600 tabular-nums">
                    <Phone className="h-3.5 w-3.5 text-brass-500" aria-hidden />
                    {hotel.groupSalesPhone.display}
                  </a>
                </li>
                <li>
                  <p className="font-sans text-[0.625rem] uppercase tracking-[0.2em] text-ink-600">
                    Address
                  </p>
                  <a
                    href={hotel.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-start gap-2 text-ink-900 hover:text-brass-600"
                  >
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brass-500" aria-hidden />
                    <span>
                      190 Marietta St NW
                      <br />
                      Atlanta, GA 30303
                    </span>
                  </a>
                </li>
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
