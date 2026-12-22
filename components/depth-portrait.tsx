'use client'

import Image from 'next/image'
import { m, useMotionValue, useSpring, useTransform } from 'motion/react'
import { useEffect, useId, useRef, type PointerEvent } from 'react'
import { contours } from '@/components/collage-contours'
import { CollagePhoto } from '@/components/panorama-art'
import { MotionProvider } from '@/components/ui/motion-provider'

type LayerName = keyof typeof contours

interface PhotoPlaneProps {
  layer: LayerName
  prefix: string
}

function PhotoPlane({ layer, prefix }: PhotoPlaneProps) {
  return (
    <div className="absolute inset-0 flex" style={{ clipPath: 'url(#' + prefix + layer + ')' }}>
      <CollagePhoto />
    </div>
  )
}

const drift = { stiffness: 116, damping: 21, mass: 0.78 }

interface PortraitProps {
  inAlbum?: boolean
}

function Portrait({ inAlbum }: PortraitProps) {
  const prefix = useId()
  const prefersStill = useRef(true)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const dx = useSpring(x, drift)
  const dy = useSpring(y, drift)
  const amount = useTransform(() => Math.min(1, Math.hypot(dx.get(), dy.get())))
  // At rest use the two original prints directly. A small inward tilt leaves
  // room for the corners inside the picture even when the pointer hits an edge.
  const still = useTransform(amount, [0, 0.32], [1, 0])
  const background = useTransform(() => `translate3d(${-dx.get() * 1.65}%,${-dy.get() * 1.8}%,0)`)
  const tilt = useTransform(
    () =>
      `perspective(220vw) translate3d(${dx.get() * 1.95}%,${dy.get() * 1.95}%,0) rotateX(${-dy.get() * 2.2}deg) rotateY(${dx.get() * 3}deg) scale(${1 - amount.get() * 0.066})`,
  )
  const left = useTransform(
    () => `translate3d(0,${dy.get() * 0.31}%,0) scale(${1 + amount.get() * 0.024})`,
  )
  const right = useTransform(
    () => `translate3d(0,${dy.get() * 0.36}%,0) scale(${1 + amount.get() * 0.025})`,
  )
  const near = useTransform(
    () => `translate3d(${dx.get() * 0.25}%,0,0) scale(${1 + amount.get() * 0.024})`,
  )

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const reset = () => {
      x.set(0)
      y.set(0)
    }
    const sync = () => {
      prefersStill.current = media.matches
      reset()
      if (media.matches) {
        dx.jump(0)
        dy.jump(0)
      }
    }
    sync()
    media.addEventListener('change', sync)
    window.addEventListener('blur', reset)
    return () => {
      media.removeEventListener('change', sync)
      window.removeEventListener('blur', reset)
    }
  }, [x, y, dx, dy])

  const move = (event: PointerEvent<HTMLDivElement>) => {
    if (prefersStill.current || event.pointerType === 'touch') return
    const box = event.currentTarget.getBoundingClientRect()
    x.set(((event.clientX - box.left) / box.width) * 2 - 1)
    y.set(((event.clientY - box.top) / box.height) * 2 - 1)
  }

  return (
    <div
      role="img"
      aria-label="Michelle sitzt mit vier Hunden im Wald, umrahmt von einer Collage aus Hundeporträts."
      className="relative isolate w-full select-none"
      onPointerMove={move}
      onPointerLeave={() => {
        x.set(0)
        y.set(0)
      }}
      onPointerCancel={() => {
        x.set(0)
        y.set(0)
      }}
    >
      <svg aria-hidden="true" width="0" height="0" className="absolute">
        <defs>
          {Object.entries(contours).map(([name, path]) => (
            <clipPath key={name} id={prefix + name} clipPathUnits="objectBoundingBox">
              <path d={path} transform={`scale(${1 / 1638} ${1 / 1024})`} clipRule="evenodd" />
            </clipPath>
          ))}
        </defs>
      </svg>
      <m.div
        data-plane="collage"
        className="pointer-events-none relative aspect-[1638/1024] w-full"
        style={{ transform: tilt }}
      >
        <div className="absolute inset-0 overflow-hidden">
          <m.div data-plane="forest" style={{ transform: background }} className="absolute inset-0">
            <Image
              src="/album/wald.webp"
              alt=""
              width={680}
              height={510}
              className="absolute top-[11%] left-[9.61%] h-[96.6%] w-[80.52%]"
              loading="lazy"
              unoptimized
            />
            <PhotoPlane layer="portrait" prefix={prefix} />
          </m.div>
        </div>
        <div className="absolute inset-0 drop-shadow-[0_9px_9px_var(--depth-shadow)]">
          <PhotoPlane layer="border" prefix={prefix} />
        </div>
        <m.div className="absolute inset-0 origin-left" style={{ transform: left }}>
          <PhotoPlane layer="leftDogs" prefix={prefix} />
        </m.div>
        <m.div className="absolute inset-0 origin-right" style={{ transform: right }}>
          <PhotoPlane layer="rightDogs" prefix={prefix} />
        </m.div>
        <m.div
          data-plane="nearest"
          className="absolute inset-0 origin-bottom"
          style={{ transform: near }}
        >
          <PhotoPlane layer="frontRow" prefix={prefix} />
        </m.div>
        <m.div className="absolute inset-0 flex" style={{ opacity: still }}>
          <CollagePhoto eager={!inAlbum} />
        </m.div>
      </m.div>
    </div>
  )
}

export function DepthPortrait(props: PortraitProps) {
  return (
    <MotionProvider>
      <Portrait {...props} />
    </MotionProvider>
  )
}
