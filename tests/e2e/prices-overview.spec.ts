import { expect, test } from './fixtures'

test('Von der Startseite über die Preisübersicht zu beiden Angeboten', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 900 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await page.getByRole('banner').getByRole('link', { name: 'Preise', exact: true }).click()
  await expect(page).toHaveURL('/preise')
  await expect(page.getByRole('heading', { level: 1, name: 'Preise' })).toBeVisible()

  for (const [service, path] of [
    ['Hundebetreuung', '/hundebetreuung'],
    ['Maulkorbberatung', '/maulkorbberatung'],
  ] as const) {
    const sheet = page.getByRole('article', { name: service })
    await sheet.getByRole('link', { name: 'Zur ' + service }).click()
    await expect(page).toHaveURL(path)
    await expect(page.getByRole('heading', { level: 1, name: service })).toBeVisible()
    await expect(page.locator('#preise')).toBeVisible()
    await page.goBack()
    await expect(page).toHaveURL('/preise')
  }

  await page.getByRole('link', { name: 'Zurück zu meinen Angeboten' }).click()
  await expect(page).toHaveURL('/#angebot')
  await expect(page.locator('#angebot')).toBeInViewport()
})

for (const width of [320, 1366]) {
  test(`Getrennte Preislisten und synchronisierter Betreuungsrechner bei ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 800 })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.clock.setFixedTime(new Date('2026-10-02T10:00:00+02:00'))
    await page.goto('/preise')
    const care = page.getByRole('article', { name: 'Hundebetreuung' })
    const muzzle = page.getByRole('article', { name: 'Maulkorbberatung' })
    const calculator = page.locator('#preisrechner')
    const twoDogs = calculator.getByRole('button', { name: '2 Hunde auswählen' })
    await expect(twoDogs).toHaveAttribute('aria-pressed', 'false')
    await expect(care.locator('data')).toHaveText(['35', '40', '25', '45', '50'])
    await expect(muzzle.getByRole('switch')).toHaveCount(0)
    const muzzlePrices = ['ab 35 €', 'ab 35 €', 'ab 15 €', 'ab 20 €', 'ab 10 €', 'ab 20 €']
    await expect(muzzle.locator('dd')).toHaveText(muzzlePrices)

    await care.getByRole('button', { name: '2 Hunde auswählen' }).click()
    await care.getByRole('switch', { name: 'Feiertagspreise anzeigen' }).click()
    await expect(care.locator('data')).toHaveText(['90', '105', '25', '55', '65'])
    await expect(muzzle.locator('dd')).toHaveText(muzzlePrices)
    if (width === 320) {
      await page
        .getByRole('main')
        .getByRole('link', { name: 'Maulkorbberatung', exact: true })
        .click()
      await expect(muzzle.getByRole('heading', { level: 2 })).toBeInViewport()
    }

    await page.getByRole('link', { name: 'Gesamtpreis berechnen' }).click()
    await expect(page).toHaveURL('/preise#preisrechner')
    await expect(twoDogs).toHaveAttribute('aria-pressed', 'true')
    await calculator.getByRole('button', { name: '2. Oktober 2026', exact: true }).click()
    await calculator.getByRole('button', { name: '5. Oktober 2026', exact: true }).click()
    const total = calculator.getByRole('status', { name: 'Gesamtpreis', exact: true })
    await expect(total).toHaveText('245 €')
    await calculator.getByRole('button', { name: '1 Hund auswählen' }).click()
    await expect(total).toHaveText('140 €')
    await expect(care.getByRole('button', { name: '1 Hund auswählen' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    await expect(calculator.getByRole('link', { name: 'Verfügbarkeit anfragen' })).toHaveAttribute(
      'href',
      '/hundebetreuung#kontakt',
    )
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
  })
}
