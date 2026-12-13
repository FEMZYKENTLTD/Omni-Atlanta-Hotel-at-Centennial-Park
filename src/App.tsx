import { Route, Routes, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { HomePage } from '@/pages/HomePage'
import { AccommodationsPage } from '@/pages/AccommodationsPage'
import { DiningPage } from '@/pages/DiningPage'
import { MeetingsPage } from '@/pages/MeetingsPage'
import { WeddingsPage } from '@/pages/WeddingsPage'
import { LocationPage } from '@/pages/LocationPage'
import { AboutPage } from '@/pages/AboutPage'
import { ContactPage } from '@/pages/ContactPage'
import { SourcesPage } from '@/pages/SourcesPage'
import { AccessibilityPage } from '@/pages/AccessibilityPage'
import { NotFoundPage } from '@/pages/NotFoundPage'

function ScrollRestoration() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname])

  return null
}

export default function App() {
  return (
    <div className="flex min-h-svh flex-col bg-stone-50">
      <ScrollRestoration />
      <Header />
      <main id="main" className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/accommodations" element={<AccommodationsPage />} />
          <Route path="/dining" element={<DiningPage />} />
          <Route path="/meetings" element={<MeetingsPage />} />
          <Route path="/weddings" element={<WeddingsPage />} />
          <Route path="/location" element={<LocationPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/sources" element={<SourcesPage />} />
          <Route path="/accessibility" element={<AccessibilityPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
