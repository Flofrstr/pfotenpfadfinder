import type { Metadata } from 'next'
import { ArrowDown } from 'lucide-react'
import { CarePhotos } from '@/components/care-photos'
import { ContactSection } from '@/components/contact-section'
import { FAQSection } from '@/components/faq-section'
import { FeaturesHighlightSection } from '@/components/features-highlight-section'
import { ScrollProgress } from '@/components/scroll-progress'
import { ServiceIntro } from '@/components/service-intro'
import { ServicesSection } from '@/components/services-section'
import { Button } from '@/components/ui/button'
import { pageRobots } from '@/lib/deploy-preview'
import { SITE_DATA } from '@/lib/site-data'
import { socialImage } from '@/lib/social-metadata'
import { FAQ_STRUCTURED_DATA, serializeStructuredData } from '@/lib/structured-data'

const title = 'Hundebetreuung | Pfotenpfadfinder'
const description =
  'Tagesbetreuung und Urlaubsbetreuung bei Michelle in Gevelsberg. Erfahre, wie wir uns kennenlernen, und berechne den Preis für den Aufenthalt deines Hundes.'
const url = SITE_DATA.url + '/hundebetreuung'
const images = [socialImage('care')]

export const metadata: Metadata = {
  robots: pageRobots,
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  openGraph: {
    title,
    description,
    url,
    siteName: SITE_DATA.name,
    locale: 'de_DE',
    type: 'website',
    images,
  },
  twitter: { card: 'summary_large_image', title, description, images },
}

export default function Hundebetreuung() {
  return (
    <main id="main-content" tabIndex={-1} className="overflow-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeStructuredData(FAQ_STRUCTURED_DATA) }}
      />
      <ScrollProgress />
      <ServiceIntro
        title="Hunde"
        accent="betreuung"
        artworkClassName="max-w-[31rem]"
        artwork={
          <figure className="mx-auto mt-3 w-[95%] md:mt-0">
            <CarePhotos />
            <figcaption className="mx-auto mt-5 max-w-[38ch] text-center text-sm leading-relaxed font-medium text-foreground/80">
              Zusammen dösen, die Natur erkunden oder einfach mal toben.
            </figcaption>
          </figure>
        }
      >
        <p className="copy max-w-lg">
          Dein Hund ist bei mir zu Hause Teil der Familie, ob für einen Tag oder über Nacht. Bei
          einer gemeinsamen Gassirunde lernen wir uns vorab in Ruhe kennen.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 md:gap-x-6">
          <Button asChild size="lg" variant="sunshine">
            <a href="#preise">
              Preise &amp; Preisrechner <ArrowDown aria-hidden="true" />
            </a>
          </Button>
          <a href="#kontakt" className="text-link">
            Anfragen
          </a>
        </div>
      </ServiceIntro>
      <FeaturesHighlightSection />
      <ServicesSection />
      <FAQSection />
      <ContactSection />
    </main>
  )
}
