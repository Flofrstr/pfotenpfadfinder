import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import { portraits, type PortraitId } from '@/lib/dog-portraits'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

function isDog(key: string | undefined): key is PortraitId {
  return key !== undefined && Object.hasOwn(portraits, key)
}

// Keep the drawing and photograph together, including the currently selected price companions.
function readPortraits(origin: SVGGElement) {
  const page = origin.closest('main, [role="dialog"]') ?? origin.ownerSVGElement
  // Use the panorama already in the browser until its full-resolution half has loaded.
  const halves = origin.ownerDocument.querySelectorAll<HTMLImageElement>('.panorama-photo img')
  const drawings = Array.from(
    page?.querySelectorAll<SVGGElement>('.portrait-trigger') ?? [origin],
  ).filter(node => node === origin || node.getClientRects().length > 0)
  return {
    index: drawings.indexOf(origin),
    keyboard: origin.matches(':focus-visible'),
    items: drawings.map(node => {
      const { x, y, width, height } = node.getBBox()
      const key = node.dataset.dog
      if (!isDog(key)) throw new Error('Das Hundeporträt fehlt.')
      // In the group, the meadow and the dogs in front hide the ends of the retriever drawings.
      const retriever = Boolean(node.closest('#stimmen'))
      const side = Math.max(width * 1.24, height * 0.89)
      return {
        ...portraits[key],
        preview: halves[portraits[key].side === 'links' ? 0 : 1]?.currentSrc,
        retriever,
        wide: width > height * 1.6,
        id: node.firstElementChild?.id,
        bounds: retriever
          ? [x + width / 2 - side / 2, y - 22, side, side].join(' ')
          : [x - 7, y - 7, width + 14, height + 14].join(' '),
        stroke: getComputedStyle(node).strokeWidth,
      }
    }),
  }
}

interface AlbumProps {
  origin: SVGGElement
  onClose: () => void
}

export default function PortraitAlbum({ origin, onClose }: AlbumProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const touch = useRef<{ x: number; y: number } | null>(null)
  const [album] = useState(() => readPortraits(origin))
  const [index, setIndex] = useState(album.index)
  const current = album.items[index]
  const count = album.items.length
  const move = (step: number) => setIndex(i => (i + step + count) % count)

  useEffect(() => {
    const dialog = ref.current
    dialog?.showModal()
    return () => {
      dialog?.close()
      if (origin.isConnected) origin.focus({ preventScroll: true })
    }
  }, [origin])

  return createPortal(
    <dialog
      ref={ref}
      aria-label="Foto und Zeichnung"
      data-keyboard={album.keyboard}
      className="portrait-album fixed inset-0 m-auto max-h-[94dvh] w-[min(94vw,39rem)] max-w-none overscroll-contain rounded-3xl bg-card text-foreground shadow-2xl backdrop:bg-ink/75"
      onClose={e => {
        if (!e.currentTarget.open) onClose()
      }}
      onPointerDown={e => {
        if (e.target !== e.currentTarget) return
        const rect = e.currentTarget.getBoundingClientRect()
        if (
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom
        )
          e.currentTarget.close()
      }}
      onKeyDown={e => {
        e.stopPropagation()
        if (e.key === 'ArrowRight') move(1)
        if (e.key === 'ArrowLeft') move(-1)
      }}
    >
      <div className="relative px-5 pt-5 pb-5 sm:px-9 sm:pt-8 sm:pb-7">
        <Button
          type="button"
          className="absolute top-3 right-3 z-10 sm:top-5 sm:right-5"
          variant="outline"
          size="icon"
          aria-label="Porträt schließen"
          onClick={() => ref.current?.close()}
        >
          <X />
        </Button>
        <div className="pr-10" aria-live="polite" aria-atomic="true">
          <p className="eyebrow mb-2 text-fern">Aus dem Rudel</p>
          <h2
            className={cn(
              'flex min-h-[clamp(1.75rem,7vw,2.55rem)] items-center text-[clamp(1.63rem,6.6vw,2.4rem)] leading-[1.05] font-bold',
              current.title.length > 15 && 'text-[clamp(1rem,5.25vw,2.4rem)]',
            )}
          >
            {current.title}
          </h2>
          <span className="sr-only">
            {index + 1} von {count}
          </span>
        </div>
        <div
          className="relative mx-auto my-6 flex w-full max-w-[min(35rem,77dvh)] touch-pan-y touch-pinch-zoom items-end justify-between pb-3 select-none sm:my-8"
          onTouchStart={e => {
            const t = e.touches[0]
            touch.current = e.touches.length === 1 ? { x: t.clientX, y: t.clientY } : null
          }}
          onTouchCancel={() => {
            touch.current = null
          }}
          onTouchEnd={e => {
            if (!touch.current) return
            const t = e.changedTouches[0]
            const dx = t.clientX - touch.current.x,
              dy = t.clientY - touch.current.y
            touch.current = null
            if (Math.abs(dx) > Math.max(46, Math.abs(dy) * 1.5)) move(dx < 0 ? 1 : -1)
          }}
        >
          <div className="print relative w-[63%] -rotate-3 p-[2%] pb-[4%]">
            <svg
              role="img"
              aria-label={'Originalfoto – ' + current.title}
              className="aspect-square w-full bg-grass"
              viewBox={current.viewBox}
            >
              {current.preview && (
                <image aria-hidden="true" href={current.preview} width="1638" height="2048" />
              )}
              <image
                key={current.side}
                href={'/album/' + current.side + '.jpeg'}
                width="1638"
                height="2048"
              />
            </svg>
            <span
              className="tape tape-check pointer-events-none -top-[4%] left-[31%] h-[10%] w-[38%] rotate-6"
              aria-hidden="true"
            />
          </div>
          <svg
            aria-hidden="true"
            viewBox="0 0 110 64"
            className="absolute top-[4%] left-[66%] w-[25%] -rotate-6 fill-none stroke-berry"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="3.3"
          >
            <path
              d="M5 33Q17 13 40 14M69 17Q91 22 97 48L85 41M97 48L104 35"
              strokeDasharray="5 6"
            />
            <path
              d="M51 31C46 25 31 16 39 8Q46 1 54 11C68 0 79 15 51 31Z"
              className="fill-petal stroke-ink"
            />
          </svg>
          <svg
            viewBox={current.bounds}
            aria-label={'Zeichnung – ' + current.title}
            role="img"
            className={cn(
              'portrait-sticker absolute right-0 -bottom-[3%] h-[69%] w-[48%] overflow-visible text-ink',
              current.retriever &&
                'bottom-0 aspect-square h-auto w-[43%] overflow-hidden rounded-full bg-grass',
              current.wide && 'bottom-[3%] w-[55%]',
            )}
            preserveAspectRatio="xMidYMax meet"
            stroke="currentColor"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={current.stroke}
          >
            <use href={'#' + current.id} />
          </svg>
        </div>
        {count > 1 && (
          <div className="flex items-center justify-center gap-6">
            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label="Vorheriges Porträt"
              onClick={() => move(-1)}
            >
              <ArrowLeft />
            </Button>
            <span className="min-w-[4rem] text-center font-note text-2xl font-bold tabular-nums">
              {index + 1} / {count}
            </span>
            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label="Nächstes Porträt"
              onClick={() => move(1)}
            >
              <ArrowRight />
            </Button>
          </div>
        )}
      </div>
    </dialog>,
    origin.ownerDocument.body,
  )
}
