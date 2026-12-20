'use client'

import { Button } from '@/components/ui/button'
import { useRef, useState } from 'react'
import type { ReactNode, TouchEvent } from 'react'
import Image from 'next/image'
import { ArrowLeft, ArrowRight, Images, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Daisy, HeartSketch } from '@/components/trail-art'

interface AlbumPhoto {
  src: string
  alt: string
  position?: string
}

const moments: AlbumPhoto[] = [
  {
    src: 'freunde',
    alt: 'Zwei angeleinte Hunde sitzen Seite an Seite im Wald.',
    position: 'object-[50%_62%]',
  },
  {
    src: 'eingerollt',
    alt: 'Zwei braune Hunde schlafen eng aneinandergekuschelt an der Terrassentür.',
  },
  {
    src: 'schlappohren',
    alt: 'Ein brauner Hund blinzelt mit ausgebreiteten Ohren in der Sonne.',
    position: 'object-[50%_41%]',
  },
  { src: 'tag', alt: 'Ein Hund zwischen rosa Blüten.', position: 'object-[50%_40%]' },
  {
    src: 'sofalehne',
    alt: 'Ein Retriever legt beide Vorderpfoten über die Sofalehne.',
    position: 'object-[50%_53%]',
  },
  {
    src: 'rudel',
    alt: 'Drei Hunde schauen auf der Wiese nach oben.',
    position: 'object-[50%_32%]',
  },
  {
    src: 'kraulen',
    alt: 'Ein kleiner schwarzer Hund wird am Bauch gekrault.',
    position: 'object-[50%_8%]',
  },
  {
    src: 'schnee',
    alt: 'Ein paar Schneeflocken auf einer Hundenase.',
    position: 'object-[50%_10%]',
  },
  {
    src: 'dackel',
    alt: 'Ein kleiner Hund mit braunem Bart auf der Wiese.',
    position: 'object-[50%_62%]',
  },
  {
    src: 'schlaf',
    alt: 'Ein lockiger Hund ruht mit dem Kopf auf den Pfoten.',
    position: 'object-[50%_60%]',
  },
  { src: 'runde', alt: 'Zwei Hunde mit flauschigen Ohren sitzen auf dem Weg.' },
  { src: 'zuhause', alt: 'Ein heller Hund legt Kopf und Pfote auf einen Schoß.' },

  {
    src: 'neugier',
    alt: 'Ein kleiner Rauhaardackel schaut vor rosa Blumen neugierig nach oben.',
    position: 'object-[50%_62%]',
  },
  {
    src: 'sonne',
    alt: 'Zwei Hunde ruhen auf der sonnigen Terrasse.',
    position: 'object-[50%_53%]',
  },
  {
    src: 'garten',
    alt: 'Drei Hunde ruhen hintereinander im sonnigen Gras.',
    position: 'object-[50%_14%]',
  },
  { src: 'bett', alt: 'Ein heller Hund schaut unter der Bettdecke hervor.' },
  {
    src: 'spaziergang',
    alt: 'Ein heller Hund auf einem schattigen Waldweg.',
    position: 'object-[50%_43%]',
  },
  {
    src: 'kissen',
    alt: 'Ein kleiner braun-weißer Hund streckt im Körbchen alle vier Pfoten in die Luft.',
  },
  {
    src: 'wasserratte',
    alt: 'Ein nasser Retriever sitzt mit heraushängender Zunge neben dem Wassernapf.',
    position: 'object-[50%_56%]',
  },
  {
    src: 'entdecker',
    alt: 'Ein kleiner Hund mit Stehohren und ein großer weißer Hund beim Spaziergang.',
  },
  { src: 'lieblingsplatz', alt: 'Ein heller Retriever sitzt aufrecht im grünen Sessel.' },
  { src: 'sommer', alt: 'Ein brauner Hund liegt mit ausgestreckten Pfoten im Gras.' },
  {
    src: 'halstuch',
    alt: 'Ein kleiner weißer Hund trägt ein rosafarbenes Halstuch.',
    position: 'object-[50%_23%]',
  },
  {
    src: 'beisammen',
    alt: 'Ein Retriever lehnt sich an ein Bein, daneben liegt ein schwarzer Hund auf der Terrasse.',
    position: 'object-contain',
  },

  { src: 'regen', alt: 'Ein kleiner Hund im gelben Regenmantel.' },
  {
    src: 'doesen',
    alt: 'Ein schwarz-brauner Hund döst mit geschlossenen Augen auf dem Sofa.',
    position: 'object-[50%_32%]',
  },
  { src: 'wald', alt: 'Ein heller Retriever auf dem Waldweg.' },
  {
    src: 'blueten',
    alt: 'Drei Hunde sitzen vor blühenden Hortensien.',
    position: 'object-[50%_37%]',
  },
  {
    src: 'ausruhen',
    alt: 'Ein schwarzer Hund liegt lang ausgestreckt auf dem Boden.',
    position: 'object-[50%_45%]',
  },
  {
    src: 'sonnenweg',
    alt: 'Ein großer und ein kleiner Hund schauen auf dem sonnigen Gehweg zurück.',
  },
  { src: 'pfote', alt: 'Ein Hund liegt auf dem Rücken im Gras.' },
  { src: 'urlaub', alt: 'Ein Hund lehnt sich an ein Bein, dahinter liegt ein Hund auf dem Sofa.' },
  {
    src: 'wiese',
    alt: 'Vier Hunde liegen nebeneinander auf der Wiese.',
    position: 'object-contain',
  },
  { src: 'fellnase', alt: 'Ein wuscheliger Hund schaut vom Schoß auf.' },
  {
    src: 'pause',
    alt: 'Die beiden Hunde schlafen zusammen in einem Körbchen.',
    position: 'object-[50%_65%]',
  },
  { src: 'sofa', alt: 'Zwei Hundenasen über dem Rand des Sofas.' },
]

const printsPerPage = 12
const pageCount = Math.ceil(moments.length / printsPerPage)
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

export function GallerySection({ cover, mascot }: GalleryProps) {
  const [page, setPage] = useState(0)
  const start = page * printsPerPage
  const turn = (step: number) => setPage(current => (current + step + pageCount) % pageCount)
  const dialog = useRef<HTMLDialogElement>(null)
  const [index, setIndex] = useState<number | null>(null)
  const current = moments[index ?? 0]
  const open = (i: number) => {
    setIndex(i)
    dialog.current?.showModal()
  }
  const move = (step: number) => setIndex(i => ((i ?? 0) + step + moments.length) % moments.length)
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
          id="album-photos"
          {...pageSwipe}
          className={cn(
            'relative mx-auto grid max-w-6xl touch-pan-y touch-pinch-zoom grid-flow-dense auto-rows-fr grid-cols-3 gap-3 md:grid-cols-5 md:gap-4 lg:gap-5',
            cover ? 'mt-24 lg:mt-36' : 'mt-24 lg:mt-14',
          )}
        >
          <div className="pointer-events-none absolute inset-x-0 bottom-full z-20 col-start-3 col-end-4 row-start-1 row-end-2 mx-auto w-[min(84%,6.5rem)] translate-y-[16%] rotate-3 md:col-start-5 md:col-end-6 lg:w-[72%]">
            {mascot}
          </div>
          {moments.slice(start, start + printsPerPage).map(({ src, alt, position }, i) => {
            const featured = i === 2
            return (
              <button
                key={src}
                type="button"
                onClick={() => open(start + i)}
                aria-label={'Foto öffnen – ' + alt}
                aria-haspopup="dialog"
                className={cn(
                  'print relative w-full p-[clamp(.24rem,.55vw,.5rem)] hover:z-10 focus-visible:z-10 focus-visible:outline-foreground motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out motion-safe:active:scale-[.98] motion-safe:pointer-fine:hover:scale-[1.04] motion-safe:pointer-fine:hover:rotate-0',
                  angles[i],
                  featured
                    ? 'col-span-2 col-start-1 row-span-2 row-start-2 md:col-start-3 md:row-start-1'
                    : 'aspect-square',
                )}
              >
                <span className="relative block size-full bg-paper [content-visibility:auto]">
                  <Image
                    src={'/pfoten/' + src + '.webp'}
                    alt={alt}
                    fill
                    className={cn('object-cover', position)}
                    sizes={
                      featured
                        ? 'auto, (min-width:1300px) 460px, (min-width:768px) 36vw, 60vw'
                        : 'auto, (min-width:1300px) 216px, (min-width:768px) 18vw, 30vw'
                    }
                  />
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
                {i === 11 && (
                  <Daisy className="pointer-events-none absolute -right-[8%] -bottom-[8%] w-[29%] rotate-12" />
                )}
              </button>
            )
          })}
        </div>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-x-10 gap-y-3 sm:mt-12">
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
              className="font-note text-2xl font-bold tabular-nums"
              aria-live="polite"
              aria-atomic="true"
            >
              <span className="sr-only">Albumseite </span>
              {page + 1} / {pageCount}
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
        onClose={() => setIndex(null)}
        onKeyDown={event => {
          if (event.key === 'ArrowRight') move(1)
          if (event.key === 'ArrowLeft') move(-1)
        }}
        className="fixed inset-0 m-auto max-h-none max-w-none bg-transparent p-0 text-paper backdrop:bg-ink/95"
      >
        <div className="flex h-dvh w-screen flex-col items-center gap-3 p-4">
          <div className="flex w-full max-w-5xl shrink-0 items-center justify-between gap-5">
            <p aria-live="polite" aria-atomic="true" className="text-sm font-bold tabular-nums">
              {(index ?? 0) + 1} / {moments.length}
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
          {index !== null && (
            <div
              className="relative min-h-0 w-full max-w-5xl flex-1 touch-pan-y touch-pinch-zoom"
              {...photoSwipe}
            >
              <Image
                src={'/pfoten/' + current.src + '.webp'}
                alt={current.alt}
                fill
                unoptimized
                className="object-contain"
                loading="eager"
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
