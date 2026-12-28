'use client'

import { useEffect, useState } from 'react'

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
