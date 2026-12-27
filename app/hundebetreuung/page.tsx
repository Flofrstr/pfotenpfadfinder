import type { Metadata } from 'next'
import Image from 'next/image'
import { ArrowDown } from 'lucide-react'
import { ScoutLogoDrawing } from '@/components/brand'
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
import sofa from '@/public/pfoten/sofa.webp'
import urlaub from '@/public/pfoten/urlaub.webp'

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

function CarePhotos() {
  return (
    <>
      <div className="print absolute top-[14%] left-[1%] aspect-[1.22] w-[79%] -rotate-6 p-[3%]">
        <div className="relative size-full">
          <Image
            src={sofa}
            alt="Zwei müde Hunde lassen die Nasen über die Kante des Hundebetts hängen"
            fill
            loading="eager"
            placeholder="blur"
            sizes="(max-width: 767px) 214px, 316px"
            className="object-cover object-[50%_55%]"
          />
        </div>
        <span className="tape" aria-hidden="true" />
        <SleepyDog className="absolute bottom-[93%] left-[3%] w-[67%] rotate-3" />
      </div>
      <div className="print absolute right-0 -bottom-[6%] aspect-[.98] w-[44%] rotate-[8deg] p-[2.4%]">
        <div className="relative size-full">
          <Image
            src={urlaub}
            alt="Ein Hund legt den Kopf auf ein Knie, ein zweiter ruht auf dem Sofa"
            fill
            loading="eager"
            placeholder="blur"
            sizes="(max-width: 767px) 120px, 176px"
            className="object-cover object-[50%_65%]"
          />
        </div>
        <Daisy className="absolute -top-[14%] -right-[13%] w-[33%] rotate-6" />
      </div>
    </>
  )
}

export default function Hundebetreuung() {
  return (
    <main id="main-content" tabIndex={-1} className="overflow-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeStructuredData(FAQ_STRUCTURED_DATA) }}
      />
      <ScrollProgress />
      <ServiceIntro title="Hunde" accent="betreuung" artwork={<CarePhotos />}>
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
