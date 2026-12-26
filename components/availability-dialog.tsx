'use client'

import { X } from 'lucide-react'
import { useEffect, useRef, type ReactNode } from 'react'

import { Button } from '@/components/ui/button'
import { CARE_AVAILABILITY } from '@/lib/site-data'

const sessionKey = 'care-availability-seen'

interface AvailabilityDialogProps {
  mascot: ReactNode
}

export function AvailabilityDialog({ mascot }: AvailabilityDialogProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const close = () => ref.current?.close()

  useEffect(() => {
    const dialog = ref.current
    // Let visitors following a direct link reach their section without an interruption.
    if (!dialog || window.location.hash || dialog.open) return

    try {
      if (sessionStorage.getItem(sessionKey)) return
      sessionStorage.setItem(sessionKey, '1')
    } catch {
      // The notice must still work when the browser disallows storage.
    }

    dialog.showModal()
  }, [])

  return (
    <dialog
      ref={ref}
      closedby="any"
      aria-modal="true"
      aria-labelledby="availability-service availability-title"
      aria-describedby="availability-details"
      className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md overflow-y-auto overscroll-contain rounded-[2rem] bg-card text-center text-foreground shadow-2xl backdrop:bg-ink/60 motion-safe:open:animate-in motion-safe:open:duration-200 motion-safe:open:ease-out motion-safe:open:zoom-in-95 motion-safe:open:fade-in dark:backdrop:bg-coat-night/80"
    >
      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-label="Hinweis schließen"
        onClick={close}
        className="absolute top-2 right-2 z-10 rounded-full text-fern hover:bg-card hover:text-foreground sm:top-3 sm:right-3"
      >
        <X aria-hidden="true" className="size-5" />
      </Button>
      <div className="relative bg-grass pt-4 short-landscape:hidden">
        <svg
          aria-hidden="true"
          viewBox="0 0 448 24"
          preserveAspectRatio="none"
          className="absolute inset-x-0 bottom-0 h-6 w-full fill-card"
        >
          <path d="M0 9Q75 29 207 12T448 11V24H0Z" />
        </svg>
        {mascot}
      </div>
      <div className="px-5 pt-4 pb-6 sm:px-9 sm:pb-8 short-landscape:py-4">
        <p id="availability-service" className="eyebrow justify-center">
          Hundebetreuung
        </p>
        <h2
          id="availability-title"
          className="mt-3 text-3xl leading-none font-extrabold tracking-tight text-balance sm:text-4xl short-landscape:text-2xl"
        >
          {CARE_AVAILABILITY.headline}
        </h2>
        <div
          id="availability-details"
          className="mt-3 space-y-2 text-sm leading-relaxed font-medium text-pretty text-foreground/90 sm:text-base short-landscape:text-sm"
        >
          <p>{CARE_AVAILABILITY.detail}</p>
          <p>{CARE_AVAILABILITY.trials}</p>
        </div>
        <Button type="button" size="lg" className="mt-5 min-w-36 max-sm:w-full" onClick={close}>
          Alles klar
        </Button>
      </div>
    </dialog>
  )
}
