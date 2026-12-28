import type { Metadata } from 'next'
import { ArrowDown } from 'lucide-react'
import { ScoutLogoDrawing } from '@/components/brand'
import { CarePhotos } from '@/components/care-photos'
import { ContactSection } from '@/components/contact-section'
import { SleepyDog } from '@/components/dog-illustrations'
import { FAQSection } from '@/components/faq-section'
import { FeaturesHighlightSection } from '@/components/features-highlight-section'
import { ScoutGreeting } from '@/components/scout-greeting'
import { ScrollProgress } from '@/components/scroll-progress'
import { ServiceIntro } from '@/components/service-intro'
import { ServicesSection } from '@/components/services-section'
import { Daisy } from '@/components/trail-art'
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
          <figure className="relative mx-auto mt-3 w-[95%] pt-[11%] md:mt-0">
            <SleepyDog className="absolute top-0 left-[8%] z-10 w-[32%] -rotate-4" />
            <div className="relative">
              <CarePhotos />
              <Daisy className="pointer-events-none absolute -right-[4%] -bottom-[4%] z-10 w-[12%] rotate-6" />
            </div>
            <figcaption className="mx-auto mt-5 max-w-[33ch] text-center font-note text-2xl leading-tight font-bold text-fern">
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
      <ServicesSection
        mascot={
          <g data-puppy="" transform="translate(245 -1) scale(.96)" strokeWidth="2.45">
            <ScoutGreeting>
              <ScoutLogoDrawing />
            </ScoutGreeting>
          </g>
        }
      />
      <FAQSection />
      <ContactSection />
    </main>
  )
}
