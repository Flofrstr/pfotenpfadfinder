'use client'

import { useEffect, useState, type ReactNode } from 'react'

export function useGreeting() {
  const [pose, setPose] = useState<'peek' | 'still'>()
  useEffect(() => {
    if (!pose) return undefined
    const reset = window.setTimeout(() => setPose(undefined), 1300)
    return () => window.clearTimeout(reset)
  }, [pose])
  return {
    'data-greeting': pose,
    onClick: (event: { detail: number }) => setPose(event.detail === 0 ? 'still' : 'peek'),
  }
}

export function ScoutGreeting({ children }: { children: ReactNode }) {
  const greeting = useGreeting()
  return (
    <g
      className="scout-trigger"
      role="button"
      aria-label="Pfadfinderhund begrüßen"
      tabIndex={0}
      {...greeting}
      onKeyDown={e => {
        if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault()
          if (!e.repeat) greeting.onClick(e)
        }
      }}
    >
      {children}
    </g>
  )
}
