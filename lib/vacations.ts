import type { LocalDateKey } from '@/lib/pricing'

interface Vacation {
  start: LocalDateKey
  end: LocalDateKey
}

// In chronological order. Both boundary days count as vacation in Gevelsberg.
export const vacations: readonly Vacation[] = [
  { start: '2027-03-06', end: '2027-03-14' },
  { start: '2027-07-17', end: '2027-07-31' },
  { start: '2027-12-18', end: '2028-01-02' },
]

const dates = new Intl.DateTimeFormat('de-DE', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
})

export function vacationLabel({ start, end }: Vacation) {
  return dates.formatRange(new Date(start), new Date(end)).replace(/\s*–\s*/u, ' bis ')
}

export function vacationsDuring(start: LocalDateKey, end = start) {
  return vacations.filter(period => period.start <= end && period.end >= start)
}
