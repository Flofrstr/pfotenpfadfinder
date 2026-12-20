'use client'

import { useGreeting } from '@/components/scout-greeting'
import { usePathname } from 'next/navigation'
import { previewLink } from '@/lib/hero-variants'
import Link from 'next/link'
import { ArrowUp } from 'lucide-react'
import type { ReactNode } from 'react'
import { ModeToggle } from '@/components/mode-toggle'
import { useScene } from '@/components/scene-clock'
import { Button } from '@/components/ui/button'

interface FooterProps {
  children: ReactNode
  initialYear: number
}

export function Footer({ children, initialYear }: FooterProps) {
  const pathname = usePathname()
  const greeting = useGreeting()
  const { today } = useScene()
  const currentYear = today.slice(0, 4) || initialYear
  return (
    <footer className="border-t bg-background">
      <div className="container flex flex-col items-center justify-between gap-6 py-9 text-sm xl:flex-row">
        <Link
          prefetch={false}
          href={previewLink(pathname, '/#hero')}
          aria-label="Pfotenpfadfinder – Startseite"
          {...greeting}
        >
          {children}
        </Link>
        <nav
          aria-label="Rechtliches und Kontakt"
          className="flex flex-wrap justify-center gap-x-4 gap-y-1 font-semibold max-[370px]:grid max-[370px]:grid-cols-2 max-[370px]:justify-items-center sm:gap-x-6 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center"
        >
          <Link prefetch={false} href="/impressum" className="hover:underline">
            Impressum
          </Link>
          <Link prefetch={false} href="/datenschutz" className="hover:underline">
            Datenschutz
          </Link>
          <Link prefetch={false} href="/agb" className="hover:underline">
            AGB
          </Link>
          <Link
            prefetch={false}
            href={previewLink(pathname, '/#kontakt')}
            className="hover:underline"
          >
            Kontakt
          </Link>
        </nav>
        <div className="flex flex-wrap items-center justify-center gap-3 text-center">
          <div className="space-y-1 text-balance text-muted-foreground xl:text-left">
            <p>© {currentYear} Pfotenpfadfinder. Alle Rechte vorbehalten.</p>
            <p className="text-xs">
              Google-Bewertungen: Stand <time dateTime="2026-12">Dezember 2026</time>
            </p>
          </div>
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
