// Local coordinates are relative to the cropped reference for each portrait.
interface EyeProps {
  x: number
  y: number
  r: number
  angle?: number
  rim?: 'amber' | 'blue' | 'brown'
  narrow?: boolean
}

const iris = { amber: 'fill-coat-ginger', blue: 'fill-ice-blue', brown: 'fill-coat-cocoa' }

export function Eye({ x, y, r, angle = 0, rim, narrow = false }: EyeProps) {
  const size = r / 6
  return (
    <g
      transform={`matrix(${size} 0 0 ${size * (narrow ? 0.76 : 1)} ${x} ${y}) rotate(${angle})`}
      stroke="none"
    >
      <path
        d="M-8.4 1C-7.5-4-4.7-7 0-7C4.8-7 7.7-3.7 8.6 1.2Q6.3 6.4 0 6.4Q-6.1 6.4-8.4 1Z"
        className="fill-muzzle-ink"
      />
      {rim && (
        <path
          d="M-6 0Q-5.7-5.8 0-5.8Q5.8-5.8 6.2.2Q5.2 5 0 5.2Q-5.2 5-6 0Z"
          className={iris[rim]}
        />
      )}
      <ellipse
        cx="0"
        cy={rim === 'blue' ? '0.25' : '-.7'}
        rx={rim === 'blue' ? 3.7 : 4.95}
        ry={rim === 'blue' ? 3.85 : 5}
        className="fill-muzzle-ink"
      />
      <path
        d="M-8.4 1C-7.3-4-4.4-7 0-7Q6.6-7 8.6 1.2"
        stroke="currentColor"
        fill="none"
        strokeWidth="2"
      />
      <circle cx="-2.7" cy="-2.2" r="1.95" className="fill-paper" />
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
