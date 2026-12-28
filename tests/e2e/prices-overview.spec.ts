import { expect, test } from './fixtures'

test('Bisherige Vorschau-Links führen zum Inhalt auf der Startseite', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  for (const [path, target] of [
    ['preise', 'angebot'],
    ['geschichte', 'geschichte'],
    ['qualifikationen', 'qualifikationen'],
  ]) {
    await page.goto('/' + path + '?ref=preview')
    await expect(page).toHaveURL('/?ref=preview#' + target)
    await expect(page.locator('#' + target)).toBeInViewport()
    if (target === 'geschichte')
      await expect(page.locator('#geschichte')).toHaveJSProperty('open', true)
  }
})

for (const width of [320, 1366]) {
  test('Die Betreuungspreise gelten auch im Rechner bei ' + width + 'px', async ({ page }) => {
    await page.setViewportSize({ width, height: 800 })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.clock.setFixedTime(new Date('2026-10-02T10:00:00+02:00'))
    await page.goto('/#angebot')
    await page.getByRole('link', { name: 'Betreuung & Preisrechner' }).click()
    await page.getByRole('link', { name: 'Preise & Preisrechner' }).click()
    await expect(page).toHaveURL('/hundebetreuung#preise')
    const care = page.locator('#preise')
    const calculator = page.locator('#price-calculator-panel')
    const twoDogs = calculator.getByRole('button', { name: '2 Hunde auswählen' })
    await expect(care.locator('data')).toHaveText(['35', '40', '25', '45', '50'])
    await care.getByRole('button', { name: '2 Hunde auswählen' }).click()
    await care.getByRole('switch', { name: 'Feiertagspreise anzeigen' }).click()
    await expect(care.locator('data')).toHaveText(['90', '105', '25', '55', '65'])
    await care.getByRole('button', { name: 'Gesamtpreis berechnen' }).click()
    await expect(twoDogs).toHaveAttribute('aria-pressed', 'true')
    await calculator.getByRole('button', { name: '2. Oktober 2026', exact: true }).click()
    await calculator.getByRole('button', { name: '5. Oktober 2026', exact: true }).click()
    const total = calculator.getByRole('status', { name: 'Gesamtpreis', exact: true })
    await expect(total).toHaveText('245 €')
    await calculator.getByRole('button', { name: '1 Hund auswählen' }).click()
    await expect(total).toHaveText('140 €')
    await expect(calculator.getByRole('link', { name: 'Verfügbarkeit anfragen' })).toHaveAttribute(
      'href',
      '#kontakt',
    )
    await care.getByRole('button', { name: 'Zur Preisübersicht' }).click()
    await expect(care.getByRole('button', { name: '1 Hund auswählen' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
  })
}
