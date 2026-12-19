import { describe, expect, it } from 'vitest'

import { vacationsDuring } from '@/lib/vacations'

describe('Urlaubszeiten', () => {
  it('schließt den ersten und letzten Urlaubstag ein', () => {
    expect(vacationsDuring('2027-03-05', '2027-03-06')).toHaveLength(1)
    expect(vacationsDuring('2027-03-14', '2027-03-15')).toHaveLength(1)
    expect(vacationsDuring('2027-03-15', '2027-07-16')).toHaveLength(0)
    expect(vacationsDuring('2027-07-31')).toHaveLength(1)
  })

  it('erkennt auch vollständig eingeschlossene Urlaube und den Jahreswechsel', () => {
    expect(vacationsDuring('2027-07-16', '2028-01-03')).toEqual([
      { start: '2027-07-17', end: '2027-07-31' },
      { start: '2027-12-18', end: '2028-01-02' },
    ])
    expect(vacationsDuring('2028-01-02')).toHaveLength(1)
    expect(vacationsDuring('2028-01-03')).toHaveLength(0)
    expect(vacationsDuring('2028-03-06')).toHaveLength(0)
  })
})
