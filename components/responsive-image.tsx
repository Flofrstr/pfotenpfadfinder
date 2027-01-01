import Image, { type ImageProps } from 'next/image'
import { photoSource } from '@/lib/photo-loading'

// Keep Next's blur placeholders, decoding callbacks and fallback image. The browser
// selects a single static AVIF in production, without waiting for a CDN resize.
export function ResponsiveImage({
  src,
  sizes,
  alt,
  fullSize,
  ...props
}: ImageProps & { fullSize?: boolean }) {
  const url = typeof src === 'string' ? src : 'default' in src ? src.default.src : src.src
  const source = photoSource(url)
  const fallback = (
    <Image
      {...props}
      unoptimized={fullSize || props.unoptimized}
      alt={alt}
      sizes={sizes}
      src={src}
    />
  )
  if (!source) return fallback
  const srcSet = fullSize
    ? source.fullSrc
    : source.sizes
        .map(width => '/bilder/' + width + '-' + source.filename + ' ' + width + 'w')
        .join(', ')
  if (!srcSet) return fallback
  return (
    <picture className="contents">
      <source type="image/avif" srcSet={srcSet} sizes={sizes} />
      {fallback}
    </picture>
  )
}
