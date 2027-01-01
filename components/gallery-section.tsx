'use client'

import { PageSection } from '@/components/page-section'
import { Button } from '@/components/ui/button'
import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { ResponsiveImage } from '@/components/responsive-image'
import { ArrowLeft, ArrowRight, Images, LoaderCircle } from 'lucide-react'
import { usePhotoSwipe, usePhotoViewer } from '@/components/photo-viewer'
import { cn } from '@/lib/utils'
import { Daisy } from '@/components/trail-art'
import { moments, type AlbumPhoto } from '@/lib/album-photos'
import { canPrefetchPhotos } from '@/lib/photo-loading'

// A sheet holds 12 prints, or 9 with a second full-size print. Avoid a half-empty last sheet.
const pages: { start: number; photos: AlbumPhoto[] }[] = []
for (let start = 0; start < moments.length;) {
  const size = moments.length - start === 18 ? 9 : 12
  pages.push({ start, photos: moments.slice(start, start + size) })
  start += size
}
const angles = [
  '-rotate-2',
  'rotate-1',
  '-rotate-1',
  'rotate-3',
  'rotate-1',
  '-rotate-2',
  'rotate-2',
  '-rotate-3',
  'rotate-1',
  '-rotate-1',
  'rotate-2',
  '-rotate-2',
]

interface GalleryProps {
  badge: ReactNode
  cover?: ReactNode
}

interface SheetProps {
  photos: AlbumPhoto[]
  active: boolean
  requested: boolean
  onReady: () => void
  onOpen: (index: number) => void
}

// Next calls onLoad after decoding. Reveal the actual responsive images together
// so the counter, open buttons and photos all change in the same frame.
function AlbumSheet({ photos, active, requested, onReady, onOpen }: SheetProps) {
  const settled = useRef(new Set<string>())
  const [failed, setFailed] = useState(() => new Set<string>())
  function finish(src: string) {
    if (settled.current.has(src)) return
    settled.current.add(src)
    if (settled.current.size === photos.length) onReady()
  }

  return (
    <div
      id={active ? 'album-photos' : undefined}
      aria-busy={active && !requested}
      aria-hidden={!active}
      inert={!active}
      className={cn(
        'grid grid-flow-dense auto-rows-fr grid-cols-3 gap-3 sm:gap-5 md:grid-cols-5 lg:gap-6',
        active ? 'relative' : 'pointer-events-none absolute inset-0 opacity-0',
      )}
    >
      {photos.map(({ image, alt, position }, i) => {
        const { src } = image
        // A second 2×2 print fills the three spare cells on a nine-photo sheet.
        const secondFeature = photos.length === 9 && i === 6
        const featured = i === 2 || secondFeature
        return (
          <button
            key={src}
            type="button"
            onClick={() => onOpen(i)}
            aria-label={'Foto öffnen – ' + alt}
            aria-haspopup="dialog"
            className={cn(
              active && 'print',
              'relative w-full rounded-sm p-[clamp(.24rem,.55vw,.5rem)] hover:z-10 focus-visible:z-10 focus-visible:outline-foreground motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out motion-safe:active:scale-[.98] motion-safe:pointer-fine:hover:scale-[1.04] motion-safe:pointer-fine:hover:rotate-0 [&_img]:rounded-xs',
              angles[i],
              featured ? 'col-span-2 row-span-2' : 'aspect-square',
              i === 2 && 'col-start-1 row-start-2 md:col-start-3 md:row-start-1',
              secondFeature && 'col-start-2 row-start-4 md:col-start-1 md:row-start-2',
            )}
          >
            <span className="relative block size-full bg-paper">
              {failed.has(src) ? (
                <span className="grid size-full place-items-center bg-grass text-fern">
                  <Images aria-hidden="true" />
                </span>
              ) : (
                <ResponsiveImage
                  data-photo={src}
                  fetchPriority={active || requested ? 'auto' : 'low'}
                  onLoad={() => finish(src)}
                  onError={() => {
                    setFailed(previous => new Set(previous).add(src))
                    finish(src)
                  }}
                  src={image}
                  placeholder="blur"
                  alt={alt}
                  fill
                  className={cn('object-cover', position)}
                  sizes={
                    featured
                      ? 'auto, (min-width:1600px) 500px, (min-width:1300px) 460px, (min-width:768px) 36vw, 60vw'
                      : 'auto, (min-width:1600px) 240px, (min-width:1300px) 216px, (min-width:768px) 18vw, 30vw'
                  }
                />
              )}
            </span>
            {featured && (
              <span
                className="tape tape-check pointer-events-none -top-[4%] left-[34%] h-[8%] w-[32%] rotate-3"
                aria-hidden="true"
              />
            )}
            {i === 7 && (
              <span
                className="tape pointer-events-none -top-[6%] -left-[8%] w-[44%] -rotate-[28deg]"
                aria-hidden="true"
              />
            )}
            {i === photos.length - 1 && (
              <Daisy className="pointer-events-none absolute -right-[8%] -bottom-[8%] w-[29%] rotate-12" />
            )}
          </button>
        )
      })}
    </div>
  )
}

export function GallerySection({ cover, badge }: GalleryProps) {
  const { open, viewer, sheets } = usePhotoViewer(moments)
  const pagination = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(false)
  const [{ page, target, ready }, setAlbum] = useState({
    page: 0,
    target: 0,
    ready: new Set<number>(),
  })

  useEffect(() => {
    const controls = pagination.current
    if (!controls || !canPrefetchPhotos() || !('IntersectionObserver' in window)) return undefined
    const observer = new IntersectionObserver(([entry]) => setNear(entry.isIntersecting), {
      rootMargin: '480px',
    })
    observer.observe(controls)
    return () => observer.disconnect()
  }, [])

  function turn(step: number) {
    setAlbum(state => {
      const next = (state.target + step + pages.length) % pages.length
      return { ...state, target: next, page: state.ready.has(next) ? next : state.page }
    })
  }

  function markReady(number: number) {
    setAlbum(state => ({
      ...state,
      ready: new Set(state.ready).add(number),
      page: state.target === number ? number : state.page,
    }))
  }

  const pageSwipe = usePhotoSwipe(turn)
  return (
    <PageSection
      id="einblicke"
      headingId="gallery-title"
      title={
        <>
          Aus meinem <span>Fotoalbum</span>
        </>
      }
      intro="Solche kleinen Momente teile ich gerne per WhatsApp mit dir. So bist du auch aus der Ferne ein bisschen mit dabei."
    >
      {cover && <div className="relative mx-auto mb-(--heading-gap) w-[86%] max-w-xl">{cover}</div>}
      <div ref={sheets} {...pageSwipe} className="relative touch-pan-y touch-pinch-zoom">
        {badge}
        {pages.map(({ photos, start }, number) => {
          const active = page === number
          const requested = target === number
          const preload =
            near && page === target && ready.has(page) && number === (page + 1) % pages.length
          if (!active && !requested && !ready.has(number) && !preload) return null
          return (
            <AlbumSheet
              key={photos[0].image.src}
              photos={photos}
              active={active}
              requested={requested}
              onReady={() => markReady(number)}
              onOpen={i => open(start + i)}
            />
          )
        })}
      </div>

      <div
        ref={pagination}
        className="mt-(--block-gap) flex flex-wrap items-center justify-center gap-x-10 gap-y-4"
      >
        <div className="flex items-center gap-4">
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="text-lg"
            aria-controls="album-photos"
            aria-label="Vorherige Albumseite"
            onClick={() => turn(-1)}
          >
            <ArrowLeft aria-hidden="true" />
          </Button>
          <span
            className="relative text-base font-semibold tabular-nums"
            aria-live="polite"
            aria-atomic="true"
          >
            <span className="sr-only">Albumseite </span>
            {page + 1} / {pages.length}
            {page !== target && (
              <span className="absolute inset-x-0 bottom-full grid place-items-center text-fern">
                <LoaderCircle aria-hidden="true" className="size-4 motion-safe:animate-spin" />
                <span className="sr-only">Seite {target + 1} wird geladen</span>
              </span>
            )}
          </span>
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="text-lg"
            aria-controls="album-photos"
            aria-label="Nächste Albumseite"
            onClick={() => turn(1)}
          >
            <ArrowRight aria-hidden="true" />
          </Button>
        </div>
        <button
          className="text-link"
          type="button"
          aria-haspopup="dialog"
          onClick={() => open(pages[page].start)}
        >
          Alle {moments.length} Fotos ansehen <Images className="size-5" aria-hidden="true" />
        </button>
      </div>
      {viewer}
    </PageSection>
  )
}
