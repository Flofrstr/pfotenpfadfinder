import { ScoutGreeting } from '@/components/scout-greeting'
import { PicnicHat, SeasonArt } from '@/components/season-art'
import { useId } from 'react'
import { ScoutHatDrawing, ScoutLogoDrawing } from '@/components/brand'
import { PicnicLandscape } from '@/components/picnic-landscape'
import { SkyToggle } from '@/components/sky-toggle'
import { cn } from '@/lib/utils'

interface MotifProps {
  className?: string
}

export function Daisies({ className, alternate = false }: MotifProps & { alternate?: boolean }) {
  return (
    <SeasonArt className={className} landscape alternate={alternate}>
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

function PicnicDog() {
  const checks = useId()
  return (
    <svg
      shapeRendering="geometricPrecision"
      role="group"
      aria-label="Picknick"
      className="picnic-dog relative mb-[2%] max-h-[92%] w-[57%] self-end overflow-visible text-ink sm:mb-[1%] sm:h-[95%] sm:w-auto sm:max-w-[48%]"
      viewBox="0 0 340 166"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <defs>
        <pattern
          id={checks}
          width="25"
          height="22"
          patternUnits="userSpaceOnUse"
          patternTransform="skewX(-19) rotate(-2)"
        >
          <rect width="25" height="22" className="fill-paper" stroke="none" />
          <path d="M0 5H25M6 0V22" strokeWidth="12" className="stroke-petal" strokeOpacity=".69" />
        </pattern>
      </defs>
      <g>
        <path
          d="M56 96Q147 103 263 92L307 133Q286 131 261 137Q215 148 161 142T17 150Z"
          fill={`url(#${checks})`}
          strokeWidth="2.4"
        />
        <path
          d="M25 149l-3 6m14-8-3 7m13-8-2 6m13-7-2 6m12-7v6m12-7v6m13-7v6m12-6v5m12-5v5m12-5v5m13-4v5m13-3v5m13-4v6m13-6v6m12-6 2 6m10-6 2 5m10-6 2 6m9-7 2 5m10-6 2 5m9-8 3 6m9-7 3 6m8-8 3 6m9-8 3 5m9-5 3 5"
          strokeWidth="2"
        />
        <ScoutGreeting>
          <g className="picnic-tail">
            <path
              d="M229 86C260 104 278 89 292 69Q304 53 308 67C313 100 265 117 235 108Z"
              className="fill-scout-coat"
            />
            <path
              d="M279 87Q288 78 295 69Q303 56 307 69Q308 83 293 95L292 90L284 93L284 88Z"
              className="fill-paper"
              stroke="none"
            />
            <path
              d="M276 91L286 84L285 88Q295 86 301 78Q299 94 283 99L284 94Z"
              className="fill-scout-tan"
              stroke="none"
            />
          </g>
          <g className="picnic-breath">
            <path
              className="fill-scout-coat"
              d="M87 98C107 72 133 65 163 73C192 80 226 53 251 78C282 108 248 128 221 127L158 126Q114 123 87 98Z"
            />
            <path
              className="fill-scout-tan"
              stroke="none"
              d="M136 99Q147 102 154 96L153 103Q162 105 174 102L170 106Q185 106 199 96L205 121L194 125L149 125Z"
            />
            <path d="M154 102Q162 114 150 125" strokeWidth="2.4" />
            <path
              className="fill-paper"
              d="M214 84Q186 93 194 112C161 106 164 129 182 128L228 126C252 120 259 100 245 86"
              stroke="none"
            />
            <path
              className="fill-scout-tan"
              stroke="none"
              d="M204 90C218 72 229 81 240 86L237 79Q250 81 257 98Q259 108 246 117Q230 126 217 111Q201 106 211 93Z"
            />
            <path
              d="M194 112C161 106 164 129 182 128L228 126M194 112Q186 99 203 89M178 127l-1-6m8 6-1-5m43-1q17-4 18-17m-11 9 6-8"
              strokeWidth="2.3"
            />
          </g>
          <path d="M316 67l6-11m0 22 9-7" strokeWidth="2.3" />
          <g transform="translate(49 10) scale(1.16)" strokeWidth="2.45">
            <ScoutLogoDrawing
              hat={
                <PicnicHat>
                  <ScoutHatDrawing />
                </PicnicHat>
              }
            />
          </g>
          <g transform="translate(110 95)" pointerEvents="none">
            <g className="nose-flake" stroke="var(--paper)" strokeWidth="1.5">
              <path d="M-5 0H5M-2.5 -4.33L2.5 4.33M2.5 -4.33L-2.5 4.33" />
            </g>
          </g>
        </ScoutGreeting>
        <circle cx="271" cy="119" r="16" className="fill-honey" />
        <path d="M263 109q14 1 11 21M284 116q-9-4-10-9" className="stroke-paper" />
      </g>
    </svg>
  )
}

function Breeze() {
  return (
    <svg
      aria-hidden="true"
      className="picnic-breeze absolute top-[3%] right-[21%] w-[17%] max-w-60 overflow-visible text-ink sm:top-[9%] sm:right-[17%] sm:w-[14%]"
      viewBox="0 0 250 120"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    >
      <path
        d="M239 100C199 110 112 86 137 55C160 23 207 94 125 94Q77 94 46 61"
        strokeWidth="2.5"
        strokeDasharray="3 9"
      />
      <g className="picnic-flake" strokeWidth="3">
        <path d="M32 17v50M10 29l44 25M54 29L10 54M24 24l8 6 8-6M24 59l8-6 8 6M13 39l9-3-1-9M43 55l-1-8 9-3M13 44l9 3-1 8M43 27l-1 9 9 3" />
      </g>
      <g className="picnic-leaf stroke-ink" strokeWidth="3">
        <path className="fill-poppy" d="M47 58Q14 61 10 16Q57 14 47 58Z" />
        <path d="M21 25L54 66M40 48l-15-6m7-5 1-10" />
      </g>
      <g className="picnic-butterfly" strokeWidth="3">
        <path
          d="M33 48C-7 43 12 8 25 24Q34 31 33 42C42 5 80 37 42 51Q58 70 34 56Q11 69 33 48Z"
          className="fill-petal stroke-ink"
        />
        <path className="stroke-ink" d="M35 44l1-9m-3 0-5-11" />
      </g>
    </svg>
  )
}

export function Picnic() {
  return (
    <div id="landschaft">
      <div className="picnic relative isolate">
        <PicnicLandscape />
        <div className="relative mx-auto flex h-full max-w-[100rem] justify-center">
          <SkyToggle className="top-[1%] left-[17%] h-[31%] min-h-11 sm:left-[18%] sm:h-[36%]" />
          <svg
            aria-hidden="true"
            viewBox="0 0 100 48"
            className="picnic-stars absolute top-[6%] left-[52%] hidden w-[7%] fill-sunshine sm:left-[54%]"
          >
            <path d="M19 11Q18 22 9 23Q18 24 19 35Q20 24 30 23Q20 22 19 11ZM82 1Q80 13 71 14Q80 15 82 26Q83 15 92 14Q83 12 82 1Z" />
            <circle cx="50" cy="39" r="3" />
            <circle cx="46" cy="6" r="2" />
          </svg>
          <Breeze />
          <PicnicDog />
          <Daisies className="picnic-flowers absolute bottom-[4%] left-[7%] w-[15%] max-w-32 sm:left-[19%] sm:w-[9%] md:left-[21%] lg:left-[22%]" />
          <Daisies
            alternate
            className="picnic-flowers absolute right-[6%] bottom-[8%] w-[14%] max-w-24 -scale-x-100 sm:right-[20%] sm:w-[7%] md:right-[22%] lg:right-[24%]"
          />
        </div>
      </div>
    </div>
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
      <Daisies className="picnic-flowers absolute top-0 right-[10%] h-[78%] -scale-x-100" />
    </div>
  )
}
