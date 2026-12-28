import { SeasonArt } from '@/components/season-art'
import { ScoutLogoDrawing } from '@/components/brand'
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

export function ScoutBadge() {
  return (
    <svg
      viewBox="0 0 152 152"
      shapeRendering="geometricPrecision"
      aria-hidden="true"
      className="absolute -right-[8%] -bottom-[3%] w-[31%] rotate-[13deg] text-ink drop-shadow-sm"
    >
      <circle cx="76" cy="76" r="74" className="fill-ivory" />
      <circle
        cx="76"
        cy="76"
        r="68.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray="3.1 3.1"
        fill="none"
      />
      <defs>
        <path id="badge-top" d="M25 78a51 51 0 1 1 102 0" />
        <path id="badge-bottom" d="M16 74a60 60 0 1 0 120 0" />
      </defs>
      <g fill="currentColor" fontWeight="800" textAnchor="middle">
        <text fontSize="12" letterSpacing="2">
          <textPath href="#badge-top" startOffset="50%">
            PFOTENPFADFINDER
          </textPath>
        </text>
        <text fontSize="12.5" letterSpacing="2.4">
          <textPath href="#badge-bottom" startOffset="50%">
            SEIT 2025
          </textPath>
        </text>
        <circle cx="24" cy="92" r="2.7" />
        <circle cx="128" cy="92" r="2.7" />
      </g>
      <g
        transform="translate(43 39) scale(.64)"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <ScoutLogoDrawing />
      </g>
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
