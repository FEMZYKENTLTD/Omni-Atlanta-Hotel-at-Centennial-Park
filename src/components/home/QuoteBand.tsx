import { Reveal } from '@/components/ui/Section'
import { Photo } from '@/components/ui/Photo'

export function QuoteBand() {
  return (
    <section className="relative isolate overflow-hidden bg-ink-950">
      <Photo
        name="fountain-of-rings"
        alt="The Fountain of Rings in Centennial Olympic Park at night, with the SkyView Atlanta ferris wheel behind"
        width={1500}
        sizes="100vw"
        className="absolute inset-0 opacity-40"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(11,20,22,0.5)_0%,rgba(11,20,22,0.92)_78%)]"
      />
      <div className="shell relative flex min-h-[19rem] flex-col items-center justify-center py-20 text-center lg:min-h-[22rem] lg:py-24">
        <Reveal>
          <p className="mx-auto max-w-[46rem] font-display text-[clamp(1.45rem,0.95rem+1.7vw,2.35rem)] font-light italic leading-[1.25] text-stone-50">
            &ldquo;Connected to State Farm Arena and the Georgia World Congress Center, a
            seven-minute walk from the Georgia Aquarium and ten minutes from the World of
            Coca-Cola.&rdquo;
          </p>
          <p className="mt-8 font-sans text-[0.625rem] uppercase tracking-[0.24em] text-brass-300">
            The hotel&rsquo;s listed location summary
          </p>
        </Reveal>
      </div>
    </section>
  )
}
