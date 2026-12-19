import path from 'node:path'
import { fileURLToPath } from 'node:url'

const projectRoot = path.dirname(fileURLToPath(import.meta.url))

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  async headers() {
    if (process.env.NEXT_PUBLIC_DEPLOY_PREVIEW !== 'true') return []
    return [
      {
        source: '/:path*',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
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
