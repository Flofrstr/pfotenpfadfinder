import type { Metadata } from 'next'
import { PanoramaHero } from '@/components/hero-variants'
import { HomeContent } from '@/components/home-content'
import { pageRobots } from '@/lib/deploy-preview'
import { SITE_DATA } from '@/lib/site-data'

const title = 'Pfotenpfadfinder | Hundebetreuung Gevelsberg'
const description =
  'Hundebetreuung in Gevelsberg, Schwelm, Ennepetal und Hasslinghausen: Tagesbetreuung und Urlaubsbetreuung – liebevoll und zuverlässig.'
const socialImage = {
  url: '/opengraph-image?v=20261217',
  width: 1200,
  height: 630,
  alt: 'Pfotenpfadfinder – liebevolle Hundebetreuung in Gevelsberg',
}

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
    images: [socialImage],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [socialImage],
  },
}

export default function Home() {
  return <HomeContent hero={<PanoramaHero />} />
}
