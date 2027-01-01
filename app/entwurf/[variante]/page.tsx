import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { HeroSection } from '@/components/hero-section'
import { DogCollage } from '@/components/dog-collage'
import { HomeContent } from '@/components/home-content'
import { PanoramaHero } from '@/components/panorama-hero'
import { AlbumCover, PortraitHero, ScrapbookHero } from '@/components/hero-variants'
import { variants } from '@/lib/hero-variants'

export const metadata: Metadata = {
  title: 'Hero-Vorschau',
  robots: { index: false, follow: false },
}

// Keep design comparisons in local development and review deploys only.
export const dynamicParams = false

export function generateStaticParams() {
  if (process.env.CONTEXT === 'production') return []
  return variants.map(({ id }) => ({ variante: id }))
}

export default async function Preview({ params }: { params: Promise<{ variante: string }> }) {
  const { variante } = await params
  switch (variante) {
    case '0':
      return <HomeContent hero={<HeroSection />} albumCover={<DogCollage />} />
    case '1':
      return <HomeContent hero={<PortraitHero />} albumCover={<AlbumCover />} />
    case '2':
      return <HomeContent hero={<PanoramaHero />} />
    case '3':
      return <HomeContent hero={<ScrapbookHero />} />
    default:
      return notFound()
  }
}
