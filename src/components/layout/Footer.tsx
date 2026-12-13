import { Link } from 'react-router-dom'
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { BrandMark } from './BrandMark'
import { hotel } from '@/data/hotel'

const explore = [
  { label: 'Accommodations', to: '/accommodations' },
  { label: 'Dining', to: '/dining' },
  { label: 'Meetings & events', to: '/meetings' },
  { label: 'Weddings', to: '/weddings' },
  { label: 'Location & transport', to: '/location' },
]

const more = [
  { label: 'The hotel', to: '/about' },
  { label: 'Contact', to: '/contact' },
  { label: 'Sources & photo credits', to: '/sources' },
  { label: 'Accessibility', to: '/accessibility' },
]

export function Footer() {
  return (
    <footer className="bg-ink-950 text-stone-300">
      <div className="blueprint">
        <div className="shell grid gap-14 py-16 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:gap-10 lg:py-20">
          <div>
            <BrandMark tone="light" />
            <p className="mt-6 max-w-[24ch] text-[0.9375rem] leading-relaxed text-stone-300/70">
              A four-star convention hotel on Centennial Olympic Park, in the centre of downtown
              Atlanta.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 text-[0.6875rem] uppercase tracking-[0.18em] text-stone-400">
              <span>Omni Hotels &amp; Resorts</span>
              <span aria-hidden className="h-1 w-1 rounded-full bg-brass-500" />
              <span>Atlanta, Georgia</span>
            </div>
          </div>

          <nav aria-label="Site" className="text-sm">
            <h2 className="mb-5 font-sans text-[0.6875rem] font-medium uppercase tracking-[0.22em] text-brass-300">
              Explore
            </h2>
            <ul className="space-y-3">
              {explore.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="link-underline text-[0.9375rem] text-stone-300/80 transition-colors hover:text-stone-50"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Information" className="text-sm">
            <h2 className="mb-5 font-sans text-[0.6875rem] font-medium uppercase tracking-[0.22em] text-brass-300">
              Information
            </h2>
            <ul className="space-y-3">
              {more.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="link-underline text-[0.9375rem] text-stone-300/80 transition-colors hover:text-stone-50"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="text-sm">
            <h2 className="mb-5 font-sans text-[0.6875rem] font-medium uppercase tracking-[0.22em] text-brass-300">
              Contact
            </h2>
            <ul className="space-y-4">
              <li>
                <a
                  href={hotel.phone.href}
                  className="flex items-start gap-3 text-stone-300/85 transition-colors hover:text-stone-50"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brass-400" aria-hidden />
                  <span className="tabular-nums">{hotel.phone.display}</span>
                </a>
              </li>
              <li>
                <a
                  href={hotel.email.href}
                  className="flex items-start gap-3 break-all text-stone-300/85 transition-colors hover:text-stone-50"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brass-400" aria-hidden />
                  <span>{hotel.email.display}</span>
                </a>
                <p className="text-[0.75rem] leading-relaxed text-stone-500">
                  Group sales <a href={hotel.groupSalesPhone.href} className="text-stone-300/85 tabular-nums transition-colors hover:text-stone-50">{hotel.groupSalesPhone.display}</a>
                </p>
              </li>
              <li>
                <a
                  href={hotel.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-stone-300/85 transition-colors hover:text-stone-50"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brass-400" aria-hidden />
                  <span>
                    190 Marietta St NW
                    <br />
                    Atlanta, GA 30303
                  </span>
                  <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-stone-400" aria-hidden />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="shell flex flex-col gap-5 py-7 text-[0.75rem] text-stone-400 lg:flex-row lg:items-center lg:justify-between">
          <p className="max-w-2xl leading-relaxed">
            A proposed website concept prepared by{' '}
            <span className="text-stone-200">KERIFEM DIGITAL VENTURES</span>. This is an
            independent design proposal, not an official Omni Hotels &amp; Resorts site, and it is
            not affiliated with, authorised by or endorsed by the property.
          </p>
          <p className="shrink-0 tabular-nums text-stone-400">
            &copy; {new Date().getFullYear()} Concept design
          </p>
        </div>
      </div>
    </footer>
  )
}
