import { MUZZLE_PRICING } from '@/lib/site-data'
import { createSocialImage } from '@/lib/social-image'
export const dynamic = 'force-static'
export const alt = 'Maulkorbberatung – Pfotenpfadfinder'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function Image() {
  return createSocialImage({
    heading: 'Maulkorb-\nberatung',
    description: `Individuelle Beratung für ${MUZZLE_PRICING.consultation} €`,
  })
}
