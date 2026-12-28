import { SeasonArt } from '@/components/season-art'
import { cn } from '@/lib/utils'

interface MotifProps {
  className?: string
}

export function Daisies({ className }: MotifProps) {
  return (
    <SeasonArt className={className} landscape>
      <svg
        aria-hidden="true"
        viewBox="0 0 132 95"
        className={cn('text-ink', className)}
        stroke="currentColor"
        fill="none"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M54 88Q53 51 35 31M67 89Q68 67 85 51M19 85l-9-9m16 7-5-12m77 13 7-10m1 11 12-5" />
        <path
          className="fill-sage"
          d="M52 78Q32 78 30 55Q50 62 52 78ZM51 66Q48 42 65 39Q65 55 51 66ZM70 83Q76 67 92 71Q85 85 70 83Z"
        />
        <path
          className="fill-paper"
          d="M22 18C17 3 35 0 37 16C44 2 58 16 45 24C65 24 59 44 43 34C49 51 31 54 30 37C22 53 7 39 22 31C4 33 4 14 22 18Z"
        />
        <circle cx="33" cy="27" r="7" className="fill-honey" />
        <path
          className="fill-paper"
          d="M78 39C77 26 90 26 90 38C100 28 108 41 96 45C109 49 103 61 91 54C91 68 78 65 79 53C65 62 62 46 75 46Q61 34 78 39Z"
        />
        <circle cx="85" cy="46" r="5.6" className="fill-honey" />
      </svg>
    </SeasonArt>
  )
}

// The hills stretch to the edge of the page, the flowers keep their proportions.
export function MeadowEdge({ className }: MotifProps) {
  return (
    <div aria-hidden="true" className={cn('relative h-[clamp(4rem,8vw,8rem)]', className)}>
      <svg
        className="absolute inset-0 size-full fill-grass"
        viewBox="0 0 1440 108"
        preserveAspectRatio="none"
      >
        <path d="M0 50Q196 84 411 56C753 6 963 105 1222 50Q1364 23 1440 40V114H0Z" />
      </svg>
      <Daisies className="meadow-flowers absolute top-0 right-[10%] h-[78%] -scale-x-100" />
    </div>
  )
}
