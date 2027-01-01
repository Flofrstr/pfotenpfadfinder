import type { Metadata } from 'next'
import { PanoramaHero } from '@/components/panorama-hero'
import { HomeContent } from '@/components/home-content'
import { pageRobots } from '@/lib/deploy-preview'
import { SITE_DATA } from '@/lib/site-data'
import { socialImage } from '@/lib/social-metadata'

const title = 'Hundebetreuung und Maulkorbberatung in Gevelsberg | Pfotenpfadfinder'
const description =
  'Michelle betreut bis zu drei Hunde bei sich zu Hause und passt Maulkörbe individuell an. Auch für Hundehalter aus Schwelm, Ennepetal und Haßlinghausen.'
const images = [socialImage('home')]

export const metadata: Metadata = {
  title: {
    absolute: title,
  },
  description,
  alternates: {
    canonical: SITE_DATA.url,
  },
  robots: {
    ...pageRobots,
    googleBot: {
      ...pageRobots,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'de_DE',
    url: SITE_DATA.url,
    siteName: SITE_DATA.name,
    title,
    description,
    images,
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images,
  },
}

export default function Home() {
  return <HomeContent hero={<PanoramaHero />} />
}
