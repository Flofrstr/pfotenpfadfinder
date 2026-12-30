import { SectionWave } from '@/components/page-section'
import { ResponsiveImage } from '@/components/responsive-image'
import panorama from '@/public/album/panorama.webp'
import left from '@/public/album/links.jpeg'
import right from '@/public/album/rechts.jpeg'

const halves = [
  { src: '/album/links.jpeg', blurDataURL: left.blurDataURL },
  { src: '/album/rechts.jpeg', blurDataURL: right.blurDataURL },
]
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

// Use the tiny embedded preview directly. Blurring an SVG at full viewport size
// would delay the first paint of the entire hero on large screens.
function isPreview(url?: string): url is `data:image/${string}` {
  return url?.startsWith('data:image/') ?? false
}

export function PanoramaArt() {
  return (
    <div className="panorama-photo">
      <ResponsiveImage
        src={panorama}
        alt="Michelle sitzt mit vier Hunden im Wald, umrahmt von einer Collage aus Hundeporträts."
        loading="eager"
        fetchPriority="high"
        placeholder={isPreview(panorama.blurDataURL) ? panorama.blurDataURL : 'empty'}
        sizes="(max-width: 600px) and (min-resolution: 3dppx) 67vw, 100vw"
        className="block h-auto w-full"
      />
      <SectionWave panorama />
    </div>
  )
}
