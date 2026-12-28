import type { MetadataRoute } from 'next'
import { SITE_DATA } from '@/lib/site-data'

const HOME_IMAGE_PATHS = [
  '/album/links.jpeg',
  '/album/rechts.jpeg',
  '/pfoten/wiese.webp',
  '/pfoten/maulkorb.webp',
  '/pfoten/schlappohren.webp',
  '/pfoten/wald.webp',
  '/pfoten/tag.webp',
  '/ueber_mich_michelle-plus-hunde.jpeg',
  '/Wilma.jpeg',
  '/Pino.jpeg',
  '/Filou.jpeg',
  '/Bea_u._Günni.jpeg',
  '/Orca.jpeg',
  '/Fiebi.jpeg',
  '/Frieda.jpeg',
] as const

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_DATA.url,
      lastModified: '2026-12-28',
      images: HOME_IMAGE_PATHS.map(path => new URL(path, SITE_DATA.url).href),
    },
    {
      url: `${SITE_DATA.url}/hundebetreuung`,
      lastModified: '2026-12-27',
      images: [`${SITE_DATA.url}/pfoten/sofa.webp`, `${SITE_DATA.url}/pfoten/urlaub.webp`],
    },
    {
      url: `${SITE_DATA.url}/maulkorbberatung`,
      lastModified: '2026-12-19',
    },
    {
      url: `${SITE_DATA.url}/impressum`,
      lastModified: '2026-12-19',
    },
    {
      url: `${SITE_DATA.url}/datenschutz`,
      lastModified: '2026-12-19',
    },
    { url: `${SITE_DATA.url}/agb`, lastModified: '2026-12-20' },
  ]
}
