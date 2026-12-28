'use client'

import { ResponsiveImage } from '@/components/responsive-image'
import aussie from '@/public/album/portraits/blaue-augen.webp'
import { X } from 'lucide-react'
import { useEffect, useRef } from 'react'

import { Button } from '@/components/ui/button'
import { CARE_AVAILABILITY } from '@/lib/site-data'

const sessionKey = 'care-availability-seen'

export function AvailabilityDialog() {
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
      className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md overflow-y-auto overscroll-contain rounded-2xl bg-card text-center text-foreground shadow-2xl backdrop:bg-ink/60 motion-safe:open:animate-in motion-safe:open:duration-200 motion-safe:open:ease-out motion-safe:open:zoom-in-95 motion-safe:open:fade-in dark:backdrop:bg-coat-night/80"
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
      <div className="relative bg-grass pt-5 short-landscape:hidden">
        <svg
          aria-hidden="true"
          viewBox="0 0 448 36"
          preserveAspectRatio="none"
          className="absolute inset-x-0 bottom-0 h-9 w-full fill-card"
        >
          <path d="M0 9Q75 29 207 12T448 11V36H0Z" />
        </svg>
        <ResponsiveImage
          src={aussie}
          alt="Hund mit blauen Augen vor rosa Blüten"
          sizes="104px"
          placeholder="blur"
          className="relative mx-auto size-24 -rotate-3 rounded-full border-4 border-paper object-cover shadow-sm sm:size-26"
        />
      </div>
      <div className="px-5 pt-4 pb-6 sm:px-9 sm:pb-8 short-landscape:py-4">
        <p
          id="availability-service"
          className="font-note text-2xl leading-tight font-bold text-fern"
        >
          Hundebetreuung
        </p>
        <h2
          id="availability-title"
          className="mt-2 text-3xl leading-none font-extrabold tracking-tight text-balance sm:text-4xl short-landscape:text-2xl"
        >
          {CARE_AVAILABILITY.headline}
        </h2>
        <p
          id="availability-details"
          className="mt-3 text-sm leading-relaxed font-medium text-pretty text-foreground/90 sm:text-base short-landscape:text-sm"
        >
          {CARE_AVAILABILITY.detail}
        </p>
        <Button type="button" size="lg" className="mt-5 min-w-36 max-sm:w-full" onClick={close}>
          Alles klar
        </Button>
      </div>
    </dialog>
  )
}
