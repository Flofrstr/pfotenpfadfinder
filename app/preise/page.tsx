import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowDown, ArrowLeft } from 'lucide-react'
import { MuzzlePriceSheet } from '@/components/muzzle-prices'
import { ServicesSection } from '@/components/services-section'
import { pageRobots } from '@/lib/deploy-preview'
import { SITE_DATA } from '@/lib/site-data'
import { socialImage } from '@/lib/social-metadata'

const title = 'Preise | Pfotenpfadfinder'
const description =
  'Vergleiche die Preise für Hundebetreuung und Maulkorbberatung in Gevelsberg. Berechne die Kosten für einen Tag oder den gesamten Aufenthalt deines Hundes.'
const url = SITE_DATA.url + '/preise'
const images = [socialImage('home')]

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

export default function Preise() {
  return (
    <main id="main-content" tabIndex={-1} className="overflow-clip">
      <div className="container">
        <div className="mx-auto max-w-xl md:max-w-6xl">
          <Link
            href="/#angebot"
            prefetch={false}
            className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline md:mt-4"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Zurück zu meinen Angeboten
          </Link>
          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2 pt-4 pb-6 md:pt-6 md:pb-9">
            <h1 id="price-title" className="section-title">
              Preise
            </h1>
            <div className="flex flex-wrap items-center gap-x-6 text-sm font-semibold text-fern md:text-base">
              <a className="text-link md:hidden" href="#preise-maulkorb">
                Maulkorbberatung <ArrowDown className="size-4" aria-hidden="true" />
              </a>
              <a className="text-link" href="#preisrechner">
                Gesamtpreis berechnen <ArrowDown className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
      <ServicesSection muzzlePrices={<MuzzlePriceSheet />} />
    </main>
  )
}
