'use client'

import dynamic from 'next/dynamic'
import Link from 'next/link'
import { useGreeting } from '@/components/scout-greeting'
import { usePathname } from 'next/navigation'
import { Menu, X, Mail } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { HeaderThemeSwitch } from '@/components/mode-toggle'
import { Button } from '@/components/ui/button'
import { isDraft, previewLink } from '@/lib/hero-variants'
import { NAVIGATION } from '@/lib/navigation'

const loadMobileMenuDrawer = () => import('@/components/mobile-menu-drawer')
const MobileMenuDrawer = dynamic(loadMobileMenuDrawer, { ssr: false })

const PreviewSwitch = dynamic(() =>
  import('@/components/preview-switch').then(module => module.PreviewSwitch),
)

export function HeaderClient({ children }: { children: ReactNode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [hasOpenedMenu, setHasOpenedMenu] = useState(false)
  const [active, setActive] = useState('hero')
  const [scrolled, setScrolled] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const pathname = usePathname()
  const greeting = useGreeting()
  useEffect(() => {
    const sections =
      pathname !== '/' && !isDraft(pathname)
        ? []
        : [...NAVIGATION, { href: '/#kontakt' }]
            .filter(item => item.href.startsWith('/#'))
            .map(({ href }) => document.getElementById(href.slice(2)))
    const update = () => {
      setScrolled(window.scrollY > 0)
      const current = sections.findLast(
        section => section && section.getBoundingClientRect().top <= window.innerHeight * 0.35,
      )
      setActive(current?.id ?? 'hero')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [pathname])

  const closeMenu = useCallback((returnFocus = true) => {
    setIsMenuOpen(false)
    if (returnFocus) requestAnimationFrame(() => menuButtonRef.current?.focus())
  }, [])

  return (
    <>
      {isDraft(pathname) && <PreviewSwitch />}
      <header
        data-scrolled={scrolled}
        className="site-header sticky top-0 z-50 bg-background transition-[background-color,color,box-shadow] duration-200 ease-out data-[scrolled=true]:shadow-[0_1px_0_var(--border)]"
      >
        <div className="container flex h-(--header-height) items-center justify-between gap-2 max-[390px]:px-3 min-[390px]:max-sm:px-4 lg:max-xl:px-[3vw]">
          <Link
            prefetch={false}
            href={previewLink(pathname, '/#hero')}
            aria-label="Pfotenpfadfinder – Startseite"
            {...greeting}
            className="nav-brand inline-flex shrink-0"
          >
            {children}
          </Link>
          <nav
            aria-label="Hauptnavigation"
            className="hidden items-center gap-4 whitespace-nowrap lg:flex xl:gap-[min(1.9vw,2rem)]"
          >
            {NAVIGATION.map(item => (
              <Link
                prefetch={false}
                key={item.href}
                href={previewLink(pathname, item.href)}
                aria-current={
                  pathname === item.href
                    ? 'page'
                    : (pathname === '/' || isDraft(pathname)) && item.href === '/#' + active
                      ? 'location'
                      : undefined
                }
                className="group relative py-3 text-sm font-semibold transition-colors hover:text-accent xl:text-[.94rem]"
              >
                {item.label}
                <svg
                  viewBox="0 0 64 9"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-1 h-2 w-full origin-left scale-x-0 fill-blush transition-transform duration-200 ease-out group-hover:scale-x-100 group-aria-[current=location]:scale-x-100 group-aria-[current=page]:scale-x-100"
                >
                  <path d="M1 6Q25-2 61 3Q67 5 60 6Q30 4 2 9Z" />
                </svg>
              </Link>
            ))}
          </nav>
          <div className="flex shrink-0 items-center gap-1 min-[365px]:gap-2 min-[480px]:gap-3">
            <HeaderThemeSwitch />
            <Button
              asChild
              size="lg"
              variant="sunshine"
              className="header-contact max-[390px]:size-11 max-[390px]:p-0 max-[320px]:hidden min-[390px]:max-sm:px-3 lg:max-xl:px-3 lg:max-xl:text-sm"
            >
              <Link prefetch={false} href={previewLink(pathname, '/#kontakt')}>
                <Mail className="size-[1.2em] min-[390px]:max-sm:hidden" aria-hidden="true" />
                <span className="max-[390px]:sr-only">Kontakt</span>
              </Link>
            </Button>
            <button
              type="button"
              ref={menuButtonRef}
              className="-mr-2 rounded-sm p-2.5 hover:bg-secondary lg:hidden"
              onClick={() => {
                if (isMenuOpen) closeMenu()
                else {
                  setHasOpenedMenu(true)
                  setIsMenuOpen(true)
                }
              }}
              onPointerEnter={() => void loadMobileMenuDrawer()}
              onFocus={() => void loadMobileMenuDrawer()}
              aria-label={isMenuOpen ? 'Mobiles Menü schließen' : 'Mobiles Menü öffnen'}
              aria-controls="mobile-navigation-dialog"
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>
      {hasOpenedMenu && <MobileMenuDrawer isOpen={isMenuOpen} onClose={closeMenu} />}
    </>
  )
}
