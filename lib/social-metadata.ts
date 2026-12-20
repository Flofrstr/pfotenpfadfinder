import { isDeployPreview } from '@/lib/deploy-preview'
import { SITE_DATA } from '@/lib/site-data'

// Keep preview cards on the same deployment, without changing production canonicals.
const origin = (isDeployPreview && process.env.DEPLOY_PRIME_URL) || SITE_DATA.url

const cards = {
  home: {
    path: '',
    alt: 'Pfotenpfadfinder – Hundebetreuung und Maulkorbberatung in Gevelsberg und Umgebung',
  },
  muzzle: { path: '/maulkorbberatung', alt: 'Maulkorbberatung – Pfotenpfadfinder in Gevelsberg' },
  imprint: { path: '/impressum', alt: 'Impressum – Pfotenpfadfinder' },
  privacy: { path: '/datenschutz', alt: 'Datenschutzerklärung – Pfotenpfadfinder' },
}

export type SocialCard = keyof typeof cards

export function socialImage(card: SocialCard) {
  const { path, alt } = cards[card]
  const version = card === 'home' || card === 'muzzle' ? '20261219-4' : '20261219-2'
  const url = new URL(path + '/opengraph-image?v=' + version, origin)
  return { url: url.href, width: 1200, height: 630, alt }
}
