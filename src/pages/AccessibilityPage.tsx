import { Accessibility, Contrast, Keyboard, MonitorSmartphone } from 'lucide-react'
import { PageHero } from '@/components/layout/PageHero'
import { Reveal, SectionHeading } from '@/components/ui/Section'
import { usePageMeta } from '@/lib/seo'

const commitments = [
  {
    icon: Keyboard,
    title: 'Keyboard first',
    detail:
      'Every interactive element is reachable and operable by keyboard, with a visible focus ring that meets WCAG 2.4.7. A skip link precedes the navigation.',
  },
  {
    icon: Contrast,
    title: 'Contrast checked',
    detail:
      'Body copy and interface text target at least 4.5:1 against their backgrounds; large display type targets 3:1. Colour is never the only carrier of meaning.',
  },
  {
    icon: MonitorSmartphone,
    title: 'Responsive by default',
    detail:
      'Layouts reflow from 320 px upward without horizontal scrolling. Tap targets are at least 44 px.',
  },
  {
    icon: Accessibility,
    title: 'Motion is optional',
    detail:
      'Animations respect prefers-reduced-motion and switch off entirely when that preference is set.',
  },
]

export function AccessibilityPage() {
  usePageMeta({
    title: 'Accessibility',
    description:
      'Accessibility commitments for this concept website: keyboard access, contrast, responsive layout and reduced-motion support.',
  })

  return (
    <>
      <PageHero
        eyebrow="Accessibility"
        title={
          <>
            Built to be
            <span className="italic text-brass-200"> usable by everyone.</span>
          </>
        }
        intro="This proposal follows a practical accessibility baseline drawn from WCAG 2.2 AA. The property itself is listed as accessible on Google Maps and offers accessible rooms."
        image="guestroom-king-balcony"
        imageAlt="A guest room with a balcony and open city views"
      />

      <section className="bg-stone-50 py-20 lg:py-24">
        <div className="shell">
          <SectionHeading
            eyebrow="Commitments"
            title="What the build guarantees."
          />
          <ul className="mt-12 grid gap-px overflow-hidden border border-ink-900/10 bg-ink-900/10 sm:grid-cols-2">
            {commitments.map((item, index) => (
              <Reveal as="li" key={item.title} delay={index * 90} className="bg-stone-50 p-7">
                <item.icon className="h-5 w-5 text-brass-500" strokeWidth={1.4} aria-hidden />
                <h3 className="mt-4 font-display text-[1.2rem] text-ink-900">{item.title}</h3>
                <p className="mt-2 text-[0.8125rem] leading-relaxed text-ink-700/80">{item.detail}</p>
              </Reveal>
            ))}
          </ul>

          <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="font-display text-[1.6rem] text-ink-900">Known limitations</h2>
              <ul className="mt-5 space-y-3 text-[0.875rem] leading-relaxed text-ink-700">
                <li>
                  — The property’s own booking engine is a third party and its accessibility is
                  outside this proposal’s control.
                </li>
                <li>
                  — Photographs carry descriptive alternative text, but a full visual description of
                  the architecture is not provided.
                </li>
                <li>
                  — No formal audit by a certified accessibility specialist has been carried out on
                  this concept build.
                </li>
              </ul>
            </div>
            <div>
              <h2 className="font-display text-[1.6rem] text-ink-900">Accessible rooms at the hotel</h2>
              <p className="mt-5 text-[0.875rem] leading-relaxed text-ink-700">
                The property publishes a dedicated accessibility page for its rooms and facilities.
                Guests with specific requirements should contact the hotel directly so their needs
                can be matched to a room before arrival.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="https://www.omnihotels.com/hotels/atlanta-centennial-park/accommodations/accessible"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-ink-900 px-5 py-3 font-sans text-[0.75rem] font-medium uppercase tracking-[0.14em] text-stone-50 transition-colors hover:bg-brass-500 hover:text-ink-950"
                >
                  Accessible rooms
                </a>
                <a
                  href="tel:+14046590000"
                  className="inline-flex items-center gap-2 border border-ink-900/25 px-5 py-3 font-sans text-[0.75rem] font-medium uppercase tracking-[0.14em] text-ink-900 transition-colors hover:border-ink-900"
                >
                  (404) 659-0000
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
