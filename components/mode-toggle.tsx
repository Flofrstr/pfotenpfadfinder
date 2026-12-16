'use client'

import { Moon, MoonStar, Sun } from 'lucide-react'
import { useTheme } from '@/components/theme-provider'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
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

export function ModeToggle() {
  const { setTheme, theme } = useTheme()
  const mounted = useHydrated()

  if (!mounted) {
    return (
      <Button variant="outline" size="icon" disabled>
        <Sun className="size-[1.2rem]" aria-hidden="true" />
        <span className="sr-only">Theme wechseln</span>
      </Button>
    )
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon">
          <Sun
            className="size-[1.2rem] scale-100 rotate-0 motion-safe:transition-transform dark:scale-0 dark:-rotate-90"
            aria-hidden="true"
          />
          <Moon
            className="absolute size-[1.2rem] scale-0 rotate-90 motion-safe:transition-transform dark:scale-100 dark:rotate-0"
            aria-hidden="true"
          />
          <span className="sr-only">Theme wechseln</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuRadioGroup value={theme} onValueChange={setTheme} aria-label="Farbschema">
          <DropdownMenuRadioItem value="light">Hell</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="dark">Dunkel</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="system">System</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
