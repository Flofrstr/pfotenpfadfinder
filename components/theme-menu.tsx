'use client'

import { useRef, type ReactElement } from 'react'
import { useTheme } from '@/components/theme-provider'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

export default function ThemeMenu({ children }: { children: ReactElement }) {
  const firstItem = useRef<HTMLDivElement>(null)
  const { theme, setTheme } = useTheme()
  return (
    <DropdownMenu defaultOpen modal={false}>
      <DropdownMenuTrigger asChild>{children}</DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        onFocus={event => {
          if (event.target === event.currentTarget) firstItem.current?.focus()
        }}
      >
        <DropdownMenuRadioGroup value={theme} onValueChange={setTheme} aria-label="Farbschema">
          <DropdownMenuRadioItem ref={firstItem} value="light">
            Hell
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="dark">Dunkel</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="system">System</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
