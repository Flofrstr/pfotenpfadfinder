const berlinTime = new Intl.DateTimeFormat('de-DE', {
  timeZone: 'Europe/Berlin',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
})

const radians = Math.PI / 180
const latitude = 51.32 * radians
const longitude = 7.34 * radians
const horizon = Math.sin((-50 / 60) * radians)
const dayMs = 86_400_000
const j2000 = Date.UTC(2000, 0, 1, 12)

// Gevelsberg. Apparent solar coordinates from https://aa.usno.navy.mil/faq/sun_approx
// Sunrise/set occur when the Sun's centre crosses 50 arcminutes below the horizon.
function isNight(date: Date) {
  // Switch in the local calendar minute containing the crossing, including on DST days.
  const instant = Math.floor(date.getTime() / 60_000) * 60_000 + 59_000
  const days = (instant - j2000) / dayMs
  const anomaly = (357.529 + 0.98560028 * days) * radians
  const meanLongitude = (280.459 + 0.98564736 * days) * radians
  const ecliptic =
    meanLongitude + (1.915 * Math.sin(anomaly) + 0.02 * Math.sin(2 * anomaly)) * radians
  const tilt = (23.439 - 0.00000036 * days) * radians
  const rightAscension = Math.atan2(Math.cos(tilt) * Math.sin(ecliptic), Math.cos(ecliptic))
  const declination = Math.asin(Math.sin(tilt) * Math.sin(ecliptic))
  const hourAngle =
    ((instant % dayMs) / dayMs - 0.5) * 2 * Math.PI + longitude + meanLongitude - rightAscension
  const sinAltitude =
    Math.sin(latitude) * Math.sin(declination) +
    Math.cos(latitude) * Math.cos(declination) * Math.cos(hourAngle)
  return sinAltitude < horizon
}

export function sceneTime(date: Date) {
  const parts = berlinTime.formatToParts(date)
  const part = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find(piece => piece.type === type)?.value
  const month = Number(part('month'))
  const day = Number(part('day'))
  const season =
    month === 12 || month < 3 ? 'winter' : month < 6 ? 'spring' : month < 9 ? 'summer' : 'autumn'
  return {
    today: [part('year'), part('month'), part('day')].join('-'),
    season,
    night: isNight(date),
    festive: month === 12,
    christmasHat: month === 12 && day <= 26,
  } as const
}
