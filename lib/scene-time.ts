const berlinTime = new Intl.DateTimeFormat('de-DE', {
  timeZone: 'Europe/Berlin',
  month: 'numeric',
  hour: 'numeric',
  hourCycle: 'h23',
})

// The illustrated day is shorter in winter. Hours refer to local time in Gevelsberg.
const daylight = [
  [8, 17],
  [8, 18],
  [7, 19],
  [7, 20],
  [6, 21],
  [5, 22],
  [5, 22],
  [6, 21],
  [7, 20],
  [8, 19],
  [8, 17],
  [8, 17],
] as const

export function sceneTime(date: Date) {
  const parts = berlinTime.formatToParts(date)
  const month = Number(parts.find(part => part.type === 'month')?.value)
  const hour = Number(parts.find(part => part.type === 'hour')?.value)
  const [start, end] = daylight[month - 1]
  const season =
    month === 12 || month < 3 ? 'winter' : month < 6 ? 'spring' : month < 9 ? 'summer' : 'autumn'
  return { season, night: hour < start || hour >= end, festive: month === 12 } as const
}
