import type { MetadataRoute } from 'next'
import { SITE_DATA } from '@/lib/site-data'

const HOME_IMAGE_PATHS = [
  '/album/links.jpeg',
  '/album/rechts.jpeg',
  '/ueber_mich_michelle-plus-hunde.jpeg',
  '/pfoten/wiese.webp',
  '/pfoten/maulkorb.webp',
  '/pfoten/abendlicht.webp',
  '/pfoten/terrassenpaar.webp',
  '/pfoten/waldbach.webp',
  '/Wilma.jpeg',
  '/Pino.jpeg',
  '/Filou.jpeg',
  '/Bea_u._Günni.jpeg',
  '/Orca.jpeg',
  '/Fiebi.jpeg',
  '/Frieda.jpeg',
] as const

const CARE_IMAGES = ['pause', 'sonne', 'waldtrio', 'wiesenfreunde', 'wiesenlauf']

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_DATA.url,
      lastModified: '2026-12-28',
      images: HOME_IMAGE_PATHS.map(path => new URL(path, SITE_DATA.url).href),
    },
    {
      url: `${SITE_DATA.url}/hundebetreuung`,
      lastModified: '2026-12-28',
      images: CARE_IMAGES.map(name => `${SITE_DATA.url}/pfoten/${name}.webp`),
    },
    {
      url: `${SITE_DATA.url}/maulkorbberatung`,
      lastModified: '2026-12-28',
      images: [
        `${SITE_DATA.url}/album/drahtmaulkorb.jpg`,
        `${SITE_DATA.url}/pfoten/nasenpolster.webp`,
      ],
    },
    {
      url: `${SITE_DATA.url}/geschichte`,
      lastModified: '2026-12-28',
      images: [
        `${SITE_DATA.url}/ueber_mich_michelle-plus-hunde.jpeg`,
        `${SITE_DATA.url}/pfoten/michelle-waldweg.webp`,
        `${SITE_DATA.url}/pfoten/michelle-gassirunde.webp`,
      ],
    },
    { url: `${SITE_DATA.url}/qualifikationen`, lastModified: '2026-12-28' },
    { url: `${SITE_DATA.url}/preise`, lastModified: '2026-12-28' },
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
