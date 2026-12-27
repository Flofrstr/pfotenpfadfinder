import { isDeployPreview } from '@/lib/deploy-preview'
import { SITE_DATA } from '@/lib/site-data'

// Keep preview cards on the same deployment, without changing production canonicals.
const origin = (isDeployPreview && process.env.DEPLOY_PRIME_URL) || SITE_DATA.url

const cards = {
  home: {
    version: '20261227-3',
    path: '',
    alt: 'Pfotenpfadfinder – Hundebetreuung und Maulkorbberatung in Gevelsberg und Umgebung',
  },
  care: {
    version: '20261227-1',
    path: '/hundebetreuung',
    alt: 'Hundebetreuung für den Tag oder über Nacht – Pfotenpfadfinder in Gevelsberg',
  },
  muzzle: {
    version: '20261227-1',
    path: '/maulkorbberatung',
    alt: 'Maulkorbberatung – Pfotenpfadfinder in Gevelsberg',
  },
  imprint: { version: '20261219-2', path: '/impressum', alt: 'Impressum – Pfotenpfadfinder' },
  terms: {
    version: '20261220-1',
    path: '/agb',
    alt: 'AGB für die Hundebetreuung – Pfotenpfadfinder',
  },
  privacy: {
    version: '20261219-2',
    path: '/datenschutz',
    alt: 'Datenschutzerklärung – Pfotenpfadfinder',
  },
}

export type SocialCard = keyof typeof cards

export function socialImage(card: SocialCard) {
  const { path, alt, version } = cards[card]
  const url = new URL(path + '/opengraph-image?v=' + version, origin)
  return { url: url.href, width: 1200, height: 630, alt }
}
