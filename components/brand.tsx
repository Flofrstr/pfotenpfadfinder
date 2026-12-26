import { HatPin } from '@/components/season-art'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface ScoutProps {
  className?: string
}

// Reuse the silhouette for the light edge, so it stays aligned at any size.
const outline = {
  scarf:
    'M24 79Q53 85 82 79L81 91C73 96.6 62.9 100.3 54.2 102.65Q53 103 51.8 102.7C42.6 100.5 31.7 96.2 24 92Z',
  wrappedScarf:
    'M25 72C26 81 71 85 81 73Q83 81 80 88C77 95 62 100 56 102Q53 103 50 102C38 99 24 95 22 89Q21 82 25 72Z',
  leftEar: 'M24 52C6 50-4 58-5 65.6Q-5.3 68 2 65Q7 71 14 72L21 66Z',
  rightEar: 'M82 52C99 50 109.6 58 110 65.6Q110.2 68.6 102 66Q98 70.5 91 72.7L84 66Z',
  face: 'M20 55C17 78 28 91 53 91C79 91 88 77 85 55Q59 40 20 55Z',
  crown: 'M19 39C22 23 24 8 38 8C47 8 50 14 63 9C81 2 85 22 87 39Z',
  band: 'M21 30Q53 28 85 30L87 39Q54 36 19 38Z',
  brim: 'M9 47C12.2 44.3 15.8 41.3 19 38Q54 36 87 39C90 42.2 94.5 45.4 98 48C106 54 90 58.2 76 56C61 53.6 47.4 52.9 33 55C20 56.9 1.4 53.5 9 47Z',
  paw: 'M0 10C-2-1 3-7 12-7C22-7 27 1 24 10C23.1 13.5 20.7 14.5 16 13Q12 16 7 13C3.9 14.1 1 14 0 10Z',
}
const leftPaw = 'translate(13 87) rotate(-4)'
const rightPaw = 'translate(69 86) rotate(4)'

export function ScoutHatDrawing() {
  return (
    <g>
      <path d={outline.crown} className="fill-ivory" strokeWidth="2.7" />
      <path
        d="M27 27Q29 15 37 14M31 26l2-5M48 15q8 3 19-2"
        className="stroke-paper"
        strokeWidth="1.7"
      />
      <path d="M74 15Q79 19 81 30M77 26l1 4" strokeWidth="1.4" />
      <path d={outline.band} className="fill-sage" strokeWidth="2.1" />
      <path d={outline.brim} className="fill-ivory" strokeWidth="2.65" />
      <path d="M12 50q5 2 13 1.8m3.3-.1 2.5-.3m3.2-.5 3.4-.3M74 51q11 3 19 1" strokeWidth="1.43" />
      <path d="M15 47l6-5M83 42l5 4" className="stroke-paper" strokeWidth="1.6" />
      <g transform="translate(52 32) scale(1.17)">
        <HatPin>
          <path
            d="M-3-4C-4-10 4-10 4-4C10-7 12 1 6 2C10 8 3 11 0 5C-3 11-10 8-6 2C-12 1-10-6-3-4Z"
            className="fill-paper"
            strokeWidth="1.65"
          />
          <circle cx="0" cy="0" r="2.85" className="fill-honey" strokeWidth="1.42" />
        </HatPin>
      </g>
    </g>
  )
}

function RestingPaw() {
  return (
    <>
      <path d={outline.paw} className="fill-paper" strokeWidth="2.7" />
      <path d="M7 13L7 6M16 13L16 7" strokeWidth="1.8" />
    </>
  )
}

export function ScoutBackpack() {
  return (
    <>
      <path
        className="fill-ivory"
        d="M199 149C192 153 193 197 196 205Q198 211 210 211L237 210Q246 210 246 196L246 151L229 143Z"
      />
      <path d="M201 156Q198 191 203 207M208 210l-1-34" strokeWidth="2.5" />
      <path d="M200 148Q195 171 207 174Q230 178 245 170L246 148Z" className="fill-petal" />
      <path className="fill-petal" d="M217 186h21v18h-21q-4-2 0-18Z" strokeWidth="2.4" />
      <path className="fill-honey" d="M219 166L227 166L227 181L219 181Z" strokeWidth="2.4" />
      <path
        className="fill-coat-cream"
        d="M199 149Q189 138 202 132L237 131C249 129 250 151 237 151Z"
      />
      <path d="M204 132c-9 5-6 19 0 18s6-14 0-13q-4 4 0 6M203 157l9-2m-9 7 9-3" strokeWidth="2.4" />
      <path
        d="M213 132Q218 141 214 150L219 150Q224 141 219 132ZM230 132Q235 141 231 150L236 150Q240 141 236 132Z"
        className="fill-petal"
        strokeWidth="1.95"
      />
      <path className="fill-coat-cream" d="M220 199l6-9 4 5 2-2 3 6Z" strokeWidth="1.65" />
    </>
  )
}

interface ScoutDrawingProps {
  hat?: ReactNode
}

interface ScoutHeadProps extends ScoutDrawingProps {
  onBody?: boolean
}

function ScoutEye({ sunlit = false }: { sunlit?: boolean }) {
  return (
    <g>
      <path
        d="M-5.3 1.1C-5-4 1.9-6.1 5.2.3Q4.6 3.5.4 3.7Q-3.4 3.7-5.3 1.1Z"
        className="fill-muzzle-ink"
      />
      <ellipse
        cx="0"
        cy=".2"
        rx="3.58"
        ry="3.18"
        className={sunlit ? 'fill-coat-cocoa' : 'fill-scout-coat'}
      />
      <circle cx=".18" cy="-.45" r="2.64" className="fill-muzzle-ink" />
      <circle cx="1.25" cy="-1.45" r="1.03" className="fill-paper" />
      <path
        d="M-2.4 1.8Q-1.6 2.5-.3 2.5"
        className={sunlit ? 'stroke-scout-tan' : 'stroke-coat-smoke'}
        strokeWidth=".66"
        fill="none"
      />
    </g>
  )
}

export function ScoutHead({ hat, onBody = false }: ScoutHeadProps) {
  return (
    <g>
      <path
        d={onBody ? outline.wrappedScarf : outline.scarf}
        className="fill-petal"
        strokeWidth="2.6"
      />
      <g className="scout-ears">
        <g className="fill-scout-coat" strokeWidth="2.5">
          <path d={outline.leftEar} />
          <path d={outline.rightEar} />
        </g>
        <path
          d="M-1 63Q7 55 17 56L13 69M92 70L89 57Q98 55 105 63"
          className="stroke-scout-fold"
          strokeWidth="2.1"
        />
        <path d="M1 65l5-3m96 4-5-3" strokeWidth="1.7" />
      </g>
      <ellipse className="scout-under-hat fill-scout-coat" cx="52" cy="51" rx="33" ry="15" />
      <path d={outline.face} className="fill-scout-coat" stroke="none" />
      <path
        className="fill-scout-tan"
        stroke="none"
        d="M21.2 69C26 58 36 66 44 57L50 57L59 56C65 66 77 58 84 68Q82 87 53 90Q26 88 21.2 69Z"
      />
      <path
        className="fill-paper"
        stroke="none"
        d="M46 51C48 63 39 64 36 69Q33 74 31 82C38 91 66 94 75 82C73 73 70 69 65 65Q58 60 59 51Z"
      />
      <path d="M20 55C17 78 28 91 53 91C79 91 88 77 85 55" strokeWidth="2.45" fill="none" />
      <path
        d="M44.3 74C44.3 67.5 61.8 67 61.8 74C61.8 77.3 56.4 81 53 81C49.4 81 44.3 77.6 44.3 74Z"
        fill="currentColor"
        strokeWidth="1.26"
      />
      <path d="M47.4 73Q49 70.7 53 71" className="stroke-paper" strokeWidth="1.52" />
      <path d="M53 80v2.2m-6.7.6q3.5 3.3 6.7-.6q3.5 3.6 6.8.4" strokeWidth="1.85" />
      <path d="M39 76h.05m2.8 4h.05m25-4.1h.05m-2.7 3.6h.05" strokeWidth="1.85" />
      {/* Only the part revealed by the raised brim changes. */}
      <g className="scout-eyes" stroke="none" pointerEvents="none">
        <path
          className="fill-coat-night"
          d="M20.4 52Q29 43 47 45L46 58Q41 61 39 66Q30 64 23 72Q20 65 20.4 52Z"
        />
        <path
          className="fill-scout-fold"
          d="M54 46Q71 42 84.4 52L84 63Q81 55 74 55L76 56.5Q65 55 62 62Z"
        />
        <path
          className="fill-scout-tan"
          d="M29 56.5Q32 52.3 36.3 53.1Q38.5 53.3 39.6 55.9Q36.3 54.7 34.8 56L34.9 55.2Q32.6 56.6 29 56.5ZM64.8 55.1Q68.3 50.2 73.1 52.2L72.4 52.6Q74.4 53 75.6 54.6Q73.9 54 72 54.1L72.7 54.8Q69.9 53.9 68.6 55.1Z"
        />
        <path
          className="fill-paper"
          d="M45 40C43 48 50 52 41.5 64L43 63L38 68L51 70L66 66C55 58 60 49 56 40Z"
        />
        <g transform="translate(36 61.3) rotate(-6)">
          <ScoutEye />
        </g>
        <g transform="translate(69.7 60.1) rotate(3)">
          <ScoutEye sunlit />
        </g>
      </g>
      <g className="scout-hat">{hat ?? <ScoutHatDrawing />}</g>
    </g>
  )
}

export function ScoutLogoDrawing({ hat }: ScoutDrawingProps) {
  return (
    <g>
      <ScoutHead hat={hat} />
      <g transform={leftPaw}>
        <RestingPaw />
      </g>
      <g transform={rightPaw}>
        <RestingPaw />
      </g>
    </g>
  )
}

export function Scout({ className }: ScoutProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="-10 1 126 108"
      shapeRendering="geometricPrecision"
      className={cn('scout-logo overflow-visible text-ink', className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.45"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <g className="fill-paper stroke-paper" strokeWidth="7.5">
        <path d={outline.scarf} />
        <g className="scout-ears">
          <path d={outline.leftEar} />
          <path d={outline.rightEar} />
        </g>
        <path d={outline.face} />
        <g className="scout-hat">
          <path d={outline.crown} />
          <path d={outline.band} />
          <path d={outline.brim} />
        </g>
        <path d={outline.paw} transform={leftPaw} />
        <path d={outline.paw} transform={rightPaw} />
      </g>
      <ScoutLogoDrawing />
    </svg>
  )
}

export function Wordmark() {
  return (
    <span className="inline-flex items-center gap-1.5 text-[clamp(1.375rem,6.1vw,1.65rem)] sm:gap-2 sm:text-[2rem]">
      <Scout className="h-[1.94em] w-[2.25em] shrink-0 sm:h-[2.05em] sm:w-[2.38em]" />
      <span className="flex flex-col pt-1 font-gluten leading-[.76] font-black tracking-[.018em]">
        PFOTEN<span className="text-[.655em] leading-[.95] tracking-[.002em]">PFADFINDER</span>
      </span>
    </span>
  )
}
