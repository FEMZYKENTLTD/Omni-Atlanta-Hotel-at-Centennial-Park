import {
  BriefcaseBusiness,
  Dog,
  Dumbbell,
  TrainFront,
  Utensils,
  Waves,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Reveal, SectionHeading } from '@/components/ui/Section'
import { Photo } from '@/components/ui/Photo'
import { amenities } from '@/data/hotel'

const icons: Record<string, LucideIcon> = {
  waves: Waves,
  dumbbell: Dumbbell,
  utensils: Utensils,
  'train-front': TrainFront,
  dog: Dog,
  'briefcase-business': BriefcaseBusiness,
}

export function Amenities() {
  return (
    <section className="bg-stone-50 py-20 lg:py-[var(--spacing-section)]">
      <div className="shell">
        <SectionHeading
          eyebrow="Wellness & amenities"
          title="A sixth-floor pool deck over the park."
          intro="The North Tower holds the fitness centre and an outdoor heated pool and hot tub, open to guests year-round. The sun deck looks clear across Centennial Olympic Park toward the arena."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-14">
          <Reveal className="relative">
            <figure className="overflow-hidden">
              <div className="aspect-[3/2]">
                <Photo
                  name="pool-deck"
                  alt="The outdoor heated pool and sundeck at the Omni Atlanta Hotel at Centennial Park, looking toward the downtown skyline"
                  width={1400}
                  sizes="(min-width: 1024px) 55vw, 100vw"
                />
              </div>
              <figcaption className="mt-4 flex items-start gap-2 text-[0.75rem] leading-relaxed text-ink-600">
                <span aria-hidden className="mt-1.5 h-px w-5 shrink-0 bg-brass-500" />
                Outdoor heated pool and sun deck, sixth floor of the North Tower.
              </figcaption>
            </figure>
          </Reveal>

          <ul className="grid gap-px overflow-hidden border border-ink-900/10 bg-ink-900/10 sm:grid-cols-2">
            {amenities.map((item, index) => {
              const Icon = icons[item.icon] ?? Waves
              return (
                <Reveal
                  as="li"
                  key={item.title}
                  delay={index * 80}
                  className="bg-stone-50 p-6"
                >
                  <Icon className="h-5 w-5 text-brass-500" strokeWidth={1.4} aria-hidden />
                  <h3 className="mt-4 font-display text-[1.15rem] text-ink-900">{item.title}</h3>
                  <p className="mt-2 text-[0.8125rem] leading-relaxed text-ink-700/80">
                    {item.detail}
                  </p>
                </Reveal>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
