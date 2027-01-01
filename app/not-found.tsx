import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import portrait from '@/public/album/portraits/langhaar.webp'
import { Button } from '@/components/ui/button'

export const metadata: Metadata = { title: 'Seite nicht gefunden' }

export default function NotFound() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="container flex min-h-[65svh] flex-col items-center justify-center gap-6 py-(--section-space) text-center"
    >
      <Image
        src={portrait}
        alt="Ein schwarz-brauner Hund mit langen Ohren schaut nach oben."
        sizes="160px"
        className="size-40 rounded-full border-4 border-paper shadow-md"
      />
      <h1 className="section-title mt-3">
        Vom Weg <span className="pen-mark text-fern">abgekommen?</span>
      </h1>
      <p className="copy">Diese Seite konnte ich leider nicht finden (Fehler 404).</p>
      <Button asChild variant="sunshine" size="lg">
        <Link prefetch={false} href="/">
          Zur Startseite
        </Link>
      </Button>
    </main>
  )
}
