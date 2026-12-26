import Image from 'next/image'

const halves = ['/album/links.jpeg', '/album/rechts.jpeg']
const panoramaSizes = '50vw'
const halfProps = {
  width: 1638,
  height: 2048,
  className: 'h-full w-1/2 shrink-0',
  loading: 'eager',
} as const

// Cap each half at its original width and retain more detail in small renditions.
function avifSources(src: string) {
  const widths = [
    256,
    320,
    384,
    400,
    448,
    480,
    640,
    750,
    828,
    960,
    1080,
    1200,
    1440,
    halfProps.width,
  ]
  return widths
    .map(width => {
      const quality = width <= 640 ? 65 : 60
      return `/.netlify/images?url=${encodeURIComponent(src)}&w=${width}&fm=avif&q=${quality} ${width}w`
    })
    .join(', ')
}

export function CollagePhoto({ eager = false }: { eager?: boolean }) {
  return halves.map(src => (
    <Image
      {...halfProps}
      key={src}
      src={src}
      alt=""
      loading={eager ? 'eager' : 'lazy'}
      sizes="(max-width: 1024px) 50vw, (max-width: 1600px) 28vw, 448px"
    />
  ))
}

export function PanoramaArt() {
  return (
    <div
      role="img"
      aria-label="Michelle sitzt mit vier Hunden im Wald, umrahmt von einer Collage aus Hundeporträts."
      className="panorama-photo pointer-events-none relative flex aspect-[1638/1024] w-full bg-meadow select-none"
    >
      {halves.map(src => (
        <picture key={src} className="contents">
          {process.env.NETLIFY === 'true' && (
            <source type="image/avif" srcSet={avifSources(src)} sizes={panoramaSizes} />
          )}
          <Image {...halfProps} src={src} alt="" sizes={panoramaSizes} fetchPriority="high" />
        </picture>
      ))}
    </div>
  )
}
