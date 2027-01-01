'use client'

import { Maximize2, Pause, Play, X } from 'lucide-react'
import { useRef, useState } from 'react'
import { ResponsiveImage } from '@/components/responsive-image'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const clip = {
  src: '/album/drahtmaulkorb.mp4',
  width: 864,
  height: 864,
  preload: 'none',
  playsInline: true,
  loop: true,
  'aria-label': 'Ein Drahtmaulkorb mit Nasenpolster und roten Riemen von mehreren Seiten',
} as const

const control =
  'grid size-11 place-items-center rounded-full bg-ink/80 text-paper transition-colors hover:bg-ink focus-visible:outline-paper'

export function MuzzleVideo() {
  const preview = useRef<HTMLVideoElement>(null)
  const player = useRef<HTMLVideoElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const [started, setStarted] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [failed, setFailed] = useState(false)

  function toggle() {
    const video = preview.current
    if (!video) return
    if (video.paused) void video.play().catch(() => setFailed(true))
    else video.pause()
  }

  function enlarge() {
    const video = player.current
    if (!video) return
    preview.current?.pause()
    dialog.current?.showModal()
    video.currentTime = preview.current?.currentTime ?? 0
    void video.play().catch(() => {
      // The enlarged player also offers native playback controls.
    })
  }

  return (
    <figure>
      <div className="print relative rounded-2xl p-2">
        <video
          {...clip}
          muted
          ref={preview}
          className="aspect-square w-full rounded-xl object-cover"
          onPlaying={() => setStarted(true)}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onError={() => setFailed(true)}
        >
          <track
            kind="descriptions"
            srcLang="de"
            label="Bildbeschreibung"
            src="/album/drahtmaulkorb.vtt"
          />
        </video>
        {!started && (
          <div className="pointer-events-none absolute inset-2">
            <ResponsiveImage
              src="/album/drahtmaulkorb.jpg"
              unoptimized
              alt=""
              fill
              sizes="(min-width: 1440px) 464px, (min-width: 768px) 32vw, (min-width: 480px) 336px, 75vw"
              loading="eager"
              fetchPriority="high"
              className="rounded-xl object-cover"
            />
          </div>
        )}
        <button
          type="button"
          aria-label={playing ? 'Video pausieren' : 'Maulkorbvideo abspielen'}
          onClick={toggle}
          className="absolute inset-2 flex items-end rounded-xl p-1 focus-visible:outline-paper"
        >
          <span className={control}>
            {playing ? (
              <Pause aria-hidden="true" className="size-5 fill-current" />
            ) : (
              <Play aria-hidden="true" className="size-5 fill-current" />
            )}
          </span>
        </button>
        <button
          type="button"
          aria-label="Video vergrößern"
          aria-haspopup="dialog"
          className={cn(control, 'absolute right-3 bottom-3')}
          onClick={enlarge}
        >
          <Maximize2 aria-hidden="true" className="size-5" />
        </button>
      </div>
      <figcaption className="mt-4 text-center text-sm leading-relaxed font-medium text-fern">
        So kann ein Maulkorb aussehen
      </figcaption>
      {failed && (
        <a className="text-link text-fern" href={clip.src}>
          Video als MP4 öffnen
        </a>
      )}
      <dialog
        ref={dialog}
        aria-label="Maulkorb im Detail"
        className="fixed inset-0 m-auto max-h-none max-w-none bg-transparent p-0 text-paper backdrop:bg-ink/95"
        onClose={() => player.current?.pause()}
      >
        <div className="flex w-[min(94vw,86dvh-3rem,54rem)] flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-base font-semibold">Maulkorb im Detail</span>
            <Button
              type="button"
              aria-label="Video schließen"
              onClick={() => dialog.current?.close()}
              variant="outline"
              size="icon"
            >
              <X aria-hidden="true" />
            </Button>
          </div>
          <video ref={player} {...clip} muted controls className="aspect-square w-full rounded-xl">
            <track
              kind="descriptions"
              srcLang="de"
              label="Bildbeschreibung"
              src="/album/drahtmaulkorb.vtt"
            />
          </video>
        </div>
      </dialog>
    </figure>
  )
}
