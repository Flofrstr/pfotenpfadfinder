import type { ReactNode } from 'react'
import { AboutSection } from '@/components/about-section'
import { ContactSection } from '@/components/contact-section'
import { CaneCorso } from '@/components/dog-illustrations'
import { GallerySection } from '@/components/gallery-section'
import { OfferSection } from '@/components/offer-section'
import { QualificationsSection } from '@/components/qualifications-section'
import { ScrollProgress } from '@/components/scroll-progress'
import { TestimonialsSection } from '@/components/testimonials-section'
import {
  LOCAL_BUSINESS_STRUCTURED_DATA,
  serializeStructuredData,
  WEBSITE_STRUCTURED_DATA,
} from '@/lib/structured-data'

interface HomeContentProps {
  hero: ReactNode
  albumCover?: ReactNode
}
export function HomeContent({ hero, albumCover }: HomeContentProps) {
  return (
    <main id="main-content" tabIndex={-1} className="relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeStructuredData(LOCAL_BUSINESS_STRUCTURED_DATA),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeStructuredData(WEBSITE_STRUCTURED_DATA),
        }}
      />
      <ScrollProgress />
      {hero}
      <OfferSection />
      <AboutSection />
      <QualificationsSection />
      <GallerySection cover={albumCover} mascot={<CaneCorso className="w-full" />} />
      <TestimonialsSection />
      <ContactSection />
    </main>
  )
}
