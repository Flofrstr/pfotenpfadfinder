import type { MetadataRoute } from 'next'
import { isDeployPreview } from '@/lib/deploy-preview'
import { SITE_DATA } from '@/lib/site-data'

export default function robots(): MetadataRoute.Robots {
  if (isDeployPreview) return { rules: { userAgent: '*', disallow: '/' } }

  return {
    rules: [
      {
        userAgent: ['OAI-SearchBot', 'ChatGPT-User', 'Claude-SearchBot', 'Claude-User'],
        allow: '/',
      },
      {
        userAgent: ['GPTBot', 'ClaudeBot', 'Google-Extended', 'CCBot'],
        disallow: '/',
      },
      {
        userAgent: '*',
        allow: '/',
      },
    ],
    sitemap: `${SITE_DATA.url}/sitemap.xml`,
    host: SITE_DATA.url,
  }
}
