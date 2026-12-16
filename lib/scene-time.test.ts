import { describe, expect, it } from 'vitest'

import { sceneTime } from '@/lib/scene-time'

describe('Illustrationen in Gevelsberg', () => {
  it.each([
    ['2026-02-28T22:59:00Z', 'winter', true, false],
    ['2026-02-28T23:00:00Z', 'spring', true, false],
    ['2026-05-31T22:00:00Z', 'summer', true, false],
    ['2026-06-15T19:00:00Z', 'summer', false, false],
    ['2026-08-31T22:00:00Z', 'autumn', true, false],
    ['2026-11-30T23:00:00Z', 'winter', true, true],
    ['2026-12-16T07:00:00Z', 'winter', false, true],
    ['2026-12-16T16:00:00Z', 'winter', true, true],
    ['2026-12-31T23:00:00Z', 'winter', true, false],
  ] as const)('wählt Saison und Tageszeit für %s', (instant, season, night, festive) => {
    expect(sceneTime(new Date(instant))).toEqual({ season, night, festive })
  })
})
