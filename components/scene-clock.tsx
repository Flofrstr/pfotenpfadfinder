'use client'

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { sceneTime } from '@/lib/scene-time'

type Scene = ReturnType<typeof sceneTime>
const initial: Scene = { season: 'spring', night: false, festive: false }
const SceneContext = createContext<Scene>(initial)

export function SceneClock({ children }: { children: ReactNode }) {
  const [scene, setScene] = useState(initial)
  useEffect(() => {
    const update = () => {
      const next = sceneTime(new Date())
      setScene(old =>
        old.season === next.season && old.night === next.night && old.festive === next.festive
          ? old
          : next,
      )
    }
    update()
    const timer = setInterval(update, 60_000)
    document.addEventListener('visibilitychange', update)
    return () => {
      clearInterval(timer)
      document.removeEventListener('visibilitychange', update)
    }
  }, [])
  return <SceneContext value={scene}>{children}</SceneContext>
}

export function useScene() {
  return useContext(SceneContext)
}
