'use client'

import type { ReactNode } from 'react'
import { useScene } from '@/components/scene-clock'
import { cn } from '@/lib/utils'

function Fir({ festive }: { festive: boolean }) {
  return (
    <>
      <path d="M45 73L44 92Q50 94 55 92L54 72" className="fill-taupe" />
      <path
        d="M49 10Q38 28 28 35L38 36Q32 47 20 53L32 55Q26 67 12 75Q42 85 85 75Q72 64 68 54L81 53Q65 43 62 35L72 34Q56 24 49 10Z"
        className="fill-pine"
      />
      <path
        d="M30 34Q41 26 49 10Q55 24 69 34Q62 39 56 34Q48 42 43 34Q38 38 30 34ZM21 53Q35 55 43 49Q57 56 71 48L80 53Q74 59 64 55Q55 63 48 56Q38 63 33 56L25 56ZM13 75Q23 70 27 64Q34 74 47 67Q60 76 74 65L85 75Q47 85 13 75Z"
        className="fill-paper"
        strokeWidth="2"
      />
      {festive && (
        <>
          <path
            d="M49 2L53 10L63 11L56 17L57 26L49 22L41 26L42 17L36 11L45 10Z"
            className="fill-sunshine"
            strokeWidth="2"
          />
          <circle cx="40" cy="46" r="4.25" className="fill-petal" />
          <circle cx="61" cy="65" r="4" className="fill-sunshine" />
          <circle cx="32" cy="65" r="3.3" className="fill-poppy" />
        </>
      )}
      <path d="M19 93Q33 84 47 90Q60 83 79 92" className="fill-paper" strokeWidth="2.4" />
    </>
  )
}

function Pumpkin() {
  return (
    <>
      <path d="M45 37Q48 23 37 15L46 10Q56 19 54 34" className="fill-olive" />
      <path d="M55 30Q75 4 87 20Q92 32 80 29Q75 27 81 22" strokeWidth="3.5" />
      <path
        d="M52 32C22 23 7 39 7 59S24 94 48 88C76 97 95 76 92 56Q90 26 52 32Z"
        className="fill-coat-ginger"
      />
      <path
        d="M45 32C25 37 17 70 35 88M54 32C76 40 77 74 64 88M49 42Q43 60 49 83"
        className="stroke-coat-chestnut"
        strokeWidth="3.5"
      />
      <path d="M51 31Q56 11 76 12Q74 35 51 31Z" className="fill-sage" />
      <path d="M18 53Q19 47 25 43M16 62v2M39 44l-3 6" className="stroke-coat-cream" />
    </>
  )
}

function Leaf() {
  return (
    <>
      <path
        d="M16 82Q7 49 20 26L29 37Q38 20 77 11L73 29L89 23Q87 44 66 64L79 65Q52 90 16 82Z"
        className="fill-poppy"
      />
      <path d="M7 91Q45 57 70 28M35 64L31 49M44 55L62 53" strokeWidth="4" />
    </>
  )
}

function Sunflower() {
  return (
    <>
      <path
        className="fill-honey"
        d="M37 24C35-6 59-4 58 22C74-3 91 14 74 31C103 23 106 47 81 50C106 63 89 82 73 70C86 95 62 103 56 79C47 107 26 95 35 74C11 92 0 69 23 59C-5 60-7 36 20 41C-2 23 17 8 37 24Z"
      />
      <path className="fill-coat-cocoa" d="M26 50C23 20 75 13 77 48C78 82 28 85 26 50Z" />
      <path
        className="stroke-coat-wheat"
        strokeWidth="4"
        d="M38 43l2-2m10-6h1m8 10 2 1m-15 6h1m10 8h1"
      />
    </>
  )
}

interface SeasonArtProps {
  className?: string
  children: ReactNode
  landscape?: boolean
  alternate?: boolean
}

export function SeasonArt({
  className,
  children,
  landscape = false,
  alternate = false,
}: SeasonArtProps) {
  const { season, festive } = useScene()
  if (season === 'spring') return children
  return (
    <svg
      aria-hidden="true"
      data-season={season}
      viewBox={landscape ? '0 0 132 95' : '0 0 100 100'}
      className={cn('text-ink', className)}
      stroke="currentColor"
      fill="none"
      strokeWidth={landscape ? 2.8 : 3.4}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {season === 'winter' && (
        <>
          {landscape && (
            <g transform="translate(62 23) scale(.71)" strokeWidth="3.8">
              <Fir festive={false} />
            </g>
          )}
          <g transform={landscape ? 'translate(5 0)' : undefined}>
            <Fir festive={festive && !alternate} />
          </g>
        </>
      )}
      {season === 'autumn' &&
        (alternate ? (
          <g>
            <g transform="translate(34 -9) rotate(28 45 50)">
              <Leaf />
            </g>
            <g transform="translate(125 30) scale(-.73 .73)">
              <Leaf />
            </g>
            <g
              transform="translate(71 25) scale(-.76 .76)"
              className="[&_path:first-child]:fill-honey"
            >
              <Leaf />
            </g>
          </g>
        ) : (
          <>
            <Pumpkin />
            {landscape && (
              <g transform="translate(75 44) scale(.58)" strokeWidth="5">
                <Leaf />
              </g>
            )}
          </>
        ))}
      {season === 'summer' &&
        (landscape ? (
          <g>
            <path d="M44 90Q48 58 37 33M88 90Q86 59 99 52" strokeWidth="3.4" />
            <path
              d="M45 83Q22 83 13 62Q37 62 45 83ZM46 75Q54 54 74 56Q66 76 46 75ZM88 85Q101 69 120 74Q111 89 88 85Z"
              className="fill-sage"
            />
            <g transform="translate(6 0) scale(.63)" strokeWidth="4">
              <Sunflower />
            </g>
            <g transform="translate(73 20) scale(.51)" strokeWidth="5">
              <Sunflower />
            </g>
          </g>
        ) : (
          <Sunflower />
        ))}
    </svg>
  )
}

export function HatPin({ children }: { children: ReactNode }) {
  const { season } = useScene()
  if (season === 'winter')
    return (
      <path
        className="fill-sunshine"
        strokeWidth="1.85"
        d="M0-10L3-4L10-3L5 2L6 9L0 6L-7 9L-5 2L-10-3L-3-4Z"
      />
    )
  if (season === 'autumn')
    return (
      <g transform="translate(-10 -10) scale(.21)" strokeWidth="8">
        <Leaf />
      </g>
    )
  if (season === 'summer')
    return (
      <g transform="translate(-10 -10) scale(.20)" strokeWidth="7">
        <Sunflower />
      </g>
    )
  return children
}
