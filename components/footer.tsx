'use client'

import { useGreeting } from '@/components/scout-greeting'
import { SectionWave } from '@/components/page-section'
import { SiteLink } from '@/components/site-link'
import { ArrowUp } from 'lucide-react'
import type { ReactNode } from 'react'
import { ModeToggle } from '@/components/mode-toggle'
import { useScene } from '@/components/scene-clock'
import { Button } from '@/components/ui/button'

const perfuxUrl =
  'https://www.perfux.de/webseiten?utm_source=pfotenpfadfinder-hundebetreuung.de&utm_medium=footer_link&utm_campaign=footer_attribution'

interface FooterProps {
  children: ReactNode
  initialYear: number
}

export function Footer({ children, initialYear }: FooterProps) {
  const greeting = useGreeting()
  const { today } = useScene()
  const currentYear = today.slice(0, 4) || initialYear
  return (
    <footer className="relative border-t bg-background [--surface:var(--background)]">
      <SectionWave />
      <div className="container pt-10 pb-5 text-sm">
        <div className="flex flex-col items-center justify-between gap-5 pb-7 lg:flex-row">
          <SiteLink href="/#hero" aria-label="Pfotenpfadfinder – Startseite" {...greeting}>
            {children}
          </SiteLink>
          <nav
            aria-label="Rechtliches und Kontakt"
            className="flex flex-wrap justify-center gap-x-4 gap-y-1 font-semibold max-[370px]:grid max-[370px]:grid-cols-2 max-[370px]:justify-items-center sm:gap-x-6 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center"
          >
            <SiteLink href="/impressum" className="hover:underline">
              Impressum
            </SiteLink>
            <SiteLink href="/datenschutz" className="hover:underline">
              Datenschutz
            </SiteLink>
            <SiteLink href="/agb" className="hover:underline">
              AGB
            </SiteLink>
            <SiteLink href="/#kontakt" className="hover:underline">
              Kontakt
            </SiteLink>
          </nav>
          <div className="flex items-center gap-3">
            <ModeToggle />
            <Button asChild size="icon" variant="outline">
              <a href="#main-content" aria-label="Zum Seitenanfang">
                <ArrowUp className="size-5" aria-hidden="true" />
              </a>
            </Button>
          </div>
        </div>
        <div className="flex flex-col items-center justify-between gap-x-6 gap-y-1 border-t border-border pt-4 text-center text-balance text-muted-foreground md:flex-row md:pt-2 md:text-left">
          <p>© {currentYear} Pfotenpfadfinder. Alle Rechte vorbehalten.</p>
          <p className="shrink-0">
            Website von{' '}
            <a
              href={perfuxUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center rounded-sm font-semibold text-fern underline decoration-fern/50 underline-offset-4 transition-colors hover:text-foreground hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              perfux<span className="sr-only"> (öffnet einen neuen Tab)</span>
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
