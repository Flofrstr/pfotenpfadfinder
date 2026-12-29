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

function PawImprint() {
  return (
    <>
      <ellipse cx="0" cy="0" rx="4" ry="6" />
      <ellipse cx="11" cy="-4" rx="4.3" ry="6.8" />
      <ellipse cx="22" cy="-1" rx="4" ry="6" />
      <ellipse cx="30" cy="7" rx="3.6" ry="5.6" />
      <path d="M4 13Q14 2 21 13C28 23 25 29 18 27Q13 24 6 25C-4 26-4 19 4 13Z" />
    </>
  )
}

// The path enters the photographs from the left. The contour lines stay in
// the outer margins so they never run through Michelle's introduction.
export function TrailMargins() {
  return (
    <div
      aria-hidden="true"
      className="trail-margins pointer-events-none absolute inset-0 overflow-hidden text-fern"
    >
      <svg
        viewBox="0 0 760 470"
        fill="none"
        stroke="currentColor"
        className="absolute top-1/2 right-[calc(50%+28.5rem)] hidden w-[clamp(24.5rem,100%-56rem,54rem)] -translate-y-1/2 xl:block"
      >
        <path
          d="M-20 312 C90 317 115 207 215 210 C318 212 316 311 258 300 C212 291 248 149 369 138 Q398 137 403 145"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="9 13"
          opacity=".39"
        />
        <path
          d="M532 220 C582 245 604 181 664 193 S700 234 774 176"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="9 13"
          opacity=".39"
        />
        <g fill="currentColor" stroke="none">
          <g transform="translate(437 154) rotate(40) scale(.85)" opacity=".55">
            <PawImprint />
          </g>
          <g transform="translate(493 176) rotate(59) scale(.73)" opacity=".46">
            <PawImprint />
          </g>
        </g>
      </svg>
      <svg
        className="absolute top-0 left-[max(77%,calc(50%+33rem))] hidden h-[44rem] w-[56rem] -translate-y-[8%] opacity-[.13] xl:block"
        viewBox="0 0 900 720"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <defs>
          <path
            id="profile-contour"
            d="M280 -25C265 116 171 85 105 205C28 346 239 328 227 455C216 571 422 449 455 579S626 657 686 542S832 422 962 510"
          />
        </defs>
        {Array.from({ length: 13 }, (_, i) => (
          <use
            href="#profile-contour"
            key={i}
            transform={'translate(' + 27 * i + ' ' + -7 * i + ') rotate(' + i * 1.8 + ' 375 340)'}
          />
        ))}
      </svg>
    </div>
  )
}
