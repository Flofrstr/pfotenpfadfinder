import type { Metadata } from 'next'
import { AvailabilityDialog } from '@/components/availability-dialog'
import { Scout } from '@/components/brand'
import { PanoramaHero } from '@/components/panorama-hero'
import { HomeContent } from '@/components/home-content'
import { pageRobots } from '@/lib/deploy-preview'
import { SITE_DATA } from '@/lib/site-data'
import { socialImage } from '@/lib/social-metadata'

const title = 'Pfotenpfadfinder | Hundebetreuung und Maulkorbberatung in Gevelsberg'
const description =
  'Hundebetreuung und Maulkorbberatung in Gevelsberg, Schwelm, Ennepetal und Hasslinghausen. Liebevolle Tagesbetreuung und Urlaubsbetreuung für deinen Hund.'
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
  return (
    <>
      <HomeContent hero={<PanoramaHero />} />
      <AvailabilityDialog mascot={<Scout className="relative mx-auto w-20 sm:w-24" />} />
    </>
  )
}
