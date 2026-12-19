'use client'

import { Moon, MoonStar, Sun } from 'lucide-react'
import { useTheme } from '@/components/theme-provider'
import { Button } from '@/components/ui/button'
import dynamic from 'next/dynamic'
import { useState } from 'react'
import { useHydrated } from '@/components/use-hydrated'

export function HeaderThemeSwitch() {
  const ready = useHydrated()
  const { resolvedTheme, setTheme } = useTheme()
  const dark = resolvedTheme === 'dark'

  return (
    <span className="inline-flex size-11 shrink-0 sm:size-12">
      {ready && (
        <button
          type="button"
          role="switch"
          aria-label="Dunkelmodus"
          aria-checked={dark}
          title={dark ? 'Zum hellen Modus wechseln' : 'Zum dunklen Modus wechseln'}
          onClick={() => setTheme(dark ? 'light' : 'dark')}
          className="header-theme grid size-full place-items-center rounded-sm border border-border bg-card text-ink transition-[background-color,border-color,scale] duration-150 ease-out hover:bg-secondary motion-safe:active:scale-[.97] dark:text-sunshine"
        >
          {dark ? (
            <Sun aria-hidden="true" className="size-6 fill-sunshine" strokeWidth={1.8} />
          ) : (
            <MoonStar
              aria-hidden="true"
              className="size-[1.4rem] fill-sunshine"
              strokeWidth={1.8}
            />
          )}
        </button>
      )}
    </span>
  )
}

const loadThemeMenu = () => import('@/components/theme-menu')
const ThemeMenu = dynamic(loadThemeMenu, { ssr: false, loading: () => <ThemeButton disabled /> })

function ThemeButton({ disabled, onOpen }: { disabled?: boolean; onOpen?: () => void }) {
  return (
    <Button
      variant="outline"
      size="icon"
      disabled={disabled}
      aria-label="Theme wechseln"
      aria-haspopup="menu"
      aria-expanded={false}
      onFocus={() => void loadThemeMenu()}
      onPointerEnter={() => void loadThemeMenu()}
      onClick={onOpen}
      onKeyDown={event => {
        if (event.key === 'ArrowDown') {
          event.preventDefault()
          onOpen?.()
        }
      }}
    >
      <ThemeIcon />
    </Button>
  )
}

function ThemeIcon() {
  return (
    <>
      <Sun className="size-5 dark:hidden" aria-hidden="true" />
      <Moon className="hidden size-5 dark:block" aria-hidden="true" />
    </>
  )
}

export function ModeToggle() {
  const mounted = useHydrated()
  const [activated, setActivated] = useState(false)
  if (!activated) {
    return <ThemeButton disabled={!mounted} onOpen={() => setActivated(true)} />
  }
  return (
    <ThemeMenu>
      <Button variant="outline" size="icon" aria-label="Theme wechseln">
        <ThemeIcon />
      </Button>
    </ThemeMenu>
  )
}
