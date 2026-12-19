import path from 'node:path'
import { fileURLToPath } from 'node:url'

const projectRoot = path.dirname(fileURLToPath(import.meta.url))

// Netlify applies netlify.toml to static assets. Next must also send the
// same policies on responses handled by the framework runtime.
const policies = [
  {
    key: 'Content-Security-Policy',
    value: "base-uri 'none'; object-src 'none'; frame-ancestors 'none'; form-action 'self'",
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
  poweredByHeader: false,
  devIndicators: false,
  async headers() {
    const preview = process.env.NEXT_PUBLIC_DEPLOY_PREVIEW === 'true'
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
    imageSizes: [32, 48, 64, 96, 128, 160, 192, 256, 320, 384],
    deviceSizes: [480, 640, 750, 828, 960, 1080, 1200, 1440, 1920, 2048, 3840],
    qualities: [50, 75, 90],
  },
}

export default nextConfig
