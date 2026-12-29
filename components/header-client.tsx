'use client'

import dynamic from 'next/dynamic'
import { SiteLink } from '@/components/site-link'
import { NavigationBar, SectionLinks } from '@/components/section-links'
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
    // The offers have two page links instead of an anchor. Include their section
    // in the scroll order so the preceding link doesn't stay highlighted.
    const sections = Array.from(document.querySelectorAll('main > section.page-section')).filter(
      section => previewLink(pathname, '/#' + section.id) === pathname + '#' + section.id,
    )
    let frame = 0
    const update = () => {
      frame = 0
      setScrolled(window.scrollY > 0)
      const threshold = Math.max(100, window.innerHeight * 0.35)
      const current = sections.findLast(section => section.getBoundingClientRect().top <= threshold)
      setActive(current?.id ?? 'hero')
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    window.addEventListener('hashchange', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      window.removeEventListener('hashchange', schedule)
    }
  }, [pathname])

  return (
    <>
      {isDraft(pathname) && <PreviewSwitch />}
      <header
        data-scrolled={scrolled}
        className="site-header @container sticky top-0 z-50 bg-background transition-[background-color,color,box-shadow] duration-200 ease-out data-[scrolled=true]:shadow-[0_1px_0_var(--border)]"
      >
        <NavigationBar className="lg:max-w-[98rem] lg:gap-[clamp(1rem,10vw-7.5rem,2.5rem)]">
          <SiteLink
            href="/#hero"
            aria-label="Pfotenpfadfinder – Startseite"
            {...greeting}
            className="nav-brand inline-flex shrink-0 min-[72rem]:max-xl:[&>span]:text-[1.7rem] lg:max-[72rem]:[&>span>span]:sr-only"
          >
            {children}
          </SiteLink>
          <nav
            aria-label="Hauptnavigation"
            className="hidden flex-1 items-center justify-evenly gap-4 text-sm font-semibold whitespace-nowrap lg:flex min-[85rem]:text-[.94rem]"
          >
            <SectionLinks navigation={navigation} active={active} />
          </nav>
          <div className="flex shrink-0 items-center gap-1 @min-[365px]:gap-2 @min-[480px]:gap-3 @min-[85rem]:gap-4">
            <HeaderThemeSwitch />
            <Button
              asChild
              size="lg"
              variant="sunshine"
              className="header-contact lg:max-xl:text-sm lg:max-[75rem]:size-12 lg:max-[75rem]:p-0 min-[75rem]:max-xl:px-3 @max-[390px]:size-11 @max-[390px]:p-0 @max-[320px]:hidden @min-[390px]:max-sm:px-3"
            >
              <SiteLink
                href="/#kontakt"
                aria-current={active === 'kontakt' ? 'location' : undefined}
              >
                <Mail className="size-[1.2em] @min-[390px]:max-sm:hidden" aria-hidden="true" />
                <span className="pen-mark lg:max-[75rem]:sr-only @max-[390px]:sr-only">
                  Kontakt
                </span>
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
        </NavigationBar>
      </header>
      {menu && (
        <MobileMenuDrawer
          navigation={navigation}
          active={active}
          keyboard={menu === 'keyboard'}
          onClose={() => setMenu(null)}
          logo={children}
        />
      )}
    </>
  )
}
