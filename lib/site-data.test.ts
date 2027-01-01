import { describe, expect, it } from 'vitest'

import { SITE_DATA } from '@/lib/site-data'

describe('Website-Fakten', () => {
  const answers = SITE_DATA.faqCategories.flatMap(category =>
    category.items.map(item => item.answer),
  )

  it('erklärt in den FAQ die Verfügbarkeit und den Ablauf der Probebetreuung', () => {
    const text = answers.join(' ')
    expect(text).toContain(SITE_DATA.availability.detail)
    expect(text).toContain('ein Probetag und eine Probeübernachtung')
    expect(text).not.toMatch(/kurzfristig buchen|jederzeit möglich/i)
  })

  it('unterscheidet die erste Betreuung von kurzfristigen Anfragen für bereits betreute Hunde', () => {
    const { detail } = SITE_DATA.availability
    expect(detail).toMatch(/erste Betreuung.*Vorlauf/)
    expect(detail).toMatch(/Hund schon betreut.*kurzfristig oder im Notfall.*freien Platz/)
    expect(answers.find(answer => answer.includes(detail))).toMatch(
      /entfallen.*Kennenlernen.*Probetag.*Probeübernachtung/,
    )
  })

  it('nennt für das Kennenlernen mit Gassirunde den Preis ohne Zahlungsvorbehalt', () => {
    const answer = answers.find(text => text.includes('persönliches Kennenlernen'))
    expect(answer).toContain('Gassirunde')
    expect(answer).toContain(`${SITE_DATA.pricing.meetAndGreet.firstDog} €`)
    expect(answer).not.toContain('Zahlung')
  })
})
