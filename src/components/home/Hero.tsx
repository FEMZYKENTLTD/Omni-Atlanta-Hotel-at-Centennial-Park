import { Link } from 'react-router-dom'
import { ArrowDownRight, ArrowRight, MapPin } from 'lucide-react'
import { hotel } from '@/data/hotel'
import { resolveImage } from '@/lib/images'

const heroSrc = resolveImage('exterior-hero', 1080)

export function Hero() {
  return (
    <section className="relative isolate min-h-[min(92svh,54rem)] overflow-hidden bg-ink-950 text-stone-100">
      {heroSrc ? (
        <img
          src={heroSrc}
          alt="The twin glass towers of the Omni Atlanta Hotel at Centennial Park above the trees of Centennial Olympic Park"
          className="absolute inset-0 h-full w-full object-cover object-[62%_center] opacity-[0.82]"
          fetchPriority="high"
          decoding="sync"
        />
      ) : null}

      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(100deg,rgba(8,16,18,0.94)_0%,rgba(9,18,20,0.82)_38%,rgba(9,18,20,0.28)_72%,rgba(9,18,20,0.5)_100%)]"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-ink-950 via-ink-950/60 to-transparent"
      />

      <div className="shell relative flex min-h-[min(92svh,54rem)] flex-col justify-end pb-14 pt-32 sm:pb-16 lg:pb-20">
        <div className="max-w-[54rem]">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.6875rem] font-medium uppercase tracking-[0.24em] text-brass-300">
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-3 w-3" aria-hidden />
              Centennial Park District
            </span>
            <span aria-hidden className="h-px w-8 bg-brass-400/50" />
            <span className="text-stone-300/85">Downtown Atlanta, Georgia</span>
          </div>

          <h1 className="mt-7 font-display text-[clamp(2.6rem,1.4rem+5.6vw,5.6rem)] font-light leading-[0.96] tracking-[-0.03em] text-stone-50">
            The address
            <span className="block italic text-brass-200">on the park.</span>
          </h1>

          <p className="mt-7 max-w-xl text-[1.05rem] leading-[1.7] text-stone-200/80">
            A four-star convention hotel with{' '}
            <strong className="font-medium text-stone-50">1,035 rooms and 32 suites</strong>, four
            restaurants and 120,000 square feet of event space &mdash; connected to State Farm Arena
            and the Georgia World Congress Center.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              to="/accommodations"
              className="group inline-flex items-center justify-center gap-3 bg-brass-400 px-7 py-4 font-sans text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-ink-950 transition-colors duration-300 hover:bg-brass-300"
            >
              Explore the rooms
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
            </Link>
            <a
              href={hotel.phone.href}
              className="group inline-flex items-center justify-center gap-3 border border-stone-100/25 px-7 py-4 font-sans text-[0.75rem] font-medium uppercase tracking-[0.16em] text-stone-50 transition-colors duration-300 hover:border-stone-100/60 hover:bg-white/5"
            >
              Call {hotel.phone.display}
            </a>
          </div>
        </div>

        <dl className="mt-14 grid grid-cols-2 gap-y-7 border-t border-white/12 pt-8 sm:grid-cols-4 lg:mt-20">
          {[
            { k: 'Guest rooms', v: '1,035' },
            { k: 'Suites', v: '32' },
            { k: 'Event space', v: '120k sq ft' },
            { k: 'Meeting rooms', v: '45' },
          ].map((stat) => (
            <div key={stat.k}>
              <dt className="font-sans text-[0.625rem] uppercase tracking-[0.22em] text-stone-400">
                {stat.k}
              </dt>
              <dd className="mt-2 font-display text-[1.6rem] leading-none text-stone-50 tabular-nums">
                {stat.v}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <a
        href="#welcome"
        className="absolute bottom-6 right-6 hidden items-center gap-2 font-sans text-[0.625rem] uppercase tracking-[0.2em] text-stone-300/70 transition-colors hover:text-stone-50 lg:flex"
      >
        Scroll
        <ArrowDownRight className="h-3.5 w-3.5" aria-hidden />
      </a>
    </section>
  )
}
