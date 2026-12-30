import { isDeployPreview } from '@/lib/deploy-preview'
import { MUZZLE_PRICING, SITE_DATA } from '@/lib/site-data'

// Keep preview cards on the same deployment, without changing production canonicals.
const origin = (isDeployPreview && process.env.DEPLOY_PRIME_URL) || SITE_DATA.url
const version = '20261230-1'

const cards = {
  home: {
    path: '',
    alt: 'Pfotenpfadfinder in Gevelsberg – Der familiäre Wohlfühlort für deinen Hund. Hundebetreuung und Maulkorbberatung.',
  },
  care: {
    path: '/hundebetreuung',
    alt: 'Hundebetreuung für den Tag oder über Nacht – Pfotenpfadfinder in Gevelsberg',
  },
  muzzle: {
    path: '/maulkorbberatung',
    alt: `Maulkorbberatung ab ${MUZZLE_PRICING.consultation} € bei Pfotenpfadfinder in Gevelsberg – ein Hund mit Drahtmaulkorb.`,
  },
  imprint: { path: '/impressum', alt: `Impressum von Pfotenpfadfinder – ${SITE_DATA.owner}` },
  terms: {
    path: '/agb',
    alt: 'AGB für die Hundebetreuung – Pfotenpfadfinder',
  },
  privacy: {
    path: '/datenschutz',
    alt: 'Datenschutzerklärung – Pfotenpfadfinder',
  },
}

export type SocialCard = keyof typeof cards

export function socialImage(card: SocialCard) {
  const { path, alt } = cards[card]
  const url = new URL(path + '/opengraph-image?v=' + version, origin)
  return { url: url.href, width: 1200, height: 630, alt }
}
