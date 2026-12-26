'use client'

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { sceneTime } from '@/lib/scene-time'

type Scene = ReturnType<typeof sceneTime>

const initial: Scene = {
  today: '',
  season: 'spring',
  night: false,
  festive: false,
  christmasHat: false,
}
const SceneContext = createContext<Scene>(initial)

export function SceneClock({ children }: { children: ReactNode }) {
  const [scene, setScene] = useState(initial)
  useEffect(() => {
    const update = () => {
      const next = sceneTime(new Date())
      setScene(old =>
        old.today === next.today &&
        old.season === next.season &&
        old.night === next.night &&
        old.festive === next.festive &&
        old.christmasHat === next.christmasHat
          ? old
          : next,
      )
    }
    let timer: number
    const tick = () => {
      update()
      timer = window.setTimeout(tick, 60_000 - (Date.now() % 60_000))
    }
    tick()
    document.addEventListener('visibilitychange', update)
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('visibilitychange', update)
    }
  }, [])
  return <SceneContext value={scene}>{children}</SceneContext>
}

export function useScene() {
  return useContext(SceneContext)
}

interface ShowThroughProps {
  date: string
  children: ReactNode
}

export function ShowThrough({ date, children }: ShowThroughProps) {
  const { today } = useScene()
  return today <= date ? children : null
}
