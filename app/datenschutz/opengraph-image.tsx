import { createSocialImage } from '@/lib/social-image'
import { socialImage } from '@/lib/social-metadata'

export const dynamic = 'force-static'
export const alt = socialImage('privacy').alt
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function Image() {
  return createSocialImage('privacy')
}
