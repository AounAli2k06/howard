import type { Metadata } from 'next'
import { HeroSection } from '@/components/sections/HeroSection'
import { StatsSection } from '@/components/sections/StatsSection'
import { ServicesSection } from '@/components/sections/ServicesSection'
import { GalleryPreview } from '@/components/sections/GalleryPreview'
import { AboutSection } from '@/components/sections/AboutSection'
import { PackagesSection } from '@/components/sections/PackagesSection'
import { TestimonialsSection } from '@/components/sections/TestimonialsSection'
import { InstagramSection } from '@/components/sections/InstagramSection'
import { CtaBanner } from '@/components/sections/CtaBanner'

export const metadata: Metadata = {
  title: 'Best Wedding Photographer in New York City | Howard Beach Studios',
  description:
    'Howard Beach Studios — 15+ years of NYC wedding photography & cinematography. Serving Queens, Brooklyn, Long Island, Bronx, Staten Island & Manhattan. 4.9 stars, 54 reviews.',
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <ServicesSection />
      <GalleryPreview />
      <AboutSection />
      <PackagesSection />
      <TestimonialsSection />
      <InstagramSection />
      <CtaBanner />
    </>
  )
}
