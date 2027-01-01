'use client'

import { useGreeting } from '@/components/scout-greeting'
import { SectionWave } from '@/components/page-section'
import { SiteLink } from '@/components/site-link'
import { ArrowUp } from 'lucide-react'
import { usePathname } from 'next/navigation'
import type { ReactNode } from 'react'
import { ModeToggle } from '@/components/mode-toggle'
import { useScene } from '@/components/scene-clock'
import { Button } from '@/components/ui/button'
import { navigation } from '@/lib/navigation'

const services = navigation.filter(page => page.path !== '/')
const perfuxUrl =
  'https://www.perfux.de/webseiten?utm_source=pfotenpfadfinder-hundebetreuung.de&utm_medium=footer_link&utm_campaign=footer_attribution'

interface FooterProps {
  children: ReactNode
  initialYear: number
}

export function Footer({ children, initialYear }: FooterProps) {
  const greeting = useGreeting()
  const pathname = usePathname()
  const { today } = useScene()
  const currentYear = today.slice(0, 4) || initialYear
  return (
    <footer className="@container relative border-t bg-background [--surface:var(--background)]">
      <SectionWave />
      <div className="container pt-8 pb-5 text-sm sm:pt-10 @max-xs:px-[5.5cqw]">
        <div className="grid items-center justify-items-center gap-4 pb-6 sm:gap-5 sm:pb-7 @5xl:grid-cols-[1fr_auto_1fr]">
          <SiteLink
            href="/#hero"
            aria-label="Pfotenpfadfinder – Startseite"
            className="@5xl:justify-self-start @max-xs:[&>span]:text-[9cqw]"
            {...greeting}
          >
            {children}
          </SiteLink>
          <nav
            aria-label="Angebote und Kontakt"
            className="flex flex-col items-center justify-center gap-x-6 text-center font-semibold wrap-anywhere hyphens-auto underline-offset-4 @lg:flex-row @lg:flex-wrap @2xl:text-base @7xl:gap-x-9 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center"
          >
            {services.map(({ path, label }) => (
              <SiteLink
                key={path}
                href={path}
                aria-current={pathname === path ? 'page' : undefined}
                className="hover:underline aria-[current=page]:text-fern aria-[current=page]:underline"
              >
                {label}
              </SiteLink>
            ))}
            <SiteLink href="/#kontakt" className="hover:underline">
              Kontakt
            </SiteLink>
          </nav>
          <div className="flex items-center gap-3 @5xl:justify-self-end">
            <ModeToggle />
            <Button asChild size="icon" variant="outline">
              <a href="#main-content" aria-label="Zum Seitenanfang">
                <ArrowUp className="size-5" aria-hidden="true" />
              </a>
            </Button>
          </div>
        </div>
        <div className="grid items-center justify-items-center gap-x-5 gap-y-2 border-t border-border pt-2 text-center text-balance wrap-anywhere text-muted-foreground @5xl:grid-cols-[1fr_auto_1fr]">
          <nav
            aria-label="Rechtliches"
            className="flex flex-wrap justify-center gap-x-4 font-medium text-foreground underline-offset-4 sm:gap-x-6 @5xl:col-start-2 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center"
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
          </nav>
          <p className="@5xl:col-start-1 @5xl:row-start-1 @5xl:justify-self-start @5xl:text-left">
            © {currentYear} Pfotenpfadfinder. Alle Rechte vorbehalten.
          </p>
          <p className="@5xl:justify-self-end">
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
