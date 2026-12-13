import { useEffect, useState, type ReactNode } from 'react'
import { useReveal } from '@/hooks/useReveal'

export function Eyebrow({
  children,
  tone = 'dark',
  className = '',
}: {
  children: ReactNode
  tone?: 'dark' | 'light' | 'brass'
  className?: string
}) {
  const colours = {
    dark: 'text-ink-600',
    light: 'text-stone-300',
    brass: 'text-brass-600',
  }
  return (
    <span className={`eyebrow ${colours[tone]} ${className}`}>
      <span aria-hidden className="h-px w-6 bg-current opacity-60" />
      {children}
    </span>
  )
}

/**
 * The `reveal` class starts elements at opacity 0. It is only applied after
 * the component has hydrated on the client, so the page can never be left
 * blank by a runtime error, a crawler or a JS-disabled client.
 */
function useRevealClass() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    setMounted(true)
  }, [])
  return mounted ? 'reveal' : ''
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'left',
  tone = 'dark',
  as: Heading = 'h2',
  className = '',
}: {
  eyebrow?: string
  title: ReactNode
  intro?: ReactNode
  align?: 'left' | 'center'
  tone?: 'dark' | 'light'
  as?: 'h1' | 'h2' | 'h3'
  className?: string
}) {
  const { ref, visible } = useReveal<HTMLDivElement>()
  const revealClass = useRevealClass()

  return (
    <div
      ref={ref}
      data-visible={visible}
      className={`${revealClass} ${align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} ${className}`}
    >
      {eyebrow ? (
        <Eyebrow tone={tone === 'light' ? 'light' : 'brass'} className="mb-5">
          {eyebrow}
        </Eyebrow>
      ) : null}
      <Heading
        className={`text-[clamp(1.9rem,1.1rem+2.4vw,3.3rem)] leading-[1.06] ${
          tone === 'light' ? 'text-stone-50' : 'text-ink-900'
        }`}
      >
        {title}
      </Heading>
      {intro ? (
        <p
          className={`mt-6 max-w-2xl text-[0.98rem] leading-[1.75] ${
            align === 'center' ? 'mx-auto' : ''
          } ${tone === 'light' ? 'text-stone-300/90' : 'text-ink-700/85'}`}
        >
          {intro}
        </p>
      ) : null}
    </div>
  )
}

export function Reveal({
  children,
  delay = 0,
  className = '',
  as: Tag = 'div',
}: {
  children: ReactNode
  delay?: number
  className?: string
  as?: 'div' | 'li' | 'article' | 'figure'
}) {
  const { ref, visible } = useReveal<HTMLDivElement>()
  const revealClass = useRevealClass()
  return (
    <Tag
      // @ts-expect-error — ref type is compatible across these element types
      ref={ref}
      data-visible={visible}
      style={{ '--reveal-delay': `${delay}ms` } as React.CSSProperties}
      className={`${revealClass} ${className}`}
    >
      {children}
    </Tag>
  )
}
