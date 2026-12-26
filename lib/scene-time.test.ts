import { describe, expect, it } from 'vitest'

import { sceneTime } from '@/lib/scene-time'

describe('Illustrationen in Gevelsberg', () => {
  // Sunrise and sunset checked against timeanddate.de/sonne/deutschland/gevelsberg.
  it.each([
    ['03-20', '06:33', '18:43', '+01:00'],
    ['03-28', '06:15', '18:56', '+01:00'],
    ['03-29', '07:13', '19:58', '+02:00'],
    ['06-21', '05:14', '21:50', '+02:00'],
    ['09-23', '07:18', '19:26', '+02:00'],
    ['10-24', '08:09', '18:19', '+02:00'],
    ['10-25', '07:11', '17:17', '+01:00'],
    ['12-17', '08:30', '16:23', '+01:00'],
  ])('folgt Sonnenaufgang und Sonnenuntergang am %s', (date, sunrise, sunset, offset) => {
    const nightAt = (time: string, minutes: number) =>
      sceneTime(new Date(Date.parse(`2026-${date}T${time}:00${offset}`) + minutes * 60_000)).night
    // Published tables and the solar model may disagree by one minute.
    expect(nightAt(sunrise, -2)).toBe(true)
    expect(nightAt(sunrise, 1)).toBe(false)
    expect(nightAt(sunset, -2)).toBe(false)
    expect(nightAt(sunset, 1)).toBe(true)
  })

  it.each([
    ['2026-02-28T22:59:00Z', 'winter', true, false],
    ['2026-02-28T23:00:00Z', 'spring', true, false],
    ['2026-05-31T22:00:00Z', 'summer', true, false],
    ['2026-06-15T19:00:00Z', 'summer', false, false],
    ['2026-08-31T22:00:00Z', 'autumn', true, false],
    ['2026-11-30T23:00:00Z', 'winter', true, true],
    ['2026-12-16T08:00:00Z', 'winter', false, true],
    ['2026-12-16T16:00:00Z', 'winter', true, true],
    ['2026-12-31T23:00:00Z', 'winter', true, false],
  ] as const)('wählt Saison und Tageszeit für %s', (instant, season, night, festive) => {
    expect(sceneTime(new Date(instant))).toMatchObject({ season, night, festive })
  })

  it.each([
    ['2026-11-30T22:59:59Z', false],
    ['2026-11-30T23:00:00Z', true],
    ['2026-12-26T22:59:59Z', true],
    ['2026-12-26T23:00:00Z', false],
    ['2026-12-31T23:00:00Z', false],
    ['2027-12-01T10:00:00Z', true],
  ] as const)(
    'zeigt die Weihnachtsmütze nur vom 1. bis 26. Dezember in Gevelsberg (%s)',
    (instant, expected) => {
      expect(sceneTime(new Date(instant)).christmasHat).toBe(expected)
    },
  )
})
