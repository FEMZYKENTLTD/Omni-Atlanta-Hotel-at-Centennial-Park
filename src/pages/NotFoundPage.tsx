import { Link } from 'react-router-dom'
import { ArrowLeft, Compass } from 'lucide-react'
import { usePageMeta } from '@/lib/seo'
import { hotel } from '@/data/hotel'

export function NotFoundPage() {
  usePageMeta({
    title: 'Page not found',
    description: 'That page could not be found. Return to the hotel home page or call (404) 659-0000.',
  })

  return (
    <section className="flex min-h-[70svh] items-center bg-ink-950 py-24 text-stone-200">
      <div className="shell text-center">
        <Compass className="mx-auto h-10 w-10 text-brass-400" strokeWidth={1.2} aria-hidden />
        <p className="mt-6 font-sans text-[0.6875rem] uppercase tracking-[0.24em] text-brass-300">
          Error 404
        </p>
        <h1 className="mt-4 font-display text-[clamp(2rem,1.3rem+3vw,3.6rem)] leading-tight text-stone-50">
          Off the map.
        </h1>
        <p className="mx-auto mt-5 max-w-md text-[0.9375rem] leading-relaxed text-stone-400">
          That page isn’t here. The compass in the lobby would have found it — try the front desk
          instead.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-brass-400 px-6 py-3.5 font-sans text-[0.75rem] font-semibold uppercase tracking-[0.15em] text-ink-950 transition-colors hover:bg-brass-300"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Back to the hotel
          </Link>
          <a
            href={hotel.phone.href}
            className="inline-flex items-center gap-2 border border-white/25 px-6 py-3.5 font-sans text-[0.75rem] font-medium uppercase tracking-[0.15em] text-stone-50 transition-colors hover:border-brass-300 hover:text-brass-200"
          >
            {hotel.phone.display}
          </a>
        </div>
      </div>
    </section>
  )
}
