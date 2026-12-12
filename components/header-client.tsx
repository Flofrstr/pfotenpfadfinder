'use client'

import dynamic from 'next/dynamic'
import Image from 'next/image'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { useCallback, useRef, useState } from 'react'

import { ModeToggle } from '@/components/mode-toggle'

const loadMobileMenuDrawer = () => import('@/components/mobile-menu-drawer')
const MobileMenuDrawer = dynamic(loadMobileMenuDrawer, { ssr: false })

const preloadMobileMenu = () => {
  void loadMobileMenuDrawer()
}

interface HeaderClientProps {
  availability: {
    headline: string
    detail: string
  }
}

const NAVIGATION = [
  { href: '/#about', label: 'Über mich' },
  { href: '/#warum-ich', label: 'Mein Service' },
  { href: '/#preise', label: 'Preise' },
  { href: '/#faq', label: 'FAQ' },
  { href: '/#kontakt', label: 'Kontakt' },
] as const

export function HeaderClient({ availability }: HeaderClientProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [hasOpenedMenu, setHasOpenedMenu] = useState(false)
  const [isBannerVisible, setIsBannerVisible] = useState(true)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  const openMenu = () => {
    setHasOpenedMenu(true)
    setIsMenuOpen(true)
  }

  const closeMenu = useCallback((returnFocus = true) => {
    setIsMenuOpen(false)
    if (returnFocus) requestAnimationFrame(() => menuButtonRef.current?.focus())
  }, [])

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur-sm supports-backdrop-filter:bg-background/60">
        {isBannerVisible && (
          <div className="border-b border-accent/40 bg-accent/15 text-foreground">
            <div className="container flex items-center justify-between gap-3 py-3">
              <div className="flex flex-1 items-center justify-center gap-2.5">
                <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-75 motion-safe:animate-ping" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent" />
                </span>
                <p className="text-center text-xs font-medium sm:text-sm">
                  <span className="font-bold">{availability.headline}</span>
                  <span className="mx-1.5 hidden sm:inline">|</span>
                  <br className="sm:hidden" />
                  {availability.detail}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsBannerVisible(false)}
                className="shrink-0 rounded p-1 text-foreground transition-colors hover:bg-accent/15"
                aria-label="Verfügbarkeitshinweis schließen"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
        <div className="container flex h-16 items-center max-[23rem]:px-4">
          <div className="flex items-center gap-2 lg:flex-1">
            <Link href="/" className="flex items-center gap-2">
              <Image
                src="/womenWithDogs.svg"
                alt="Pfotenpfadfinder Logo"
                width={40}
                height={40}
                className="h-8 w-auto"
              />
              <span className="font-gluten text-lg font-bold min-[23rem]:text-xl sm:text-2xl">
                PFOTENPFADFINDER
              </span>
            </Link>
          </div>

          <nav
            aria-label="Hauptnavigation"
            className="hidden flex-1 items-center justify-center lg:flex"
          >
            <div className="flex items-center gap-6">
              {NAVIGATION.map(item => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm font-medium transition-colors hover:text-primary"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>

          <div className="flex flex-1 items-center justify-end gap-4">
            <div className="hidden lg:block">
              <ModeToggle />
            </div>
            <button
              ref={menuButtonRef}
              type="button"
              className="rounded-md p-2 transition-colors hover:bg-accent/10 lg:hidden"
              onClick={isMenuOpen ? () => closeMenu() : openMenu}
              onPointerEnter={preloadMobileMenu}
              onFocus={preloadMobileMenu}
              aria-label={isMenuOpen ? 'Mobiles Menü schließen' : 'Mobiles Menü öffnen'}
              aria-controls="mobile-navigation-dialog"
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {hasOpenedMenu && <MobileMenuDrawer isOpen={isMenuOpen} onClose={closeMenu} />}
    </>
  )
}
