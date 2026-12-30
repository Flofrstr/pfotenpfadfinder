'use client'

import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'

const State = createContext<{
  opened: ReadonlySet<string>
  toggle: (key: string, open: boolean) => void
} | null>(null)

export function FAQHistory({ children }: { children: ReactNode }) {
  const [opened, setOpened] = useState(new Set<string>())
  const value = useMemo(
    () => ({
      opened,
      toggle(key: string, open: boolean) {
        setOpened(previous => {
          if (previous.has(key) === open) return previous
          const next = new Set(previous)
          if (open) next.add(key)
          else next.delete(key)
          return next
        })
      },
    }),
    [opened],
  )
  return <State.Provider value={value}>{children}</State.Provider>
}

export function FAQDetails({
  name,
  children,
  className,
}: {
  name: string
  children: ReactNode
  className: string
}) {
  const history = useContext(State)
  return (
    <details
      className={className}
      open={history?.opened.has(name)}
      onToggle={event => history?.toggle(name, event.currentTarget.open)}
    >
      {children}
    </details>
  )
}
