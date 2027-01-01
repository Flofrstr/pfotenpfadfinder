'use client'

import { Button } from '@/components/ui/button'
import { Play, X } from 'lucide-react'
import { useRef } from 'react'

export function CollageFilm() {
  const player = useRef<HTMLDialogElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const play = () => {
    player.current?.showModal()
    if (video.current) {
      video.current.currentTime = 0
      void video.current.play().catch(() => {
        /* The native play control remains available. */
      })
    }
  }

  return (
    <>
      <Button
        type="button"
        variant="sunshine"
        size="lg"
        aria-label="Film ab! Video der Hundecollage abspielen"
        onClick={play}
      >
        <Play className="size-[.8em] fill-current" aria-hidden="true" />
        Film ab!
      </Button>
      <dialog
        aria-label="Pfotenpfadfinder im Film"
        ref={player}
        className="fixed inset-0 m-auto max-h-none max-w-none bg-transparent p-0 text-paper backdrop:bg-ink/95"
        onClose={() => video.current?.pause()}
      >
        <div className="relative flex h-dvh w-screen flex-col items-center justify-center gap-3 p-4">
          <div className="flex w-full max-w-[min(70dvh,42rem)] shrink-0 items-center justify-between gap-6">
            <span className="font-note text-3xl font-bold">Pfotenpfadfinder</span>
            <Button
              type="button"
              aria-label="Film schließen"
              onClick={() => player.current?.close()}
              variant="outline"
              size="icon"
              className="text-lg"
            >
              <X aria-hidden="true" />
            </Button>
          </div>
          <video
            ref={video}
            width="576"
            height="720"
            muted
            playsInline
            controls
            preload="none"
            aria-label="Eine Kamerafahrt über die Fotocollage von Michelle und den Hunden"
            className="max-h-[calc(100dvh-6.5rem)] w-full max-w-[min(70dvh,42rem)] object-contain"
            src="/album/pfotenpfadfinder.mp4"
          >
            <track
              kind="descriptions"
              srcLang="de"
              label="Bildbeschreibung"
              src="/album/beschreibung.vtt"
            />
          </video>
        </div>
      </dialog>
    </>
  )
}
