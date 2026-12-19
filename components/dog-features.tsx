// Local coordinates are relative to the cropped reference for each portrait.
interface EyeProps {
  x: number
  y: number
  r: number
  angle?: number
  rim?: 'amber' | 'blue'
  narrow?: boolean
}

export function Eye({ x, y, r, angle = 0, rim, narrow = false }: EyeProps) {
  const size = r / 6
  return (
    <g
      transform={`matrix(${size} 0 0 ${size * (narrow ? 0.76 : 1)} ${x} ${y}) rotate(${angle})`}
      stroke="none"
    >
      <path d="M-9 1Q-7-7 0-7Q6-7 10 2Q5 7-2 6Q-8 5-9 1Z" className="fill-muzzle-ink" />
      {rim && (
        <path
          d="M-6 0Q-5-5 0-5Q6-5 7 1Q5 5 0 5Q-5 5-6 0Z"
          className={rim === 'blue' ? 'fill-ice-blue' : 'fill-coat-ginger'}
        />
      )}
      <ellipse
        cx="0"
        cy={rim === 'blue' ? '0.25' : '-.7'}
        rx={rim === 'blue' ? 2.95 : 4.7}
        ry={rim === 'blue' ? 3.05 : 4.9}
        className="fill-muzzle-ink"
      />
      <path d="M-9 1Q-7-7 0-7Q6-7 10 1" stroke="currentColor" fill="none" strokeWidth="2" />
      <circle cx="-2.7" cy="-2.2" r="1.6" className="fill-paper" />
    </g>
  )
}

interface NoseProps {
  x: number
  y: number
  scale?: number
  pink?: boolean
}

export function Nose({ x, y, scale = 1, pink = false }: NoseProps) {
  return (
    <g transform={`matrix(${scale} 0 0 ${scale} ${x} ${y})`} strokeWidth="2">
      <path
        d="M-13 0C-15-8-7-10 0-10C8-11 15-7 13 0C12 6 5 10 0 10Q-11 8-13 0Z"
        className={pink ? 'fill-rosewood' : 'fill-coat-night'}
      />
      <path
        d="M-11 1Q-11-3-7-3Q-3-3-5 4Q-9 4-11 1ZM11 0Q11-4 7-3Q4-2 5 4Q9 4 11 0Z"
        className="fill-muzzle-ink"
        stroke="none"
      />
      <path d="M0 4L0 9" className="stroke-muzzle-ink" strokeWidth="1.4" />
      <path
        d="M-8 -6Q-5-8-1-7"
        className={pink ? 'stroke-nose-pink' : 'stroke-coat-smoke'}
        strokeWidth="2.2"
      />
      <path d="M-7 -6l2-.5" className="stroke-paper" strokeWidth="1.55" />
    </g>
  )
}
