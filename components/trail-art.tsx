import { SeasonArt } from '@/components/season-art'
import { cn } from '@/lib/utils'

export function HeartSketch({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 74 68"
      className={cn('text-blush', className)}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        d="M37 62C22 49-3 19 10 10Q21 2 34 27C35 2 57-3 64 10C74 25 48 47 37 62Z"
        strokeWidth="5"
      />
      <path d="M40 60Q56 42 65 28" strokeWidth="3" />
    </svg>
  )
}

export function Daisy({ className }: { className?: string }) {
  return (
    <SeasonArt className={className}>
      <svg viewBox="0 0 100 100" aria-hidden="true" className={className}>
        <g strokeWidth="2.8" className="stroke-ink">
          <path
            className="fill-paper"
            d="M37 29C15 4 53-10 56 24C67-6 97 17 70 35C107 18 105 63 74 55C104 69 81 99 62 70C77 106 29 104 42 71C21 103-2 68 27 58C-7 64-2 24 31 40C5 23 25 7 37 29Z"
          />
          <circle className="fill-honey" cx="51" cy="49" r="15" />
        </g>
      </svg>
    </SeasonArt>
  )
}

export function SunRays() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 52 49"
      className="absolute -top-[.31em] -right-[.81em] w-[.76em] fill-honey"
    >
      <path d="M4 28C1 28 3 19 6 6Q8 1 11 3T8 25Q7 29 4 28ZM17 33C14 31 22 22 35 12Q41 9 40 14L21 33Q18 35 17 33ZM25 45C23 41 36 38 47 37Q52 39 48 42Q28 48 25 45Z" />
    </svg>
  )
}

export type Trail = 'left' | 'right' | 'map'

export function TrailMargins({ side }: { side: Trail }) {
  return (
    <div
      aria-hidden="true"
      data-trail={side}
      className="trail-margins pointer-events-none absolute inset-0 overflow-hidden"
    />
  )
}
