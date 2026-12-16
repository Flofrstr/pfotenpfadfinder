'use client'

import { usePathname } from 'next/navigation'
import { previewLink } from '@/lib/hero-variants'
import Link from 'next/link'
import { ArrowUp } from 'lucide-react'
import { Wordmark } from '@/components/brand'
import { ModeToggle } from '@/components/mode-toggle'
import { Button } from '@/components/ui/button'

const currentYear = new Date().getFullYear()

export function Footer() {
  const pathname = usePathname()
  return (
    <footer className="border-t bg-background">
      <div className="container flex flex-col items-center justify-between gap-6 py-9 text-sm xl:flex-row">
        <Link href={previewLink(pathname, '/#hero')} aria-label="Pfotenpfadfinder – Startseite">
          <Wordmark />
        </Link>
        <nav aria-label="Rechtliches und Kontakt" className="flex gap-4 font-semibold sm:gap-6">
          <Link href="/impressum" className="hover:underline">
            Impressum
          </Link>
          <Link href="/datenschutz" className="hover:underline">
            Datenschutz
          </Link>
          <Link href={previewLink(pathname, '/#kontakt')} className="hover:underline">
            Kontakt
          </Link>
        </nav>
        <div className="flex flex-wrap items-center justify-center gap-3 text-center">
          <span className="text-muted-foreground">
            © {currentYear} Pfotenpfadfinder. Alle Rechte vorbehalten.
          </span>
          <ModeToggle />
          <Button asChild size="icon" variant="outline">
            <a href="#main-content" aria-label="Zum Seitenanfang">
              <ArrowUp className="size-5" aria-hidden="true" />
            </a>
          </Button>
        </div>
      </div>
    </footer>
  )
}
