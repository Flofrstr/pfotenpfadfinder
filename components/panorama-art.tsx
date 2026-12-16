import Image from 'next/image'

const left = '/album/links.jpeg'
const right = '/album/rechts.jpeg'

export function CollagePhoto({ panorama = false }: { panorama?: boolean }) {
  return (
    <>
      {[left, right].map(src => (
        <Image
          key={src}
          src={src}
          alt=""
          width={1638}
          height={2048}
          className="h-full w-1/2 shrink-0"
          sizes={panorama ? '50vw' : '(max-width: 1024px) 50vw, (max-width: 1600px) 28vw, 448px'}
          quality={90}
          loading="eager"
          fetchPriority={panorama ? 'high' : 'auto'}
        />
      ))}
    </>
  )
}

export function PanoramaArt() {
  return (
    <div
      role="img"
      aria-label="Michelle sitzt mit vier Hunden im Wald, umrahmt von einer Collage aus Hundeporträts."
      className="panorama-photo pointer-events-none relative flex aspect-[1638/1024] w-full select-none"
    >
      <CollagePhoto panorama />
    </div>
  )
}
