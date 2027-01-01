import type { Metadata } from 'next'
import { ArrowDown } from 'lucide-react'
import { CareAvailability } from '@/components/care-availability'
import { CarePhotos } from '@/components/care-photos'
import { ContactSection } from '@/components/contact-section'
import { FAQSection } from '@/components/faq-section'
import { FeaturesHighlightSection } from '@/components/features-highlight-section'
import { ScrollProgress } from '@/components/scroll-progress'
import { ServiceIntro } from '@/components/service-intro'
import { ServicesSection } from '@/components/services-section'
import { Daisy } from '@/components/trail-art'
import { Button } from '@/components/ui/button'
import { pageRobots } from '@/lib/deploy-preview'
import { SITE_DATA } from '@/lib/site-data'
import { socialImage } from '@/lib/social-metadata'
import { FAQ_STRUCTURED_DATA, serializeStructuredData } from '@/lib/structured-data'

const title = 'Hundebetreuung in Gevelsberg | Pfotenpfadfinder'
const description =
  'Tagesbetreuung und Urlaubsbetreuung bei Michelle. Erfahre, wie wir uns kennenlernen, und berechne den Preis für den Aufenthalt deines Hundes.'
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
        badge="care"
        title="Hundebetreuung"
        artworkClassName="max-w-[31rem] @4xl/intro:max-w-[clamp(32rem,76svh,42rem)]"
        artwork={
          <figure className="mx-auto mt-3 w-[95%] @2xl/intro:mt-0 @2xl/intro:w-full">
            <div className="relative">
              <CarePhotos />
              <Daisy className="pointer-events-none absolute -right-[4%] -bottom-[4%] z-10 w-[12%] rotate-6" />
            </div>
            <figcaption className="mx-auto mt-5 max-w-[44ch] text-center text-sm leading-relaxed font-medium text-fern">
              Zusammen dösen, entspannen, die Natur erkunden oder einfach mal zocken.
            </figcaption>
          </figure>
        }
      >
        <p className="copy max-w-lg">
          Dein Hund wird Teil unseres Alltags und verbringt seine Zeit mit uns und maximal ein bis
          zwei weiteren Gasthunden. Gemeinsam erleben wir Spaziergänge, kleine Abenteuer und
          entspannte Stunden in familiärer Atmosphäre.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 min-[24rem]:mt-7 min-[24rem]:gap-y-3 lg:gap-x-6">
          <Button asChild size="lg" className="max-lg:px-3">
            <a href="#preise">
              Preise &amp; Preisrechner <ArrowDown aria-hidden="true" />
            </a>
          </Button>
          <a
            href="#kontakt"
            className="text-link max-lg:text-sm"
            aria-describedby="care-availability"
          >
            Anfragen
          </a>
        </div>
        <CareAvailability id="care-availability" className="mt-4 max-w-lg" />
      </ServiceIntro>
      <FeaturesHighlightSection />
      <ServicesSection />
      <FAQSection />
      <ContactSection />
    </main>
  )
}
