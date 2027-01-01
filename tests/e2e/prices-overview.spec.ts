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
      await expect(
        page.getByRole('heading', { name: 'Meine Geschichte mit Hunden' }),
      ).toBeInViewport()
  }
})

for (const width of [320, 1366]) {
  test(
    'Preisübersicht zeigt beide Listen und den Rechner im Angebot bei ' + width + 'px',
    async ({ page }) => {
      await page.setViewportSize({ width, height: 800 })
      await page.emulateMedia({ reducedMotion: 'reduce' })
      await page.goto('/#angebot')
      const prices = page.locator('#angebot #preisvergleich')
      const summary = prices.locator('summary')
      await expect(prices).toHaveJSProperty('open', false)
      await summary.press('Enter')
      const lists = prices.locator('dl')
      await expect(lists).toHaveCount(2)
      await expect(lists.first().locator('dd')).toHaveText([
        'ab 35 €',
        'ab 40 €',
        '+10 €',
        '25 €',
        '45 €',
        '50 €',
      ])
      await expect(lists.last().locator('dd')).toHaveText([
        'ab 35 €',
        'ab 35 €',
        'ab 15 €',
        'ab 20 €',
        'ab 10 €',
        'ab 20 €',
      ])
      const [care, muzzle] = await lists.evaluateAll(nodes =>
        nodes.map(node => node.getBoundingClientRect()),
      )
      if (width < 768) expect(muzzle.top).toBeGreaterThan(care.bottom)
      else expect(muzzle.left).toBeGreaterThan(care.right)
      await expect(prices.getByRole('heading', { name: 'Betreuung berechnen' })).toBeVisible()
      const count = prices.getByRole('button', { name: '2 Hunde auswählen' })
      await count.click()
      await expect(count).toHaveAttribute('aria-pressed', 'true')
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
      await summary.press('Enter')
      await expect(prices).toHaveJSProperty('open', false)
      await summary.press('Enter')
      await expect(count).toHaveAttribute('aria-pressed', 'true')
    },
  )

  test('Die Betreuungspreise gelten auch im Rechner bei ' + width + 'px', async ({ page }) => {
    await page.setViewportSize({ width, height: 800 })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.clock.setFixedTime(new Date('2026-10-02T10:00:00+02:00'))
    await page.goto('/#angebot')
    await page.getByRole('link', { name: 'Betreuung & Preise' }).click()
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
