import { CalendarDays } from 'lucide-react'
import { CARE_AVAILABILITY } from '@/lib/site-data'
import { cn } from '@/lib/utils'

interface CareAvailabilityProps {
  id?: string
  className?: string
}

export function CareAvailability({ id, className }: CareAvailabilityProps) {
  return (
    <div
      role="note"
      id={id}
      className={cn(
        'flex items-start gap-3 rounded-md bg-grass p-3 text-sm leading-relaxed text-pretty',
        className,
      )}
    >
      <CalendarDays aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-fern" />
      <p>
        <strong className="mb-1 block text-fern">{CARE_AVAILABILITY.headline}</strong>
        {CARE_AVAILABILITY.detail}
      </p>
    </div>
  )
}
