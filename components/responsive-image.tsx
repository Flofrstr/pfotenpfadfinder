import Image, { type ImageProps } from 'next/image'

interface PhotoSource {
  revision: string
  sizes: number[]
}

const sources: Record<string, PhotoSource> = JSON.parse(process.env.PHOTO_SOURCES ?? '{}')

// Keep Next's blur placeholders, decoding callbacks and fallback image. The browser
// selects a single static AVIF in production, without waiting for a CDN resize.
export function ResponsiveImage({ src, sizes, alt, ...props }: ImageProps) {
  const url = typeof src === 'string' ? src : 'default' in src ? src.default.src : src.src
  const file = decodeURIComponent(url.slice(url.lastIndexOf('/') + 1))
  const name = file.replace(url.startsWith('/_next/static/') ? /\.[^.]+\.[^.]+$/ : /\.[^.]+$/, '')
  const source = sources[name]
  const fallback = <Image {...props} alt={alt} sizes={sizes} src={src} />
  if (!source) return fallback
  const filename = encodeURIComponent(name) + '.' + source.revision + '.avif'
  const srcSet = source.sizes
    .map(width => '/bilder/' + width + '-' + filename + ' ' + width + 'w')
    .join(', ')
  return (
    <picture className="contents">
      <source type="image/avif" srcSet={srcSet} sizes={sizes} />
      {fallback}
    </picture>
  )
}
