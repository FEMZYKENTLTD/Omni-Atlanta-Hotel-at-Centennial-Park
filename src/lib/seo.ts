import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { hotel } from '@/data/hotel'

type Meta = {
  title: string
  description: string
}

const SITE_NAME = 'Omni Atlanta Hotel at Centennial Park'

/**
 * Canonical URLs must match the host actually serving the page. This project
 * ships to GitHub Pages (sub-path) and to Netlify/Vercel (root), so the origin
 * and base path are read from the live document instead of being hardcoded.
 */
function siteRoot() {
  if (typeof window === 'undefined') return 'https://femzykentltd.github.io/Omni-Atlanta-Hotel-at-Centennial-Park'
  const base = import.meta.env.BASE_URL.replace(/\/$/, '')
  return `${window.location.origin}${base}`
}

function upsertMeta(selector: string, attr: 'name' | 'property', key: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(selector)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attr, key)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

function upsertLink(rel: string, href: string) {
  let tag = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`)
  if (!tag) {
    tag = document.createElement('link')
    tag.setAttribute('rel', rel)
    document.head.appendChild(tag)
  }
  tag.setAttribute('href', href)
}

/** Client-side metadata so every route has a unique title, description and canonical. */
export function usePageMeta({ title, description }: Meta) {
  const { pathname } = useLocation()

  useEffect(() => {
    const fullTitle = pathname === '/' ? title : `${title} | ${SITE_NAME}`
    const canonical = `${siteRoot()}${pathname === '/' ? '/' : pathname}`

    document.title = fullTitle
    upsertMeta('meta[name="description"]', 'name', 'description', description)
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle)
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', description)
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonical)
    upsertMeta('meta[property="og:type"]', 'property', 'og:type', 'website')
    upsertMeta('meta[property="og:site_name"]', 'property', 'og:site_name', SITE_NAME)
    upsertMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image')
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle)
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description)
    upsertLink('canonical', canonical)
  }, [title, description, pathname])
}

/** JSON-LD for the property, injected once on the home page. */
export function useHotelJsonLd() {
  useEffect(() => {
    const id = 'hotel-jsonld'
    if (document.getElementById(id)) return

    const data = {
      '@context': 'https://schema.org',
      '@type': 'Hotel',
      name: hotel.name,
      description:
        'A four-star convention hotel connected to State Farm Arena and the Georgia World Congress Center, one minute from Centennial Olympic Park in downtown Atlanta.',
      address: {
        '@type': 'PostalAddress',
        streetAddress: hotel.address.street,
        addressLocality: hotel.address.city,
        addressRegion: hotel.address.region,
        postalCode: hotel.address.postalCode,
        addressCountry: 'US',
      },
      telephone: '+1-404-659-0000',
      url: hotel.website,
      numberOfRooms: 1035,
      starRating: { '@type': 'Rating', ratingValue: '4' },
      checkinTime: '16:00',
      checkoutTime: '11:00',
      amenityFeature: [
        { '@type': 'LocationFeatureSpecification', name: 'Outdoor heated pool' },
        { '@type': 'LocationFeatureSpecification', name: '24-hour fitness centre' },
        { '@type': 'LocationFeatureSpecification', name: 'Restaurant' },
        { '@type': 'LocationFeatureSpecification', name: 'Bar' },
        { '@type': 'LocationFeatureSpecification', name: 'Business centre' },
        { '@type': 'LocationFeatureSpecification', name: 'Pet-friendly' },
      ],
    }

    const script = document.createElement('script')
    script.id = id
    script.type = 'application/ld+json'
    script.textContent = JSON.stringify(data)
    document.head.appendChild(script)
  }, [])
}
