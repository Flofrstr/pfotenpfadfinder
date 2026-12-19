import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface DogCountProps {
  value: number
  onChange: (count: number) => void
  onIntent?: () => void
  className?: string
  comparison?: boolean
}

export function DogCount({
  value,
  onChange,
  onIntent,
  className,
  comparison = false,
}: DogCountProps) {
  return (
    <div className={cn('grid grid-cols-3 gap-2', className)}>
      {[1, 2, 3].map(count => {
        const label = count === 1 ? '1 Hund' : count + ' Hunde'
        return (
          <Button
            key={count}
            variant="choice"
            type="button"
            aria-label={comparison ? 'Gesamtpreis für ' + label : label + ' auswählen'}
            aria-pressed={count === value}
            onClick={() => {
              if (value !== count) onChange(count)
            }}
            onFocus={onIntent}
            onPointerEnter={onIntent}
            className="min-w-0 px-1 max-[360px]:text-xs lg:px-4"
          >
            {label}
          </Button>
        )
      })}
    </div>
  )
}
