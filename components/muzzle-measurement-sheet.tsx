'use client'

import { useScrollable } from '@/components/use-scrollable'
import { ResponsiveImage } from '@/components/responsive-image'
import { X, ZoomIn, ZoomOut } from 'lucide-react'
import { useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import sheet from '@/public/messanleitung/messblatt.jpeg'

const description =
  'Messblatt mit vier Zeichnungen zu Schnauzenlänge, Schnauzenbreite, Kopfbreite und Schnauzenumfang'

export function MuzzleMeasurementSheet() {
  const dialog = useRef<HTMLDialogElement>(null)
  const viewport = useRef<HTMLDivElement>(null)
  const scrollTabIndex = useScrollable(viewport)
  const [zoomed, setZoomed] = useState(false)

  function resetView() {
    viewport.current?.scrollTo(0, 0)
    setZoomed(false)
  }

  return (
    <figure className="relative mx-auto w-full max-w-[28rem] lg:max-w-[clamp(28rem,48svh,32rem)] @2xl/section:col-start-2 @2xl/section:row-start-1">
      <span
        aria-hidden="true"
        className="tape tape-check pointer-events-none -top-3 left-[33%] h-6 w-[34%] -rotate-2 sm:-top-4 sm:h-8"
      />
      <button
        type="button"
        aria-label="Messanleitung vergrößern"
        aria-haspopup="dialog"
        className="group w-full cursor-zoom-in rounded-2xl"
        onClick={() => dialog.current?.showModal()}
      >
        <ResponsiveImage
          src={sheet}
          alt={description}
          placeholder="blur"
          sizes="auto, (min-width: 1280px) 512px, (min-width: 768px) 40vw, (min-width: 520px) 448px, 89vw"
          className="paper-card w-full rounded-2xl border border-foreground/10"
        />
        <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-fern underline-offset-4 group-hover:underline">
          <ZoomIn className="size-5" aria-hidden="true" />
          Messanleitung vergrößern
        </span>
      </button>
      <dialog
        ref={dialog}
        aria-label="Messanleitung für den Maulkorb"
        aria-modal="true"
        closedby="any"
        onClose={resetView}
        className="fixed inset-0 m-auto max-h-[94dvh] w-[94vw] max-w-[56rem] overflow-hidden rounded-2xl bg-card text-foreground shadow-xl backdrop:bg-ink/70"
      >
        <div className="flex items-center justify-between gap-2 border-b py-1 pr-1 pl-4 sm:pr-3 sm:pl-6">
          <p className="subheading">Messanleitung</p>
          <div className="flex">
            <Button
              type="button"
              size="icon"
              variant="ghost"
              aria-label={zoomed ? 'Auf Breite anpassen' : 'Weiter vergrößern'}
              onClick={() => (zoomed ? resetView() : setZoomed(true))}
            >
              {zoomed ? <ZoomOut aria-hidden="true" /> : <ZoomIn aria-hidden="true" />}
            </Button>
            <Button
              type="button"
              size="icon"
              variant="ghost"
              aria-label="Messanleitung schließen"
              onClick={() => dialog.current?.close()}
            >
              <X aria-hidden="true" />
            </Button>
          </div>
        </div>
        <div
          ref={viewport}
          role="region"
          aria-label="Messblatt mit vier Schritten"
          tabIndex={scrollTabIndex}
          className="max-h-[calc(94dvh-3.5rem)] overflow-auto overscroll-contain focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
        >
          <ResponsiveImage
            src={sheet}
            alt={description}
            fullSize
            placeholder="blur"
            className={cn('max-w-none', zoomed ? 'w-[200%]' : 'w-full')}
          />
        </div>
      </dialog>
    </figure>
  )
}
