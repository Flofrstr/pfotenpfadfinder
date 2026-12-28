import { ResponsiveImage } from '@/components/responsive-image'
import left from '@/public/album/links.jpeg'
import right from '@/public/album/rechts.jpeg'

const halves = [
  { src: '/album/links.jpeg', blurDataURL: left.blurDataURL },
  { src: '/album/rechts.jpeg', blurDataURL: right.blurDataURL },
]
const panoramaSizes = '50vw'
const halfProps = {
  width: 1638,
  height: 2048,
  placeholder: 'blur',
  className: 'h-full w-1/2 shrink-0',
  loading: 'eager',
} as const

export function CollagePhoto({ eager = false }: { eager?: boolean }) {
  return halves.map(({ src, blurDataURL }) => (
    <ResponsiveImage
      {...halfProps}
      key={src}
      src={src}
      blurDataURL={blurDataURL}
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
      {halves.map(({ src, blurDataURL }) => (
        <ResponsiveImage
          key={src}
          {...halfProps}
          src={src}
          blurDataURL={blurDataURL}
          alt=""
          sizes={panoramaSizes}
          fetchPriority="high"
        />
      ))}
    </div>
  )
}
