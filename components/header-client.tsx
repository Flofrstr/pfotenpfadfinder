'use client'

import dynamic from 'next/dynamic'
import { SiteLink } from '@/components/site-link'
import MobileMenuDrawer from '@/components/mobile-menu-drawer'
import { useGreeting } from '@/components/scout-greeting'
import { usePathname, useRouter } from 'next/navigation'
import { Menu, X, Mail } from 'lucide-react'
import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { HeaderThemeSwitch } from '@/components/mode-toggle'
import { Button } from '@/components/ui/button'
import { isDraft, previewLink } from '@/lib/hero-variants'
import { navigationFor } from '@/lib/navigation'

const PreviewSwitch = dynamic(() =>
  import('@/components/preview-switch').then(module => module.PreviewSwitch),
)

interface HeaderClientProps {
  children: ReactNode
}

// Keep native hash navigation, including history, focus and repeated links.
// Avoid scrolling through many screens of photos to reach a distant section.
function useAnchorScrolling() {
  useEffect(() => {
    const root = document.documentElement
    let frame = 0
    const restore = () => {
      delete root.dataset.instantAnchor
    }
    const prepare = (event: MouseEvent) => {
      if (
        !(event.target instanceof Element) ||
        event.button !== 0 ||
        event.altKey ||
        event.shiftKey ||
        event.ctrlKey ||
        event.metaKey
      )
        return
      const link = event.target.closest('a[href*="#"]')
      if (
        !(link instanceof HTMLAnchorElement) ||
        link.origin !== location.origin ||
        link.pathname !== location.pathname ||
        link.target ||
        link.hasAttribute('download')
      )
        return
      const target = document.getElementById(link.hash.slice(1))
      if (target instanceof HTMLDetailsElement) target.open = true
      if (
        !target ||
        (event.detail !== 0 &&
          Math.abs(target.getBoundingClientRect().top) < 2 * window.innerHeight)
      )
        return

      root.dataset.instantAnchor = ''
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(restore)
    }
    document.addEventListener('click', prepare, true)
    return () => {
      document.removeEventListener('click', prepare, true)
      cancelAnimationFrame(frame)
      restore()
    }
  }, [])
}

export function HeaderClient({ children }: HeaderClientProps) {
  useAnchorScrolling()
  const [menu, setMenu] = useState<'keyboard' | 'pointer' | null>(null)
  const isMenuOpen = menu !== null
  const [active, setActive] = useState('hero')
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()
  const router = useRouter()
  const navigation = navigationFor(pathname)
  const greeting = useGreeting()

  // Old bookmarks carry a fragment, which is never sent to the server.
  useEffect(() => {
    if (pathname !== '/' && !isDraft(pathname)) return undefined
    const redirect = () => {
      const { hash, search } = window.location
      if (hash === '#geschichte') {
        const story = document.getElementById('geschichte')
        if (story instanceof HTMLDetailsElement) story.open = true
      }
      if (['#preise', '#warum-ich', '#faq'].includes(hash))
        router.replace('/hundebetreuung' + search + hash)
    }
    redirect()
    window.addEventListener('hashchange', redirect)
    return () => window.removeEventListener('hashchange', redirect)
  }, [pathname, router])

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 64rem)')
    const sections = [...navigation.map(item => item.id), 'kontakt'].filter(
      id => previewLink(pathname, '/#' + id) === pathname + '#' + id,
    )
    let frame = 0
    const update = () => {
      frame = 0
      setScrolled(window.scrollY > 0)
      if (!desktop.matches) return
      const threshold = window.innerHeight * 0.35
      const current = sections.findLast(id => {
        const section = document.getElementById(id)
        return section && section.getBoundingClientRect().top <= threshold
      })
      setActive(current ?? 'hero')
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [pathname, navigation])

  return (
    <>
      {isDraft(pathname) && <PreviewSwitch />}
      <header
        data-scrolled={scrolled}
        className="site-header @container sticky top-0 z-50 bg-background transition-[background-color,color,box-shadow] duration-200 ease-out data-[scrolled=true]:shadow-[0_1px_0_var(--border)]"
      >
        <div className="container flex h-(--header-height) items-center justify-between gap-2 lg:max-xl:px-[3vw] @max-[390px]:px-3 @min-[390px]:max-sm:px-4">
          <SiteLink
            href="/#hero"
            aria-label="Pfotenpfadfinder – Startseite"
            {...greeting}
            className="nav-brand inline-flex shrink-0"
          >
            {children}
          </SiteLink>
          <nav
            aria-label="Hauptnavigation"
            className="hidden items-center gap-4 whitespace-nowrap lg:flex xl:gap-[min(1.9vw,2rem)]"
          >
            {navigation.map(item => (
              <SiteLink
                key={item.id}
                href={'/#' + item.id}
                aria-current={item.id === active ? 'location' : undefined}
                className="group relative py-3 text-sm font-semibold transition-colors hover:text-accent xl:text-[.94rem]"
              >
                {item.label}
                <svg
                  viewBox="0 0 64 9"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-1 h-2 w-full origin-left scale-x-0 fill-blush transition-transform duration-200 ease-out group-hover:scale-x-100 group-aria-[current=location]:scale-x-100"
                >
                  <path d="M1 6Q25-2 61 3Q67 5 60 6Q30 4 2 9Z" />
                </svg>
              </SiteLink>
            ))}
          </nav>
          <div className="flex shrink-0 items-center gap-1 @min-[365px]:gap-2 @min-[480px]:gap-3">
            <HeaderThemeSwitch />
            <Button
              asChild
              size="lg"
              variant="sunshine"
              className="header-contact lg:max-xl:px-3 lg:max-xl:text-sm @max-[390px]:size-11 @max-[390px]:p-0 @max-[320px]:hidden @min-[390px]:max-sm:px-3"
            >
              <SiteLink href="/#kontakt">
                <Mail className="size-[1.2em] @min-[390px]:max-sm:hidden" aria-hidden="true" />
                <span className="@max-[390px]:sr-only">Kontakt</span>
              </SiteLink>
            </Button>
            <button
              type="button"
              className="-mr-2 grid size-11 shrink-0 place-items-center rounded-sm hover:bg-secondary lg:hidden"
              onClick={event => setMenu(event.detail === 0 ? 'keyboard' : 'pointer')}
              aria-haspopup="dialog"
              aria-label={isMenuOpen ? 'Mobiles Menü schließen' : 'Mobiles Menü öffnen'}
              aria-controls="mobile-navigation-dialog"
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>
      {menu && (
        <MobileMenuDrawer
          navigation={navigation}
          keyboard={menu === 'keyboard'}
          onClose={() => setMenu(null)}
          logo={children}
        />
      )}
    </>
  )
}
