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
    <g transform="translate(3 4) scale(.93 1)">
      <path
        d="M19 36C21 24 20 13 29 9C33 7 39 8 45 9Q54 10 60 7C78 1 83 11 87 34Z"
        className="fill-ivory"
        strokeWidth="2.65"
      />
      <path
        d="M26 27Q26 13 33 12M30 24l1-5M46 13Q56 15 65 10"
        className="stroke-paper"
        strokeWidth="1.5"
      />
      <path d="M74 12Q78 15 79 23M76 22l1 3" strokeWidth="1.24" />
      <path
        d="M21 27Q33 28 45 26Q71 22 85 26L87 35Q63 30 47 34Q30 36 18 35Z"
        className="fill-sage"
        strokeWidth="1.8"
      />
      <path
        d="M5 43C10 40 14 34 19 33C30 34 37 34 49 32C65 29 77 31 86 33C90 36 92 42 100 47C103 51 98 54 89 54C71 55 65 49 52 50C38 51 20 56 8 51Q1 48 5 43Z"
        className="fill-ivory"
        strokeWidth="2.85"
      />
      <path d="M10 47q6 3 15 2m4-.6 5-.8m4-.5 3-.4M75 48q13 4 21 1" strokeWidth="1.37" />
      <path d="M15 42l6-5M35 38q6 .1 18-2M87 41l5 4" className="stroke-paper" strokeWidth="1.35" />
      <g transform="translate(46 27)">
        <HatPin>
          <path
            d="M-3-4C-4-10 4-10 4-4C10-7 12 1 6 2C10 8 3 11 0 5C-3 11-10 8-6 2C-12 1-10-6-3-4Z"
            className="fill-paper"
            strokeWidth="1.85"
          />
          <circle cx="0.1" cy="0.45" r="2.85" className="fill-honey" strokeWidth="1.45" />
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
        className="fill-rosewood"
        d="M246 134C269 133 270 184 250 198L241 196Q264 165 236 140Z"
      />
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
        d="M20 93Q9 88 8 77Q6 64 16 52Q30 34 49 34Q90 31 97 71Q102 89 82 92Z"
        fill="currentColor"
        strokeWidth="2.6"
      />
      <path
        d="M24 89L22 77Q57 81 84 76L83 89Q70 98 53 102Q26 94 24 89Z"
        className="fill-petal"
        strokeWidth="2.6"
      />
      <g transform="rotate(6 53 70)">
        <path
          d="M22 57C26 30 81 21 84 58Q90 71 80 82C69 94 31 92 24 82Q16 72 22 57Z"
          className="fill-paper"
          strokeWidth="2.8"
        />
        <g transform="translate(53.5 68.5) rotate(2) scale(1.04)">
          <path
            d="M-11-2C-11-9 10-10 11-3C13 4 5 9 0 9C-5 9-11 4-11-2Z"
            fill="currentColor"
            strokeWidth="1.5"
          />
          <path d="M-7-2Q-5-5 0-5" className="stroke-paper" strokeWidth="1.55" />
        </g>
        <path d="M53 76l-.5 3Q49 82 45 80M53 79Q56 82 60 79" strokeWidth="2" />
        <circle cx="37" cy="71" r="1" fill="currentColor" stroke="none" />
        <circle cx="40" cy="74" r="1" fill="currentColor" stroke="none" />
        <circle cx="69" cy="70" r="1" fill="currentColor" stroke="none" />
        <circle cx="66" cy="74" r="1" fill="currentColor" stroke="none" />
        <path d="M14 74l2-7m72-6 4 11" className="stroke-paper" strokeWidth="1.3" />
        {hat ?? <ScoutHatDrawing />}
      </g>
    </g>
  )
}

export function ScoutLogoDrawing({ hat }: ScoutDrawingProps) {
  return (
    <g>
      <ScoutHead hat={hat} />
      <g transform="translate(12 88) rotate(-7)">
        <RestingPaw />
      </g>
      <g transform="translate(70 85) rotate(8)">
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
      viewBox="0 0 106 108"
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
      <Scout className="ink-drawing size-[1.94em] shrink-0 sm:size-[2.05em]" />
      <span className="flex flex-col pt-1 font-gluten leading-[.76] font-black tracking-[.018em]">
        PFOTEN<span className="text-[.655em] leading-[.95] tracking-[.002em]">PFADFINDER</span>
      </span>
    </span>
  )
}
