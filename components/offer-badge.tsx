import { cn } from '@/lib/utils'

function Cabin() {
  return (
    <>
      <circle cx="67" cy="27" r="8" className="fill-sunshine" stroke="none" />
      <path d="M15 66Q30 57 53 62T85 66A39 39 0 0 1 15 66Z" className="fill-sage" />
      <path d="M65 45V31H72V51M35 50L55 33L76 50V70H35Z" className="fill-coat-wheat" />
      <path d="M32 52L55 31L79 52L75 56L55 39L36 56Z" className="fill-coat-chestnut" />
      <path d="M54 70V62A6 6 0 0 0 42 62V70" className="fill-scout-coat" />
      <path d="M60 54H70V63H60Z" className="fill-sunshine" />
      <path d="M65 54V63M29 70H77M30 59V69" fill="none" />
      <path
        d="M30 27L20 45L25 44L17 56L23 55L16 65Q30 62 43 65L36 54L41 55L34 44L39 45Z"
        className="fill-pine"
      />
    </>
  )
}

function Basket() {
  return (
    <g transform="rotate(-12 50 50)">
      <path
        d="M40 43C21 42 22 22 36 24Q49 25 61 43L68 40Q56 18 37 17C15 16 10 42 31 48L42 50Z"
        className="fill-coat-wheat"
      />
      <path d="M34 40Q57 37 81 42Q85 56 77 72Q69 78 53 74Q40 70 34 40Z" className="fill-paper" />
      <path
        d="M46 40Q47 64 58 75M59 40Q62 58 65 75M72 41Q75 59 71 75M37 50Q64 53 82 51M40 60Q59 65 80 61M47 69Q61 72 78 68"
        fill="none"
        strokeWidth="2.2"
      />
      <path d="M34 40Q19 37 16 44L18 51L35 48L41 53L46 39Z" className="fill-coat-wheat" />
      <path d="M45 39Q54 33 65 37L66 44L46 46Z" className="fill-coat-chestnut" />
      <circle cx="36" cy="44" r="2.4" className="fill-sunshine" strokeWidth="1.5" />
      <path d="M24 39L25 50L31 49L30 38Z" className="fill-sunshine" strokeWidth="2" />
    </g>
  )
}

export function OfferBadge({ type }: { type: 'care' | 'muzzle' }) {
  const care = type === 'care'
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      className={cn(
        'pointer-events-none absolute -top-3 -right-2 w-[clamp(4rem,17%,5.5rem)] drop-shadow-md sm:-right-3 lg:-top-5',
        care ? '-rotate-6' : 'rotate-6',
      )}
      strokeLinejoin="round"
      strokeLinecap="round"
      strokeWidth="3"
      stroke="currentColor"
    >
      <circle
        cx="50"
        cy="50"
        r="48"
        strokeWidth="3.5"
        className={cn('stroke-paper', care ? 'fill-pine' : 'fill-rosewood')}
      />
      <circle
        cx="50"
        cy="50"
        r="42.5"
        className="fill-none stroke-paper"
        strokeWidth="1.6"
        strokeDasharray="3.3 4.1"
      />
      <circle
        cx="50"
        cy="50"
        r="38"
        strokeWidth="2"
        className={cn('stroke-ink', care ? 'fill-coat-cream' : 'fill-petal')}
      />
      <g className="text-ink">{care ? <Cabin /> : <Basket />}</g>
    </svg>
  )
}
