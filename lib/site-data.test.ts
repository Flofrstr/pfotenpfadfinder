import { describe, expect, it } from 'vitest'

import { SITE_DATA } from '@/lib/site-data'

import { sceneTime } from '@/lib/scene-time'

describe('Website-Fakten', () => {
  it('begrenzt die Auslastungsmeldung auf den bestätigten Zeitraum in Gevelsberg', () => {
    const { bookedThrough, reviewAfter } = SITE_DATA.availability
    expect(bookedThrough < reviewAfter).toBe(true)
    expect(sceneTime(new Date('2026-12-31T22:59:59Z')).today).toBe('2026-12-31')
    expect(sceneTime(new Date('2026-12-31T23:00:00Z')).today).toBe('2027-01-01')
  })
  it('erzwingt nach dem Prüfdatum eine Aktualisierung des Verfügbarkeitsbanners', () => {
    const { today } = sceneTime(new Date())

    expect(
      today < SITE_DATA.availability.reviewAfter,
      `Das Verfügbarkeitsbanner muss aktualisiert werden: Prüfdatum ${SITE_DATA.availability.reviewAfter}, heute ${today}.`,
    ).toBe(true)
  })
})
