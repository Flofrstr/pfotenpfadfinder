import { badgeColor, cabinDrawing, muzzleDrawing } from '@/lib/badge-art'
import { cn } from '@/lib/utils'

function Cabin() {
  return cabinDrawing(badgeColor)
}

function Camera() {
  return (
    <g transform="translate(2 3) scale(.96)">
      <path d="M37 34L41 26H58L63 34M26 35V30H34V35" className="fill-coat-wheat" />
      <rect x="20" y="34" width="60" height="38" rx="7" className="fill-coat-cream" />
      <path d="M20 46H80V61H20Z" className="fill-coat-chestnut" />
      <circle cx="50" cy="53" r="15" className="fill-paper" />
      <circle cx="50" cy="53" r="10" className="fill-denim" />
      <path d="M45 51Q46 48 50 48" className="stroke-paper" fill="none" />
      <path d="M68 40H73" />
    </g>
  )
}

function Letter() {
  return (
    <g transform="translate(5 7.8) scale(.9)">
      <path d="M21 43L49 22Q51 21 54 24L79 43V72H21Z" className="fill-coat-wheat" />
      <path d="M29 49V32H71V52L51 64Z" className="fill-paper" />
      <path d="M21 42L50 58L79 42V72H21Z" className="fill-sunshine" />
      <path d="M21 72L43 54M79 72L57 54" fill="none" />
      <path d="M50 64C27 53 45 42 50 52C55 42 73 53 50 64Z" className="fill-tongue" />
    </g>
  )
}

function Question() {
  return (
    <g transform="translate(2.9 1.1) scale(.94)">
      <path d="M37 69C12 61 14 25 50 25C89 25 91 70 50 71L33 79Z" className="fill-paper" />
      <path d="M41 43C41 32 60 31 60 42C60 50 50 48 50 55" strokeWidth="5" fill="none" />
      <circle cx="50" cy="63" r="3" className="fill-ink" stroke="none" />
    </g>
  )
}

function Heart() {
  return (
    <g transform="translate(0 -3)">
      <path
        d="M50 77C8 52 21 30 34 29Q44 28 50 40Q56 28 66 29C79 30 92 52 50 77Z"
        className="fill-tongue"
      />
      <path d="M30 43Q31 37 37 37" fill="none" className="stroke-paper" />
    </g>
  )
}

const motifs = {
  care: Cabin,
  camera: Camera,
  letter: Letter,
  question: Question,
  heart: Heart,
}

interface TrailBadgeProps {
  type: keyof typeof motifs | 'muzzle'
  className?: string
}

export function TrailBadge({ type, className }: TrailBadgeProps) {
  if (type === 'muzzle') {
    return (
      <svg
        aria-hidden="true"
        viewBox="-40 -40 80 80"
        className={cn(
          'pointer-events-none absolute aspect-square rotate-6 overflow-hidden rounded-full border-[3px] border-paper drop-shadow-md',
          className,
        )}
      >
        {muzzleDrawing(badgeColor)}
      </svg>
    )
  }

  const Motif = motifs[type]
  const green = type === 'care' || type === 'question' || type === 'heart'
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      className={cn(
        'pointer-events-none absolute drop-shadow-md',
        green ? '-rotate-6' : 'rotate-6',
        className,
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
        className={cn('stroke-paper', green ? 'fill-pine' : 'fill-rosewood')}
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
        className={cn('stroke-ink', green ? 'fill-coat-cream' : 'fill-petal')}
      />
      <g className="text-ink" data-motif={type}>
        <Motif />
      </g>
    </svg>
  )
}
