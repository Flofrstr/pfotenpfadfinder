import type { ReactNode } from 'react'
import { AboutSection } from '@/components/about-section'
import { ContactSection } from '@/components/contact-section'
import { QualificationsSection } from '@/components/qualifications-section'
import { TrailBadge } from '@/components/trail-badge'
import { GallerySection } from '@/components/gallery-section'
import { OfferSection } from '@/components/offer-section'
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
    <main id="main-content" tabIndex={-1} className="relative overflow-x-clip">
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
      <AboutSection />
      <OfferSection />
      <QualificationsSection />
      <GallerySection
        cover={albumCover}
        badge={
          <TrailBadge
            type="camera"
            className="top-0 left-0 z-10 w-[clamp(2.5rem,7vw,5rem)] -translate-x-[40%] -translate-y-[73%] -rotate-12"
          />
        }
      />
      <TestimonialsSection />
      <ContactSection />
    </main>
  )
}
