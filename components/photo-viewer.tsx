'use client'

import { useRef, useState, type TouchEvent } from 'react'
import { ResponsiveImage } from '@/components/responsive-image'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { AlbumPhoto } from '@/lib/album-photos'
import { prefetchPhoto } from '@/lib/photo-loading'
import { cn } from '@/lib/utils'

interface PhotoCollageProps {
  photos: readonly (AlbumPhoto & { frame: string; sizes?: string })[]
  className: string
  sizes: string
  eager?: boolean
}

export function PhotoCollage({ photos, className, sizes, eager }: PhotoCollageProps) {
  const { open, viewer, sheets } = usePhotoViewer(photos)
  return (
    <>
      <div ref={sheets} className={cn('relative', className)}>
        {photos.map(({ image, alt, frame, position, sizes: photoSizes }, i) => (
          <button
            type="button"
            key={image.src}
            className={cn(
              'print absolute cursor-zoom-in p-[1%] hover:z-20 focus-visible:z-20 focus-visible:outline-foreground motion-safe:transition-transform motion-safe:duration-200 motion-safe:pointer-fine:hover:scale-105 motion-safe:pointer-fine:hover:rotate-0',
              frame,
            )}
            aria-haspopup="dialog"
            aria-label={'Foto vergrößern – ' + alt}
            onClick={() => open(i)}
          >
            <span className="relative block size-full">
              <ResponsiveImage
                src={image}
                data-photo={image.src}
                alt={alt}
                fill
                loading={eager ? 'eager' : 'lazy'}
                placeholder="blur"
                sizes={photoSizes ?? sizes}
                className={cn('object-cover', position)}
              />
            </span>
          </button>
        ))}
      </div>
      {viewer}
    </>
  )
}

export function usePhotoSwipe(advance: (step: number) => void) {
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

export function usePhotoViewer(photos: readonly AlbumPhoto[]) {
  const sheets = useRef<HTMLDivElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const [selection, setSelection] = useState<{ index: number; preview?: string } | null>(null)
  const index = selection?.index ?? 0
  const current = photos[index]

  function open(i: number) {
    const photo = photos[i]
    if (!photo) return
    const thumb = sheets.current?.querySelector<HTMLImageElement>(
      `img[data-photo="${CSS.escape(photo.image.src)}"]`,
    )
    setSelection({ index: i, preview: thumb?.naturalWidth ? thumb.currentSrc : undefined })
    if (!dialog.current?.open) dialog.current?.showModal()
  }

  const move = (step: number) => open((index + step + photos.length) % photos.length)
  const photoSwipe = usePhotoSwipe(move)
  const viewer = (
    <dialog
      ref={dialog}
      aria-label="Fotoalbum"
      onClose={event => {
        if (!event.currentTarget.open) setSelection(null)
      }}
      onKeyDown={event => {
        if (event.key === 'ArrowRight') move(1)
        if (event.key === 'ArrowLeft') move(-1)
      }}
      className="fixed inset-0 m-auto max-h-none max-w-none bg-transparent p-0 text-paper backdrop:bg-ink/95"
    >
      <div className="flex h-dvh w-screen flex-col items-center gap-3 p-4">
        <div className="flex w-full max-w-5xl shrink-0 items-center justify-between gap-5">
          <p aria-live="polite" aria-atomic="true" className="text-sm font-bold tabular-nums">
            {index + 1} / {photos.length}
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
        {selection && current && (
          <div
            className="relative min-h-0 w-full max-w-5xl flex-1 touch-pan-y touch-pinch-zoom"
            {...photoSwipe}
          >
            <ResponsiveImage
              key={current.image.src}
              src={current.image}
              alt={current.alt}
              fill
              fullSize
              placeholder={!selection.preview && current.image.blurDataURL ? 'blur' : 'empty'}
              style={{
                objectFit: 'contain',
                backgroundImage: selection.preview ? `url("${selection.preview}")` : undefined,
              }}
              className="bg-contain bg-center bg-no-repeat"
              loading="eager"
              onLoad={({ currentTarget }) => {
                prefetchPhoto(currentTarget, photos[(index + 1) % photos.length].image.src)
              }}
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
  )

  return { open, viewer, sheets }
}
