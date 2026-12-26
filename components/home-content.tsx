import { ScoutGreeting } from '@/components/scout-greeting'
import type { ReactNode } from 'react'
import { ScoutLogoDrawing } from '@/components/brand'
import { AboutSection } from '@/components/about-section'
import { ContactSection } from '@/components/contact-section'
import { CaneCorso } from '@/components/dog-illustrations'
import { FAQSection } from '@/components/faq-section'
import { FeaturesHighlightSection } from '@/components/features-highlight-section'
import { GallerySection } from '@/components/gallery-section'
import { MuzzleSection } from '@/components/muzzle-section'
import { QualificationsSection } from '@/components/qualifications-section'
import { ScrollProgress } from '@/components/scroll-progress'
import { ServicesSection } from '@/components/services-section'
import { TestimonialsSection } from '@/components/testimonials-section'
import {
  FAQ_STRUCTURED_DATA,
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeStructuredData(FAQ_STRUCTURED_DATA) }}
      />
      <ScrollProgress />
      {hero}
      <AboutSection />
      <QualificationsSection />
      <GallerySection cover={albumCover} mascot={<CaneCorso className="w-full" />} />
      <FeaturesHighlightSection />
      <MuzzleSection />
      <ServicesSection
        mascot={
          <g data-puppy="" transform="translate(245 -1) scale(.96)" strokeWidth="2.45">
            <ScoutGreeting>
              <ScoutLogoDrawing />
            </ScoutGreeting>
          </g>
        }
      />
      <TestimonialsSection />
      <FAQSection />
      <ContactSection />
    </main>
  )
}
