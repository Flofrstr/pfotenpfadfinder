'use client'

import { Button } from '@/components/ui/button'
import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import Image from 'next/image'
import { ArrowLeft, ArrowRight, Images, LoaderCircle } from 'lucide-react'
import { usePhotoSwipe, usePhotoViewer } from '@/components/photo-viewer'
import { cn } from '@/lib/utils'
import { moments, type AlbumPhoto } from '@/lib/album-photos'
import { canPrefetchPhotos } from '@/lib/photo-loading'

// Each column fills 20 tracks on phones or 12 on larger screens.
const mosaic = [
  'row-span-6',
  'row-span-4 sm:row-span-3',
  'row-span-6 sm:row-span-5',
  'row-span-5',
  'row-span-4 sm:row-span-3',
  'row-span-5 sm:row-span-6',
  'row-span-6 sm:row-span-4',
  'row-span-4',
]
const compactMosaic = [
  'row-span-5',
  'row-span-4 sm:row-span-3',
  'row-span-4',
  'row-span-5',
  'row-span-4 sm:row-span-3',
  'row-span-5 sm:row-span-3',
  'row-span-4 sm:row-span-5',
  'row-span-5 sm:row-span-4',
  'row-span-4',
]

// Distribute the extra photos over the final pages instead of leaving a nearly empty one.
const pages: { start: number; photos: AlbumPhoto[] }[] = []
const pageCount = Math.max(1, Math.floor(moments.length / mosaic.length))
for (let start = 0; start < moments.length;) {
  const size = Math.floor((moments.length - start) / (pageCount - pages.length))
  pages.push({ start, photos: moments.slice(start, start + size) })
  start += size
}

interface GalleryProps {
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
  const layout = photos.length === compactMosaic.length ? compactMosaic : mosaic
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
        'grid aspect-[41/100] w-full grid-cols-2 grid-rows-20 gap-[clamp(.75rem,3vw,1.1rem)] sm:aspect-[101/100] sm:grid-cols-3 sm:grid-rows-12 sm:gap-[clamp(1rem,1.9vw,1.6rem)]',
        active ? 'relative' : 'pointer-events-none absolute inset-0 opacity-0',
      )}
    >
      {photos.map(({ image, alt, position }, i) => {
        const { src } = image
        return (
          <button
            key={src}
            type="button"
            onClick={() => onOpen(i)}
            aria-label={'Foto öffnen – ' + alt}
            aria-haspopup="dialog"
            className={cn(
              'relative size-full min-h-0 min-w-0 cursor-zoom-in overflow-hidden rounded-md bg-grass focus-visible:outline-foreground sm:rounded-lg',
              layout[i],
            )}
          >
            {failed.has(src) ? (
              <span className="grid size-full place-items-center bg-grass text-fern">
                <Images aria-hidden="true" />
              </span>
            ) : (
              <Image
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
                className={cn(
                  'object-cover motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out motion-safe:pointer-fine:hover:scale-[1.03]',
                  position,
                )}
                sizes="auto, (min-width:1120px) 317px, (min-width:640px) 29vw, 43vw"
              />
            )}
          </button>
        )
      })}
    </div>
  )
}

export function GallerySection({ cover }: GalleryProps) {
  const { open, viewer, sheets } = usePhotoViewer(moments)
  const [approaching, setApproaching] = useState(false)
  const pagination = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(false)
  const [{ page, target, ready }, setAlbum] = useState({
    page: 0,
    target: 0,
    ready: new Set<number>(),
  })

  // Native lazy loading may fetch every tile several screens before the album.
  useEffect(() => {
    const grid = sheets.current
    if (!grid || !('IntersectionObserver' in window)) {
      setApproaching(true)
      return undefined
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setApproaching(true)
        observer.disconnect()
      },
      { rootMargin: '850px 0px' },
    )
    observer.observe(grid)
    return () => observer.disconnect()
  }, [sheets])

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
    <section
      id="einblicke"
      className="overflow-clip py-16 md:py-24"
      aria-labelledby="gallery-title"
    >
      <div className="container text-center">
        <div
          className={cn(
            'mx-auto max-w-6xl',
            cover && 'grid items-center gap-8 md:grid-cols-[.8fr_1.2fr]',
          )}
        >
          <div>
            <h2
              className={cn('section-title text-balance', cover && 'md:text-[min(4.25vw,3.65rem)]')}
              id="gallery-title"
            >
              Aus meinem <span className="text-fern">Fotoalbum</span>
            </h2>
            <p className="copy mx-auto mt-4 max-w-[38rem] text-pretty">
              Solche kleinen Momente schicke ich dir gerne zwischendurch per WhatsApp. So siehst du,
              wie es deinem Hund bei uns geht.
            </p>
          </div>
          {cover && <div className="relative mx-auto w-[86%] md:w-full">{cover}</div>}
        </div>

        <div
          ref={sheets}
          {...pageSwipe}
          className={cn(
            'relative mx-auto mt-8 max-w-[62rem] touch-pan-y touch-pinch-zoom sm:mt-12',
            !approaching && '[@media(scripting:enabled)]:[&_img]:hidden',
          )}
        >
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
          className="mt-9 flex flex-wrap items-center justify-center gap-x-10 gap-y-3 sm:mt-12"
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
              className="relative font-note text-2xl font-bold tabular-nums"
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
      </div>
      {viewer}
    </section>
  )
}
