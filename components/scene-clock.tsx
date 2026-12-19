'use client'

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { sceneTime } from '@/lib/scene-time'

type Scene = ReturnType<typeof sceneTime>
type SeasonChoice = Scene['season'] | 'christmas' | 'auto'
const ChoiceContext = createContext<{
  choice: SeasonChoice
  setChoice: (choice: SeasonChoice) => void
} | null>(null)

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
  const [choice, setChoice] = useState<SeasonChoice>('auto')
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
  const selection = useMemo(() => ({ choice, setChoice }), [choice])
  const christmas = choice === 'christmas'
  const current: Scene =
    choice === 'auto'
      ? scene
      : {
          today: scene.today,
          season: christmas ? 'winter' : choice,
          night: scene.night,
          festive: christmas,
          christmasHat: christmas,
        }
  return (
    <ChoiceContext value={selection}>
      <SceneContext value={current}>{children}</SceneContext>
    </ChoiceContext>
  )
}

export function useScene() {
  return useContext(SceneContext)
}

export function useSeasonChoice() {
  return useContext(ChoiceContext)
}
