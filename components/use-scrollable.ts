'use client'

import { useLayoutEffect, useState, type RefObject } from 'react'

// WebKit needs an explicit tab stop for keyboard scrolling. Skip it when all content fits.
export function useScrollable(ref: RefObject<HTMLElement | null>) {
  const [overflow, setOverflow] = useState(false)
  useLayoutEffect(() => {
    const element = ref.current
    if (!element) return undefined
    const measure = () =>
      setOverflow(
        element.scrollHeight > element.clientHeight || element.scrollWidth > element.clientWidth,
      )
    const resize = new ResizeObserver(measure)
    resize.observe(element)
    for (const child of element.children) resize.observe(child)
    return () => resize.disconnect()
  })
  return overflow ? 0 : undefined
}
