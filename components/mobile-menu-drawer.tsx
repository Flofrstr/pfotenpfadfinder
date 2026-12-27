'use client'

import { Monitor, Moon, Sun, X } from 'lucide-react'
import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { SiteLink } from '@/components/site-link'
import { useTheme } from '@/components/theme-provider'

interface MobileMenuDrawerProps {
  navigation: { id: string; label: string }[]
  keyboard: boolean
  onClose: () => void
  logo: ReactNode
  dog: ReactNode
}

export default function MobileMenuDrawer({
  keyboard,
  onClose,
  logo,
  dog,
  navigation,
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
      aria-labelledby="mobile-navigation-title"
      data-keyboard={keyboard}
      onClose={onClose}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none bg-background p-0 text-foreground shadow-xl backdrop:bg-ink/50"
    >
      <div className="flex h-full flex-col">
        <div className="flex h-20 shrink-0 items-center border-b px-4 [@media(max-height:41rem)]:h-16">
          <div className="flex flex-1 items-center gap-2">
            <div id="mobile-navigation-title">{logo}</div>
          </div>
          <button
            type="button"
            onClick={close}
            className="grid size-11 shrink-0 place-items-center rounded-sm transition-colors hover:bg-accent/10"
            aria-label="Mobiles Menü schließen"
          >
            <X className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>

        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain px-4 py-8 min-[375px]:px-6 [@media(max-height:41rem)]:py-2">
          <nav
            aria-label="Mobile Hauptnavigation"
            className="my-auto grid shrink-0 gap-2 pb-6 short-landscape:grid-cols-2 [@media(max-height:41rem)]:gap-y-0 [@media(max-height:41rem)]:pb-2"
          >
            {[...navigation, { id: 'kontakt', label: 'Kontakt' }].map(item => (
              <SiteLink
                key={item.id}
                href={'/#' + item.id}
                className="grid min-h-11 w-full place-items-center py-2 text-center font-gluten text-[min(7.5vw,1.875rem)] leading-[1.2] font-bold wrap-anywhere transition-colors hover:text-primary short-landscape:text-[min(3.9vw,1.6rem)] [@media(max-height:41rem)]:py-1"
                onClick={close}
              >
                {item.label}
              </SiteLink>
            ))}
          </nav>
          {dog}
          <div className="mx-auto flex w-full max-w-sm flex-col gap-3 border-t pt-5 text-center [@media(max-height:41rem)]:pt-2">
            <span className="text-sm text-muted-foreground short-landscape:sr-only">
              Farbschema
            </span>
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
      className={`flex flex-1 items-center justify-center gap-2 rounded-sm border py-3 transition-colors ${
        selected
          ? 'border-primary bg-primary/10 text-primary'
          : 'border-border hover:border-primary hover:bg-primary/10'
      }`}
    >
      <Icon className="h-5 w-5" aria-hidden="true" />
      <span className="text-sm font-medium">{label}</span>
    </button>
  )
}
