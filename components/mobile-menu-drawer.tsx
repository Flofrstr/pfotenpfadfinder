'use client'

import { AnimatePresence, m as motion, useReducedMotion } from 'motion/react'
import { Monitor, Moon, Sun, X } from 'lucide-react'
import { SleepyDog } from '@/components/dog-illustrations'
import { Wordmark } from '@/components/brand'
import { usePathname } from 'next/navigation'
import { previewLink } from '@/lib/hero-variants'
import { NAVIGATION } from '@/lib/navigation'
import Link from 'next/link'
import { useTheme } from '@/components/theme-provider'
import { useEffect, useRef } from 'react'

import { MotionProvider } from '@/components/ui/motion-provider'

interface MobileMenuDrawerProps {
  isOpen: boolean
  onClose: (returnFocus?: boolean) => void
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

export default function MobileMenuDrawer(props: MobileMenuDrawerProps) {
  return (
    <MotionProvider>
      <MobileMenuDrawerContent {...props} />
    </MotionProvider>
  )
}

function MobileMenuDrawerContent({ isOpen, onClose }: MobileMenuDrawerProps) {
  const pathname = usePathname()
  const reduceMotion = useReducedMotion()
  const { setTheme, theme } = useTheme()
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isOpen) return undefined

    const desktop = window.matchMedia('(min-width: 64rem)')
    const closeOnDesktop = () => {
      if (desktop.matches) onClose(false)
    }
    closeOnDesktop()
    desktop.addEventListener('change', closeOnDesktop)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const focusFrame = requestAnimationFrame(() => closeButtonRef.current?.focus())

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }

      if (event.key !== 'Tab' || !dialogRef.current) return
      const focusableElements = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      )
      const first = focusableElements.at(0)
      const last = focusableElements.at(-1)
      if (!first || !last) return

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      cancelAnimationFrame(focusFrame)
      desktop.removeEventListener('change', closeOnDesktop)
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [isOpen, onClose])

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.18 }}
            className="fixed inset-0 z-50 bg-ink/50 lg:hidden"
            onClick={() => onClose()}
            aria-hidden="true"
          />

          <motion.div
            ref={dialogRef}
            id="mobile-navigation-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="mobile-navigation-title"
            initial={{ x: reduceMotion ? 0 : '100%' }}
            animate={{ x: 0 }}
            exit={{ x: reduceMotion ? 0 : '100%' }}
            transition={{ duration: reduceMotion ? 0 : 0.22, ease: [0.23, 1, 0.32, 1] }}
            className="fixed top-0 right-0 z-50 h-dvh w-full bg-background shadow-xl lg:hidden"
          >
            <div className="flex h-full flex-col">
              <div className="flex h-20 shrink-0 items-center border-b px-4">
                <div className="flex flex-1 items-center gap-2">
                  <div id="mobile-navigation-title">
                    <Wordmark />
                  </div>
                </div>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => onClose()}
                  className="grid size-11 shrink-0 place-items-center rounded-sm transition-colors hover:bg-accent/10"
                  aria-label="Mobiles Menü schließen"
                >
                  <X className="h-6 w-6" aria-hidden="true" />
                </button>
              </div>

              <div className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain px-4 py-8 min-[375px]:px-6">
                <nav
                  aria-label="Mobile Hauptnavigation"
                  className="my-auto flex shrink-0 flex-col gap-2 pb-6"
                >
                  {[...NAVIGATION, { href: '/#kontakt', label: 'Kontakt' }].map(item => (
                    <Link
                      prefetch={false}
                      key={item.href}
                      href={previewLink(pathname, item.href)}
                      className="min-h-11 w-full py-2 text-center font-gluten text-[min(7.5vw,1.875rem)] leading-[1.2] font-bold wrap-anywhere transition-colors hover:text-primary"
                      onClick={() => onClose(false)}
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>
                <SleepyDog className="mx-auto hidden h-20 shrink-0 [@media(min-height:48rem)]:block" />
                <div className="mx-auto flex w-full max-w-sm flex-col gap-3 border-t pt-5 text-center">
                  <span className="text-sm text-muted-foreground">Farbschema</span>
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
          </motion.div>
        </>
      )}
    </AnimatePresence>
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
