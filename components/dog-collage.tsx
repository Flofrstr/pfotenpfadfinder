'use client'

import { useId, useState } from 'react'
import { getImageProps } from 'next/image'
import { ScoutHatDrawing } from '@/components/brand'
import { HeartSketch } from '@/components/trail-art'
import { cn } from '@/lib/utils'

// Each contour is traced in the same 480 × 640 coordinate space as its photo.
const scoutContour =
  'M165 244L168 218 178 194Q177 173 204 164C218 158 234 154 251 158Q286 152 299 180L312 206 316 224 304 234 297 228'
const pack = [
  {
    image: 'wald',
    label: 'Hellen Hund mit Pfadfinderhut',
    sound: 'Wuff!',
    box: '148 116 190 300',
    cut:
      scoutContour +
      'Q297 257 304 275L305 291Q321 329 308 372L300 404H176L177 375Q168 336 186 301L189 260 182 245 177 250Z',
    position: 'top-[10%] left-[28%] w-[49%] rotate-[7deg]',
    bubble: 'right-[6%] top-[6%] rotate-6',
  },
  {
    image: 'schlappohren',
    label: 'Hund mit Schlappohren',
    sound: 'Wau!',
    box: '-6 120 442 374',
    cut: 'M9 273Q24 263 55 255Q64 229 99 216Q122 190 152 184L179 154Q193 138 231 138Q264 134 306 175Q332 176 349 199Q375 211 385 250L397 265Q423 281 417 300Q410 311 387 306C354 301 343 290 312 263L301 272 300 302Q330 373 308 415L296 478 163 472 141 410Q118 339 144 291L147 279 130 279Q97 311 48 311Q3 306 9 273Z',
    position: 'top-[45%] -left-[3%] md:-left-[7%] w-[73%] -rotate-[12deg]',
    bubble: 'left-[1%] top-[23%] -rotate-[10deg]',
  },
  {
    image: 'tag',
    label: 'Hund mit blauen Augen',
    sound: 'Wuff, wuff!',
    box: '128 207 318 355',
    cut: 'M150 415L160 375 171 357 161 343 181 342 199 321Q199 278 235 255L262 241Q303 211 338 231Q375 229 401 271L420 277 416 292 425 312 412 321 416 350 406 385 405 422Q399 468 376 490L311 532 200 560 169 535 160 458Z',
    position: 'top-[44%] right-[-3%] w-[52%] rotate-[8deg]',
    bubble: 'right-[-1%] top-[22%] rotate-[7deg]',
  },
] as const

function DogSticker({
  dog,
}: {
  dog: Pick<(typeof pack)[number], 'image'> & { box: string; cut: string }
}) {
  const id = useId()
  // SVG <image> has no srcset. Use the optimized 2x rendition for the sticker.
  const { props } = getImageProps({
    src: '/pfoten/' + dog.image + '.webp',
    alt: '',
    width: 400,
    height: 533,
  })
  return (
    <svg viewBox={dog.box} aria-hidden="true" className="block w-full overflow-visible">
      <defs>
        <clipPath id={id}>
          <path d={dog.cut} />
        </clipPath>
      </defs>
      <path
        d={dog.cut}
        className="fill-paper stroke-paper"
        strokeLinejoin="round"
        strokeWidth={dog.image === 'wald' ? 12 : 20}
      />
      <image
        href={props.src}
        width="480"
        height="640"
        preserveAspectRatio="none"
        clipPath={'url(#' + id + ')'}
      />
    </svg>
  )
}

function ScoutHat() {
  return (
    <svg
      viewBox="5 6 96 53"
      shapeRendering="geometricPrecision"
      aria-hidden="true"
      className="pointer-events-none absolute top-[1%] left-[3%] w-[90%] -rotate-[2deg] overflow-visible text-ink"
      stroke="currentColor"
      fill="none"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <ScoutHatDrawing />
    </svg>
  )
}

const scoutHead = {
  image: 'wald' as const,
  box: '148 116 190 205',
  cut: scoutContour + 'Q305 273 280 289L257 307 216 300 193 270 182 245 177 250Z',
}
export function ScoutSticker() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -bottom-[11%] -left-[7%] w-[31%] -rotate-12 drop-shadow-md"
    >
      <DogSticker dog={scoutHead} />
      <ScoutHat />
    </div>
  )
}

export function DogCollage() {
  const [greeting, setGreeting] = useState<{ dog: (typeof pack)[number]; count: number } | null>(
    null,
  )
  return (
    <div className="relative isolate mx-auto aspect-[1.07] w-[96%] max-w-[34rem] md:w-full md:max-w-none">
      <svg viewBox="0 0 620 545" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <path
          d="M92 279Q-14 186 137 151Q107 24 247 83Q301-53 390 67Q510-16 499 113Q658 91 578 232Q683 306 556 350Q597 509 436 445Q381 600 270 472Q121 568 155 419Q-29 414 92 279"
          className="fill-petal"
        />
        <path
          d="M122 391Q-5 72 350 55T528 407"
          strokeWidth="2"
          strokeDasharray="9 10"
          strokeLinecap="round"
          className="stroke-paper/90"
          fill="none"
        />
        <g className="stroke-accent" fill="none" strokeLinecap="round" strokeWidth="7">
          <path d="m172 51 -15 -31M144 70l-38-25m28 53-32-3" />
        </g>
        <path
          d="M87 129Q86 172 123 177Q83 184 80 222Q81 186 43 178Q78 175 87 129Z"
          className="fill-honey stroke-ink"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path
          d="M556 102Q562 151 596 143Q561 154 574 201Q556 157 530 173Q555 151 556 102Z"
          className="fill-paper"
        />
      </svg>
      <HeartSketch className="absolute -top-[1%] right-[4%] w-[12%] rotate-[20deg] text-berry" />
      {pack.map(dog => (
        <button
          key={dog.image}
          type="button"
          aria-label={dog.label + ' begrüßen'}
          onClick={() => setGreeting(prev => ({ dog, count: (prev?.count ?? 0) + 1 }))}
          className={cn(
            'group absolute origin-bottom rounded-[45%] transition-transform duration-200 ease-out motion-safe:hover:-translate-y-2 motion-safe:active:scale-95',
            dog.position,
          )}
        >
          <DogSticker dog={dog} />
          {dog.image === 'wald' && <ScoutHat />}
        </button>
      ))}
      <div className="pointer-events-none absolute inset-0" aria-live="polite">
        {greeting && (
          <span
            key={greeting.count}
            onAnimationEnd={() => setGreeting(null)}
            className={cn(
              'bark absolute rounded-[50%] border-[3px] border-ink bg-paper px-[4%] pt-[2.4%] pb-[1.7%] font-gluten text-[clamp(1.2rem,3vw,2.7rem)] leading-none font-extrabold text-ink shadow-md',
              greeting.dog.bubble,
            )}
          >
            {greeting.dog.sound}
          </span>
        )}
      </div>
    </div>
  )
}
