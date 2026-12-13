import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ArrowUpRight, Menu, Phone, X } from 'lucide-react'
import { BrandMark } from './BrandMark'
import { hotel } from '@/data/hotel'

const nav = [
  { label: 'Stay', to: '/accommodations' },
  { label: 'Dine', to: '/dining' },
  { label: 'Meet', to: '/meetings' },
  { label: 'Weddings', to: '/weddings' },
  { label: 'Explore', to: '/location' },
  { label: 'About', to: '/about' },
] as const

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const panelRef = useRef<HTMLDivElement | null>(null)
  // Every route opens on a dark full-bleed hero, so the bar starts transparent
  // and turns solid once the visitor leaves it.
  const solid = scrolled || open

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previous
    }
  }, [open])

  return (
    <header
      data-solid={solid}
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-500 ease-[var(--ease-out-soft)] ${
        solid
          ? 'border-b border-ink-900/10 bg-stone-50/96 shadow-[0_1px_20px_-12px_rgba(11,20,22,0.5)] backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-ink-900 focus:px-4 focus:py-2 focus:text-sm focus:text-stone-50"
      >
        Skip to content
      </a>

      <div className="shell flex h-[4.5rem] items-center justify-between gap-6 lg:h-[5rem]">
        <Link to="/" aria-label={`${hotel.name} — home`} className="shrink-0">
          <BrandMark tone={solid ? 'dark' : 'light'} compact={scrolled} />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `link-underline relative py-1 font-sans text-[0.8125rem] font-medium tracking-[0.02em] transition-colors duration-300 ${
                  isActive
                    ? solid
                      ? 'text-brass-600'
                      : 'text-brass-200'
                    : solid
                      ? 'text-ink-700 hover:text-ink-900'
                      : 'text-stone-100/85 hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={hotel.phone.href}
            className={`flex items-center gap-2 font-sans text-[0.8125rem] transition-colors ${
              solid ? 'text-ink-700 hover:text-ink-900' : 'text-stone-100/85 hover:text-white'
            }`}
          >
            <Phone className="h-3.5 w-3.5" aria-hidden />
            <span className="tabular-nums">{hotel.phone.display}</span>
          </a>
          <Link
            to="/contact"
            className={`group inline-flex items-center gap-2 px-5 py-2.5 font-sans text-[0.75rem] font-medium uppercase tracking-[0.14em] transition-colors duration-300 ${
              solid
                ? 'bg-ink-900 text-stone-50 hover:bg-brass-500 hover:text-ink-950'
                : 'bg-brass-400 text-ink-950 hover:bg-brass-300'
            }`}
          >
            Plan your stay
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          className={`-mr-2 flex h-11 w-11 items-center justify-center transition-colors lg:hidden ${
            solid ? 'text-ink-900' : 'text-stone-50'
          }`}
        >
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
        </button>
      </div>

      <div
        id="mobile-nav"
        ref={panelRef}
        hidden={!open}
        className="border-t border-ink-900/10 bg-stone-50 lg:hidden"
      >
        <nav aria-label="Mobile" className="shell flex flex-col py-6">
          {nav.map((item, index) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-baseline justify-between border-b border-ink-900/8 py-4 font-display text-[1.55rem] transition-colors ${
                  isActive ? 'text-brass-600' : 'text-ink-900'
                }`
              }
            >
              <span>{item.label}</span>
              <span className="font-sans text-[0.625rem] tracking-[0.2em] text-ink-600">
                {String(index + 1).padStart(2, '0')}
              </span>
            </NavLink>
          ))}
          <div className="mt-6 flex flex-col gap-3">
            <a
              href={hotel.phone.href}
              className="flex items-center justify-center gap-2 border border-ink-900/15 py-3.5 font-sans text-sm text-ink-900"
            >
              <Phone className="h-4 w-4" aria-hidden />
              {hotel.phone.display}
            </a>
            <Link
              to="/contact"
              className="flex items-center justify-center gap-2 bg-ink-900 py-3.5 font-sans text-[0.75rem] font-medium uppercase tracking-[0.16em] text-stone-50"
            >
              Plan your stay
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </nav>
      </div>
    </header>
  )
}
