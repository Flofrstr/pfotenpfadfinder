'use client'

import { cn } from '@/lib/utils'
import { useTheme } from '@/components/theme-provider'
import { useHydrated } from '@/components/use-hydrated'
import { useScene } from '@/components/scene-clock'

interface SkyToggleProps {
  className: string
}

export function SkyToggle({ className }: SkyToggleProps) {
  const { resolvedTheme, setTheme } = useTheme()
  const ready = useHydrated()
  const { night } = useScene()
  const label =
    ready && resolvedTheme === 'dark'
      ? 'Helles Farbschema einschalten'
      : 'Dunkles Farbschema einschalten'

  return (
    <button
      type="button"
      disabled={!ready}
      data-sky={night ? 'night' : 'day'}
      aria-label={label}
      title={label}
      onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
      className={cn(
        'sky-toggle absolute z-10 aspect-square rounded-full motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out motion-safe:active:scale-95',
        className,
      )}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 116 110"
        className="size-full text-ink"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <g className={night ? 'hidden' : undefined}>
          <path className="fill-honey" d="M92 57C92 105 19 102 21 55C23 8 95 11 92 57Z" />
          <path d="M57 5l1 9M78 11l-5 8M94 24l-7 6M105 44l-9 2M108 66l-10-2M99 84l-8-6M80 99l-5-8M57 105l1-9M34 99l4-9M16 85l7-7M6 65l9-2M6 44l10 2M16 26l7 6M35 10l5 8" />
          <path d="M37 53q5 8 11 0m18 0q5 8 11 0M51 64q6 6 13-1" strokeWidth="2.6" />
          <path className="stroke-paper" d="M32 43q3-9 15-12" strokeWidth="2.5" />
        </g>
        <g className={night ? undefined : 'hidden'}>
          <path
            d="M72 12C16 9 10 92 64 94Q89 95 101 74C54 88 35 37 72 12Z"
            className="fill-honey"
          />
          <path d="M34 57q3 7 9 1M40 68q5 5 9 0" strokeWidth="2.6" />
          <path
            d="M89 18q-1 16-14 18 13 0 14 15 0-13 13-15-12-2-13-18M15 14q0 11-9 12 9 0 9 10 1-10 9-10-9-2-9-12"
            className="fill-paper"
            strokeWidth="2.1"
          />
        </g>
      </svg>
    </button>
  )
}
