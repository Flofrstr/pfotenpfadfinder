'use client'

import { CalendarDays, Flower2, Leaf, Snowflake, Sun, TreePine } from 'lucide-react'
import { useSeasonChoice } from '@/components/scene-clock'
import { Button } from '@/components/ui/button'

const options = [
  ['auto', 'Automatisch', CalendarDays],
  ['spring', 'Frühling', Flower2],
  ['summer', 'Sommer', Sun],
  ['autumn', 'Herbst', Leaf],
  ['winter', 'Winter', Snowflake],
  ['christmas', 'Weihnachten', TreePine],
] as const

export function SeasonSwitcher() {
  const preview = useSeasonChoice()
  if (!preview) return null

  return (
    <div className="flex justify-center bg-grass px-3 pt-4 pb-1">
      <fieldset className="grid w-full max-w-md grid-cols-3 gap-1 rounded-xl border border-foreground/10 bg-background p-1 sm:w-auto sm:max-w-none sm:grid-cols-6 lg:flex">
        <legend className="sr-only">Jahreszeit in der Vorschau</legend>
        {options.map(([value, name, Icon]) => (
          <Button
            key={value}
            type="button"
            size="sm"
            variant="ghost"
            className="min-h-11 flex-col gap-1 rounded-lg px-1 text-[.7rem] hover:bg-grass hover:text-foreground aria-pressed:bg-primary aria-pressed:text-primary-foreground max-[360px]:text-[.625rem] sm:min-w-[5.5rem] sm:text-xs lg:flex-row lg:gap-2 lg:px-3 lg:text-sm"
            aria-pressed={preview.choice === value}
            onClick={() => preview.setChoice(value)}
          >
            <Icon aria-hidden="true" className="size-4" />
            {name}
          </Button>
        ))}
      </fieldset>
    </div>
  )
}
