'use client'

import { useEffect, useState } from 'react'

const pawCount = 20

export function ScrollProgress() {
  const [steps, setSteps] = useState(1)

  useEffect(() => {
    const wide = window.matchMedia('(min-width: 48rem)')
    let frame = 0

    const update = () => {
      frame = 0
      const root = document.documentElement
      const distance = root.scrollHeight - root.clientHeight
      const progress = distance > 0 ? Math.max(0, window.scrollY / distance) : 0
      setSteps(Math.min(pawCount, 1 + Math.floor(progress * pawCount)))
    }
    const schedule = () => {
      if (wide.matches && !frame) frame = requestAnimationFrame(update)
    }

    // An opened FAQ or the calculator can change the remaining distance without scrolling.
    const resize = new ResizeObserver(schedule)
    resize.observe(document.body)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    schedule()
    return () => {
      resize.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className="paw-trail pointer-events-none fixed top-(--header-height) right-[clamp(.65rem,1.3vw,1.5rem)] bottom-0 z-30 hidden w-3.5 flex-col justify-between py-5 text-accent opacity-40 md:flex"
    >
      {Array.from({ length: pawCount }, (_, index) => (
        <span
          key={index}
          className="h-[4%] max-h-5 w-full bg-current mask-[url(/scroll-paw.svg)] mask-contain mask-center mask-no-repeat odd:rotate-165 even:rotate-195 motion-safe:transition-opacity motion-safe:duration-300"
          style={{ opacity: index < steps ? 0.4 + (index / pawCount) * 0.6 : 0.1 }}
        />
      ))}
    </div>
  )
}
