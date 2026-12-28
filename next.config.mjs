import path from 'node:path'
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const projectRoot = path.dirname(fileURLToPath(import.meta.url))

// Netlify applies netlify.toml to static assets. Next must also send the
// same policies on responses handled by the framework runtime.
const preview = process.env.NEXT_PUBLIC_DEPLOY_PREVIEW === 'true'
const production = process.env.NODE_ENV === 'production'
const photoSources = path.join(projectRoot, 'build/photo-sources.json')

// Static Next.js pages use inline bootstrap scripts. Keep the Netlify toolbar
// confined to previews. Local development also needs the HMR connection.
const csp = [
  "base-uri 'none'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "form-action 'self'",
  "script-src-attr 'none'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "media-src 'self' blob:",
  ...(production
    ? [
        "default-src 'self'",
        "style-src 'self' 'unsafe-inline'",
        "script-src 'self' 'unsafe-inline'" + (preview ? ' https://app.netlify.com' : ''),
        "connect-src 'self'",
        preview ? 'frame-src https://app.netlify.com' : "frame-src 'none'",
      ]
    : []),
].join('; ')
const policies = [
  {
    key: 'Content-Security-Policy',
    value: csp,
  },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
  },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
]

/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    PHOTO_SOURCES:
      production && existsSync(photoSources) ? readFileSync(photoSources, 'utf8') : '{}',
  },
  poweredByHeader: false,
  devIndicators: false,
  async redirects() {
    return [
      { source: '/preise', destination: '/#angebot', permanent: false },
      { source: '/geschichte', destination: '/#geschichte', permanent: false },
      { source: '/qualifikationen', destination: '/#qualifikationen', permanent: false },
    ]
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: preview
          ? [...policies, { key: 'X-Robots-Tag', value: 'noindex, nofollow' }]
          : policies,
      },
    ]
  },
  outputFileTracingRoot: projectRoot,
  turbopack: {
    root: projectRoot,
  },
  images: {
    formats: ['image/webp'],
    maximumRedirects: 0,
    localPatterns: [
      '/*.jpeg',
      '/pfotenpfadfinder.jpg',
      '/album/*.jpeg',
      '/pfoten/*.webp',
      '/messanleitung/*.png',
    ].map(pathname => ({ pathname, search: '' })),
    imageSizes: [32, 48, 64, 96, 128, 160, 192, 208, 256, 288, 320, 384, 400, 448],
    deviceSizes: [480, 640, 750, 828, 960, 1080, 1200, 1440, 1920, 2048, 3840],
    qualities: [50, 75, 90],
  },
}

export default nextConfig
