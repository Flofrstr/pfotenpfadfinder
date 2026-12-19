import type { Metadata } from 'next'
import Link from 'next/link'
import { Scout } from '@/components/brand'
import { Button } from '@/components/ui/button'

export const metadata: Metadata = { title: 'Seite nicht gefunden' }

export default function NotFound() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="container flex min-h-[65svh] flex-col items-center justify-center gap-5 py-12 text-center"
    >
      <Scout className="size-32" />
      <p className="eyebrow">Fehler 404</p>
      <h1 className="section-title">Vom Weg abgekommen?</h1>
      <p>Diese Seite konnte ich leider nicht finden.</p>
      <Button asChild variant="sunshine" size="lg">
        <Link prefetch={false} href="/">
          Zur Startseite
        </Link>
      </Button>
    </main>
  )
}
