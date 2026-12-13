import { Hero } from '@/components/home/Hero'
import { Welcome } from '@/components/home/Welcome'
import { RoomsPreview } from '@/components/home/RoomsPreview'
import { DiningPreview } from '@/components/home/DiningPreview'
import { Amenities } from '@/components/home/Amenities'
import { MeetingsPreview } from '@/components/home/MeetingsPreview'
import { LocationTeaser } from '@/components/home/LocationTeaser'
import { QuoteBand } from '@/components/home/QuoteBand'
import { CTASection } from '@/components/layout/CTASection'
import { useHotelJsonLd, usePageMeta } from '@/lib/seo'

export function HomePage() {
  usePageMeta({
    title: 'Omni Atlanta Hotel at Centennial Park | Downtown Atlanta Hotel',
    description:
      'A four-star convention hotel on Centennial Olympic Park: 1,035 rooms and 32 suites, four restaurants, an outdoor heated pool and 120,000 sq ft of event space in downtown Atlanta.',
  })
  useHotelJsonLd()

  return (
    <>
      <Hero />
      <Welcome />
      <RoomsPreview />
      <DiningPreview />
      <Amenities />
      <MeetingsPreview />
      <LocationTeaser />
      <QuoteBand />
      <CTASection />
    </>
  )
}
