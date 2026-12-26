'use client'

import { Button } from '@/components/ui/button'
import { useEffect, useRef, useState } from 'react'
import type { ReactNode, TouchEvent } from 'react'
import Image from 'next/image'
import { ArrowLeft, ArrowRight, Images, LoaderCircle, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Daisy, HeartSketch } from '@/components/trail-art'
import { moments, type AlbumPhoto } from '@/lib/album-photos'
import { canPrefetchPhotos, prefetchPhoto } from '@/lib/photo-loading'

const printsPerPage = 12
const pages = Array.from({ length: Math.ceil(moments.length / printsPerPage) }, (_, i) =>
  moments.slice(i * printsPerPage, (i + 1) * printsPerPage),
)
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
  cover?: ReactNode
  mascot: ReactNode
}

function usePhotoSwipe(advance: (step: number) => void) {
  const start = useRef<{ x: number; y: number } | null>(null)
  return {
    onTouchStart(event: TouchEvent) {
      const { clientX, clientY } = event.touches[0]
      start.current = event.touches.length === 1 ? { x: clientX, y: clientY } : null
    },
    onTouchCancel() {
      start.current = null
    },
    onTouchEnd(event: TouchEvent) {
      if (!start.current) return
      const { clientX, clientY } = event.changedTouches[0]
      const dx = clientX - start.current.x
      const dy = clientY - start.current.y
      start.current = null
      if (Math.abs(dx) > Math.max(50, Math.abs(dy) * 1.5)) advance(dx < 0 ? 1 : -1)
    },
  }
}

interface SheetProps {
  photos: AlbumPhoto[]
  active: boolean
  requested: boolean
  onReady: () => void
  onOpen: (index: number) => void
  children: ReactNode
}

// Next calls onLoad after decoding. Reveal the actual responsive images together
// so the counter, open buttons and photos all change in the same frame.
function AlbumSheet({ photos, active, requested, onReady, onOpen, children }: SheetProps) {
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
        'grid grid-flow-dense auto-rows-fr grid-cols-3 gap-3 md:grid-cols-5 md:gap-4 lg:gap-5',
        active ? 'relative' : 'pointer-events-none absolute inset-0 opacity-0',
      )}
    >
      <div className="pointer-events-none absolute inset-x-0 bottom-full z-20 col-start-3 col-end-4 row-start-1 row-end-2 mx-auto w-[min(84%,6.5rem)] translate-y-[16%] rotate-3 md:col-start-5 md:col-end-6 lg:w-[72%]">
        {children}
      </div>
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
              'relative w-full p-[clamp(.24rem,.55vw,.5rem)] hover:z-10 focus-visible:z-10 focus-visible:outline-foreground motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out motion-safe:active:scale-[.98] motion-safe:pointer-fine:hover:scale-[1.04] motion-safe:pointer-fine:hover:rotate-0',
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
                  className={cn('object-cover', position)}
                  sizes={
                    featured
                      ? 'auto, (min-width:1300px) 460px, (min-width:768px) 36vw, 60vw'
                      : 'auto, (min-width:1300px) 216px, (min-width:768px) 18vw, 30vw'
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

export function GallerySection({ cover, mascot }: GalleryProps) {
  const sheets = useRef<HTMLDivElement>(null)
  const pagination = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(false)
  const [{ page, target, ready }, setAlbum] = useState({
    page: 0,
    target: 0,
    ready: new Set<number>(),
  })
  const start = page * printsPerPage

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

  const dialog = useRef<HTMLDialogElement>(null)
  const [selection, setSelection] = useState<{ index: number; preview?: string } | null>(null)
  const index = selection?.index ?? 0
  const current = moments[index]
  function open(i: number) {
    const thumb = sheets.current?.querySelector<HTMLImageElement>(
      `img[data-photo="${moments[i].image.src}"]`,
    )
    setSelection({ index: i, preview: thumb?.naturalWidth ? thumb.currentSrc : undefined })
    if (!dialog.current?.open) dialog.current?.showModal()
  }
  const move = (step: number) => open((index + step + moments.length) % moments.length)
  const pageSwipe = usePhotoSwipe(turn)
  const photoSwipe = usePhotoSwipe(move)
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
            <p className="eyebrow mb-4 justify-center">
              <Images aria-hidden="true" className="size-5" /> Einblicke
            </p>
            <h2
              className={cn('section-title text-balance', cover && 'md:text-[min(4.25vw,3.65rem)]')}
              id="gallery-title"
            >
              Aus meinem{' '}
              <span className="relative inline-block text-fern max-sm:mr-[.75em]">
                Fotoalbum
                <HeartSketch className="absolute -top-3 -right-[.73em] w-[.7em] rotate-12 text-berry" />
              </span>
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
            'relative mx-auto max-w-6xl touch-pan-y touch-pinch-zoom',
            cover ? 'mt-24 lg:mt-36' : 'mt-24 lg:mt-14',
          )}
        >
          {pages.map((photos, number) => {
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
                onOpen={i => open(number * printsPerPage + i)}
              >
                {active && mascot}
              </AlbumSheet>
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
            onClick={() => open(start)}
          >
            Alle {moments.length} Fotos ansehen <Images className="size-5" aria-hidden="true" />
          </button>
        </div>
      </div>
      <dialog
        ref={dialog}
        aria-label="Fotoalbum"
        onClose={() => setSelection(null)}
        onKeyDown={event => {
          if (event.key === 'ArrowRight') move(1)
          if (event.key === 'ArrowLeft') move(-1)
        }}
        className="fixed inset-0 m-auto max-h-none max-w-none bg-transparent p-0 text-paper backdrop:bg-ink/95"
      >
        <div className="flex h-dvh w-screen flex-col items-center gap-3 p-4">
          <div className="flex w-full max-w-5xl shrink-0 items-center justify-between gap-5">
            <p aria-live="polite" aria-atomic="true" className="text-sm font-bold tabular-nums">
              {index + 1} / {moments.length}
            </p>
            <Button
              type="button"
              aria-label="Fotoalbum schließen"
              onClick={() => dialog.current?.close()}
              variant="outline"
              size="icon"
              className="text-lg"
            >
              <X />
            </Button>
          </div>
          {selection && (
            <div
              className="relative min-h-0 w-full max-w-5xl flex-1 touch-pan-y touch-pinch-zoom"
              {...photoSwipe}
            >
              <Image
                key={current.image.src}
                src={current.image}
                alt={current.alt}
                fill
                unoptimized
                placeholder={selection.preview ? 'empty' : 'blur'}
                style={{
                  objectFit: 'contain',
                  backgroundImage: selection.preview ? `url("${selection.preview}")` : undefined,
                }}
                className="bg-contain bg-center bg-no-repeat"
                loading="eager"
                onLoad={() => prefetchPhoto(moments[(index + 1) % moments.length].image.src)}
              />
            </div>
          )}
          <div className="flex w-full shrink-0 items-center justify-center gap-8 pb-2">
            <Button
              variant="outline"
              size="icon"
              className="text-lg"
              aria-label="Vorheriges Foto"
              type="button"
              onClick={() => move(-1)}
            >
              <ArrowLeft />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="text-lg"
              aria-label="Nächstes Foto"
              type="button"
              onClick={() => move(1)}
            >
              <ArrowRight />
            </Button>
          </div>
        </div>
      </dialog>
    </section>
  )
}
