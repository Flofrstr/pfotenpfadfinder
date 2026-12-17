import { HatPin } from '@/components/season-art'
import { useId, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface ScoutProps {
  className?: string
}

export function InkTexture({ id, large = false }: { id: string; large?: boolean }) {
  return (
    <defs>
      <filter id={id} colorInterpolationFilters="sRGB">
        <feTurbulence
          type="fractalNoise"
          baseFrequency={large ? 0.11 : 0.18}
          numOctaves="3"
          seed="41"
          result="grain"
        />
        <feDisplacementMap
          in="SourceGraphic"
          in2="grain"
          scale={large ? 2.55 : 1.35}
          result="drawing"
          xChannelSelector="R"
          yChannelSelector="G"
        />
        {/* Break up the ink slightly to let the grain of the paper show through. */}
        <feTurbulence
          type="fractalNoise"
          baseFrequency={large ? 0.7 : 1.2}
          numOctaves="2"
          seed="12"
        />
        <feColorMatrix
          type="matrix"
          values="0 0 0 0 0
                    0 0 0 0 0
                    0 0 0 0 0
                    1.28 0 0 0 .5"
          result="paperGrain"
        />
        <feComposite in="drawing" in2="paperGrain" operator="in" />
      </filter>
    </defs>
  )
}

export function ScoutHatDrawing() {
  return (
    <g>
      <path
        d="M19 39C22 23 24 8 38 8C47 8 50 14 63 9C81 2 85 22 87 39Z"
        className="fill-ivory"
        strokeWidth="2.7"
      />
      <path
        d="M27 27Q29 15 37 14M31 26l2-5M48 15q8 3 19-2"
        className="stroke-paper"
        strokeWidth="1.7"
      />
      <path d="M74 15Q79 19 81 30M77 26l1 4" strokeWidth="1.4" />
      <path d="M21 30Q53 28 85 30L87 39Q54 36 19 38Z" className="fill-sage" strokeWidth="2.1" />
      <path
        d="M9 47Q14 43 19 38Q54 36 87 39Q91 43 98 48C106 55 89 58 76 56Q55 52 33 55C20 57 1 54 9 47Z"
        className="fill-ivory"
        strokeWidth="2.65"
      />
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
      <path
        d="M0 10C-2-1 3-7 12-7C22-7 27 1 24 10Q23 15 16 13Q12 16 7 13Q2 15 0 10Z"
        className="fill-paper"
        strokeWidth="2.7"
      />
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

export function ScoutHead({ hat }: ScoutDrawingProps) {
  return (
    <g>
      <path
        d="M24 79Q53 85 82 79L81 91Q72 98 53 103Q36 99 24 92Z"
        className="fill-petal"
        strokeWidth="2.6"
      />
      <g className="fill-scout-coat" strokeWidth="2.5">
        <path d="M24 52C6 50-4 58-5 66Q-5 68 2 65Q7 71 14 72L21 66Z" />
        <path d="M82 52C99 50 110 58 110 66Q110 69 102 66Q99 70 91 73L84 66Z" />
      </g>
      <path
        d="M-1 63Q7 55 17 56L13 69M92 70L89 57Q98 55 105 63"
        className="stroke-scout-fold"
        strokeWidth="2.1"
      />
      <path d="M1 65l5-3m96 4-5-3" strokeWidth="1.7" />
      <path
        d="M20 55C17 78 28 91 53 91C79 91 88 77 85 55Q59 40 20 55Z"
        className="fill-scout-coat"
        stroke="none"
      />
      <path
        className="fill-scout-tan"
        stroke="none"
        d="M21.2 69Q24 62 32 62T44 57L50 57L59 56Q62 61 72 62Q81 62 84 68Q82 87 53 90Q26 88 21.2 69Z"
      />
      <path
        className="fill-paper"
        stroke="none"
        d="M46 51C48 63 39 64 36 69Q33 74 31 82C38 91 66 94 75 82C73 73 70 69 65 65Q58 60 59 51Z"
      />
      <path d="M20 55C17 78 28 91 53 91C79 91 88 77 85 55" strokeWidth="2.45" fill="none" />
      <path
        d="M44.3 74C44.3 67.5 61.8 67 61.8 74C62 77.3 56.4 81 53 81Q45 80 44.3 74Z"
        fill="currentColor"
        strokeWidth="1.26"
      />
      <path d="M47.4 73Q49 70.7 53 71" className="stroke-paper" strokeWidth="1.52" />
      <path d="M53 80v2.2m-6.7.6q3.5 3.3 6.7-.6q3.5 3.6 6.8.4" strokeWidth="1.85" />
      <path d="M39 76h.05m2.8 4h.05m25-4.1h.05m-2.7 3.6h.05" strokeWidth="1.85" />
      {hat ?? <ScoutHatDrawing />}
    </g>
  )
}

export function ScoutLogoDrawing({ hat }: ScoutDrawingProps) {
  return (
    <g>
      <ScoutHead hat={hat} />
      <g transform="translate(13 87) rotate(-4)">
        <RestingPaw />
      </g>
      <g transform="translate(69 86) rotate(4)">
        <RestingPaw />
      </g>
    </g>
  )
}

export function Scout({ className }: ScoutProps) {
  const pencil = useId()

  return (
    <svg
      aria-hidden="true"
      viewBox="-10 1 126 108"
      className={cn('text-ink', className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.45"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <InkTexture id={pencil} />
      <g filter={`url(#${pencil})`}>
        <ScoutLogoDrawing />
      </g>
    </svg>
  )
}

export function Wordmark() {
  return (
    <span className="inline-flex items-center gap-1.5 text-[clamp(1.375rem,6.1vw,1.65rem)] sm:gap-2 sm:text-[2rem]">
      <Scout className="ink-drawing h-[1.94em] w-[2.25em] shrink-0 sm:h-[2.05em] sm:w-[2.38em]" />
      <span className="flex flex-col pt-1 font-gluten leading-[.76] font-black tracking-[.018em]">
        PFOTEN<span className="text-[.655em] leading-[.95] tracking-[.002em]">PFADFINDER</span>
      </span>
    </span>
  )
}
