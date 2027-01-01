'use client'

import { createContext, useContext, useState } from 'react'
import {
  ThemeProvider as NextThemesProvider,
  useTheme as useNextTheme,
  type ThemeProviderProps,
} from 'next-themes'

const ThemeSelection = createContext<((value: string) => void) | null>(null)

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  // Keep a manual choice in the shared layout only. next-themes handles the
  // first paint and system changes, without reading the old saved "theme".
  const [selection, setSelection] = useState('system')
  return (
    <NextThemesProvider
      {...props}
      storageKey="pfotenpfadfinder-system"
      forcedTheme={selection === 'system' ? undefined : selection}
    >
      <ThemeSelection value={setSelection}>{children}</ThemeSelection>
    </NextThemesProvider>
  )
}

export function useTheme() {
  const setTheme = useContext(ThemeSelection)
  const { forcedTheme, resolvedTheme } = useNextTheme()
  if (!setTheme) throw new Error('Das Farbschema benötigt einen ThemeProvider.')
  return { theme: forcedTheme ?? 'system', resolvedTheme: forcedTheme ?? resolvedTheme, setTheme }
}
