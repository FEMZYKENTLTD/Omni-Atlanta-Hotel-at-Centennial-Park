import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { Eyebrow } from '@/components/ui/Section'
import { Photo } from '@/components/ui/Photo'

export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  imageAlt,
  meta,
  children,
}: {
  eyebrow: string
  title: ReactNode
  intro: string
  image: string
  imageAlt: string
  meta?: { label: string; value: string }[]
  children?: ReactNode
}) {
  return (
    <section className="relative isolate overflow-hidden bg-ink-950 pb-14 pt-32 text-stone-100 lg:pb-20 lg:pt-40">
      <Photo
        name={image}
        alt={imageAlt}
        priority
        width={1500}
        sizes="100vw"
        className="absolute inset-0 opacity-45"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,20,22,0.86)_0%,rgba(11,20,22,0.7)_45%,rgba(11,20,22,0.97)_100%)]"
      />
      <div className="shell relative">
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-1.5 text-[0.6875rem] uppercase tracking-[0.16em] text-stone-400">
          <Link to="/" className="transition-colors hover:text-stone-100">
            Home
          </Link>
          <ChevronRight className="h-3 w-3" aria-hidden />
          <span className="text-stone-200">{eyebrow}</span>
        </nav>

        <Eyebrow tone="brass" className="mb-5">
          {eyebrow}
        </Eyebrow>

        <h1 className="max-w-4xl font-display text-[clamp(2.3rem,1.3rem+4.4vw,4.6rem)] font-light leading-[1] tracking-[-0.025em] text-stone-50">
          {title}
        </h1>

        <p className="mt-7 max-w-2xl text-[1rem] leading-[1.75] text-stone-300/85">{intro}</p>

        {children}

        {meta && meta.length > 0 ? (
          <dl className="mt-12 grid grid-cols-2 gap-y-7 border-t border-white/15 pt-7 sm:grid-cols-4">
            {meta.map((item) => (
              <div key={item.label}>
                <dt className="font-sans text-[0.625rem] uppercase tracking-[0.2em] text-stone-400">
                  {item.label}
                </dt>
                <dd className="mt-2 font-display text-[1.25rem] leading-none text-stone-50 tabular-nums">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        ) : null}
      </div>
    </section>
  )
}
