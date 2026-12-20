'use client'

import dynamic from 'next/dynamic'
import { useId, useState, type ReactNode } from 'react'
import { portraits, type PortraitId } from '@/lib/dog-portraits'

const loadAlbum = () => import('@/components/portrait-album')
const Album = dynamic(loadAlbum, { ssr: false })

export function DogPortrait({ dog, children }: { dog: PortraitId; children: ReactNode }) {
  const id = useId()
  const [origin, setOrigin] = useState<SVGGElement | null>(null)
  function open(target: SVGGElement) {
    target.focus({ preventScroll: true })
    setOrigin(target)
  }
  return (
    <>
      <g
        data-dog={dog}
        className="portrait-trigger"
        tabIndex={0}
        role="button"
        aria-label={portraits[dog].description + ' – Originalfoto ansehen'}
        aria-haspopup="dialog"
        onPointerEnter={() => void loadAlbum()}
        onFocus={() => void loadAlbum()}
        onClick={event => open(event.currentTarget)}
        onKeyDown={event => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault()
            if (!event.repeat) open(event.currentTarget)
          }
        }}
      >
        <g id={id}>{children}</g>
      </g>
      {origin && <Album origin={origin} onClose={() => setOrigin(null)} />}
    </>
  )
}
