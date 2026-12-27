import { expect, test } from './fixtures'

test('Die Urlaubszeiten stehen vor beiden Formularen und enden um Mitternacht in Gevelsberg', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 })
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  await page.clock.install({ time: new Date('2027-03-14T23:59:30+01:00') })
  await page.goto('/#kontakt')
  const notice = page.locator('#urlaubszeiten')
  const periods = notice.getByRole('listitem')
  await expect(periods).toHaveText([
    '6. bis 14. März 2027',
    '17. bis 31. Juli 2027',
    '18. Dezember 2027 bis 2. Januar 2028',
  ])
  await page.clock.fastForward(60_000)
  await expect(periods).toHaveCount(2)
  await expect(periods.first()).toHaveText('17. bis 31. Juli 2027')

  await page.goto('/hundebetreuung#kontakt')
  await expect(periods).toHaveCount(2)
  await expect(page.getByRole('form', { name: 'Betreuung', exact: true })).toBeVisible()

  await page.clock.setSystemTime(new Date('2028-01-02T23:59:30+01:00'))
  await page.goto('/maulkorbberatung#kontakt')
  await expect(periods).toHaveText(['18. Dezember 2027 bis 2. Januar 2028'])
  await page.clock.fastForward(60_000)
  await expect(notice).toBeHidden()
  await expect(page.getByRole('form', { name: 'Maulkorbberatung' })).toBeVisible()
  await expect(page.getByRole('contentinfo')).toContainText('© 2028')
  expect(errors).toEqual([])
})

test('Der Preisrechner warnt bei Überschneidungen und bietet die Anfrage erst wieder außerhalb des Urlaubs an', async ({
  page,
}) => {
  await page.clock.setFixedTime(new Date('2027-03-01T12:00:00+01:00'))
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/hundebetreuung#preise')
  await page.getByRole('button', { name: 'Gesamtpreis berechnen' }).click()
  const calculator = page.getByRole('region', { name: 'Preisrechner', exact: true })
  const request = calculator.getByRole('link', { name: 'Verfügbarkeit anfragen' })
  const warning = calculator.getByText('Keine Betreuung während meines Urlaubs', { exact: false })
  const day = (label: string) => calculator.getByRole('button', { name: label, exact: true })

  await expect(day('6. März 2027 (Urlaub, keine Betreuung)')).toBeVisible()
  await day('5. März 2027').click()
  await day('15. März 2027').click()
  await expect(warning).toContainText('6. bis 14. März 2027')
  await expect(calculator.getByRole('link', { name: 'Meine Urlaubszeiten' })).toHaveAttribute(
    'href',
    '#urlaubszeiten',
  )
  await expect(request).toBeHidden()
  await expect(calculator.getByRole('link', { name: 'Anderen Zeitraum wählen' })).toBeVisible()
  await day('15. März 2027').click()
  await day('15. März 2027').click()
  await expect(warning).toBeHidden()
  await expect(request).toBeVisible()
})
