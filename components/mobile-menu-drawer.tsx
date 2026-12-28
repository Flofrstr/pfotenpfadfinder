'use client'

import { Mail, Monitor, Moon, Sun, X } from 'lucide-react'
import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { NavigationBar, SectionLinks } from '@/components/section-links'
import { SiteLink } from '@/components/site-link'
import { useTheme } from '@/components/theme-provider'
import { Button } from '@/components/ui/button'
import type { NavigationItem } from '@/lib/navigation'
import { cn } from '@/lib/utils'

interface MobileMenuDrawerProps {
  navigation: readonly NavigationItem[]
  active: string
  keyboard: boolean
  onClose: () => void
  logo: ReactNode
}

export default function MobileMenuDrawer({
  keyboard,
  onClose,
  logo,
  navigation,
  active,
}: MobileMenuDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const { setTheme, theme } = useTheme()
  const close = () => dialogRef.current?.close()

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return undefined
    const desktop = window.matchMedia('(min-width: 64rem)')
    const closeOnDesktop = () => {
      if (desktop.matches) dialog.close()
    }
    dialog.showModal()
    closeOnDesktop()
    desktop.addEventListener('change', closeOnDesktop)
    return () => desktop.removeEventListener('change', closeOnDesktop)
  }, [])

  return (
    <dialog
      ref={dialogRef}
      id="mobile-navigation-dialog"
      aria-modal="true"
      aria-label="Menü"
      data-keyboard={keyboard}
      onClose={onClose}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none bg-background p-0 text-foreground shadow-xl backdrop:bg-ink/50"
    >
      <div className="@container flex h-full flex-col">
        <NavigationBar className="border-b">
          <button
            type="button"
            onClick={close}
            className="order-last -mr-2 grid size-11 shrink-0 place-items-center rounded-sm transition-colors hover:bg-secondary"
            aria-label="Mobiles Menü schließen"
          >
            <X className="h-6 w-6" aria-hidden="true" />
          </button>
          <SiteLink href="/#hero" aria-label="Pfotenpfadfinder – Startseite" onClick={close}>
            {logo}
          </SiteLink>
        </NavigationBar>

        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain px-5 pt-6 pb-8 short-landscape:py-0 [@media(max-height:41rem)]:py-2">
          <nav
            aria-label="Mobile Hauptnavigation"
            className="mx-auto my-auto grid w-full max-w-sm shrink-0 gap-y-[clamp(.75rem,2svh,1.5rem)] pb-8 text-center font-gluten text-[clamp(1.5rem,7.5vw,2rem)] leading-[1.15] font-bold tracking-tight short-landscape:max-w-2xl short-landscape:grid-cols-2 short-landscape:gap-x-5 short-landscape:text-[min(3.9vw,1.5rem)] short-landscape:[&>.menu-contact]:h-10 short-landscape:[&>.section-link]:min-h-10 [@media(max-height:41rem)]:gap-y-1 [@media(max-height:41rem)]:pb-3"
          >
            <SectionLinks navigation={navigation} active={active} onNavigate={close} />
            <Button
              asChild
              size="lg"
              variant="sunshine"
              className="menu-contact mt-3 w-full max-w-[16rem] justify-self-center font-sans text-base tracking-normal short-landscape:mt-0 short-landscape:max-w-40 short-landscape:odd:col-span-2"
            >
              <SiteLink
                href="/#kontakt"
                aria-current={active === 'kontakt' ? 'location' : undefined}
                onClick={close}
              >
                <Mail className="size-5" aria-hidden="true" />
                <span className="pen-mark">Kontakt</span>
              </SiteLink>
            </Button>
          </nav>
          <div className="mx-auto w-full max-w-sm shrink-0 border-t pt-6 [@media(max-height:41rem)]:pt-2">
            <div className="flex gap-2" role="group" aria-label="Farbschema auswählen">
              <ThemeButton
                label="Hell"
                selected={theme === 'light'}
                onClick={() => setTheme('light')}
                icon={Sun}
              />
              <ThemeButton
                label="Dunkel"
                selected={theme === 'dark'}
                onClick={() => setTheme('dark')}
                icon={Moon}
              />
              <ThemeButton
                label="Auto"
                selected={theme === 'system'}
                onClick={() => setTheme('system')}
                icon={Monitor}
              />
            </div>
          </div>
        </div>
      </div>
    </dialog>
  )
}

interface ThemeButtonProps {
  label: string
  selected: boolean
  onClick: () => void
  icon: typeof Sun
}

function ThemeButton({ label, selected, onClick, icon: Icon }: ThemeButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={cn(
        'flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-sm border transition-colors sm:gap-2',
        selected
          ? 'border-primary bg-primary/10 text-primary'
          : 'border-border hover:border-primary hover:bg-primary/10',
      )}
    >
      <Icon className="h-5 w-5" aria-hidden="true" />
      <span className="text-sm font-medium">{label}</span>
    </button>
  )
}
