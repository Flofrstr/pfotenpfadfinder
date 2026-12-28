import { expect, test, type Page } from './fixtures'

import { contactFields, formNames } from '../../components/contact-form-fields'

function monitorBrowserErrors(page: Page) {
  const errors: string[] = []

  page.on('console', message => {
    if (message.type() === 'error') errors.push(`console: ${message.text()}`)
  })
  page.on('pageerror', error => errors.push(`pageerror: ${error.message}`))

  return () => expect(errors, 'Die Interaktion erzeugt Browser- oder Hydration-Fehler').toEqual([])
}

test('der Sprunglink führt Tastaturnutzer direkt zum Hauptinhalt', async ({ page }) => {
  const assertNoBrowserErrors = monitorBrowserErrors(page)
  await page.goto('/', { waitUntil: 'load' })

  const skipLink = page.getByRole('link', { name: 'Zum Hauptinhalt springen' })
  await page.keyboard.press('Tab')
  await expect(skipLink).toBeFocused()
  await expect(skipLink).toBeVisible()

  await page.keyboard.press('Enter')
  await expect(page.locator('main#main-content')).toBeFocused()
  await expect(page).toHaveURL(/#main-content$/)
  assertNoBrowserErrors()
})

test('auf schmalen Displays hat der Menübutton Platz neben dem Schriftzug', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 })
  await page.goto('/')
  await page.evaluate(() => document.fonts.ready)
  const wordmark = page.getByRole('banner').getByText('PFOTENPFADFINDER', { exact: true })
  const menuButton = page.getByRole('button', { name: 'Mobiles Menü öffnen' })
  const rightEdge = await wordmark.evaluate(element => element.getBoundingClientRect().right)
  const leftEdge = await menuButton.evaluate(element => element.getBoundingClientRect().left)
  expect(rightEdge).toBeLessThan(leftEdge)
})

test('Die Menüpunkte passen auch auf den kleinsten Displays jeweils in eine Zeile', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await page.getByRole('button', { name: 'Mobiles Menü öffnen' }).click()
  const nav = page.getByRole('navigation', { name: 'Mobile Hauptnavigation' })
  const links = nav.getByRole('link')
  await expect(links).toHaveText([
    'Über mich',
    'Mein Angebot',
    'Einblicke',
    'Maulkorbberatung',
    'Preise',
    'FAQ',
    'Kontakt',
  ])
  await expect(nav.getByRole('link', { name: 'Maulkorbberatung' })).toHaveAttribute(
    'href',
    '/maulkorbberatung',
  )
  await expect(nav.getByRole('link', { name: 'Preise' })).toHaveAttribute('href', '/preise')
  await expect(nav.getByRole('link', { name: 'FAQ' })).toHaveAttribute('href', '/#faq')
  await page.evaluate(() => document.fonts.ready)
  for (const link of await links.all()) {
    expect(
      await link.evaluate(element => {
        const text = document.createRange()
        text.selectNodeContents(element)
        const bounds = text.getBoundingClientRect()
        return text.getClientRects().length === 1 && bounds.left >= 0 && bounds.right <= innerWidth
      }),
    ).toBe(true)
  }
  await nav.getByRole('link', { name: 'Maulkorbberatung' }).click()
  await expect(page).toHaveURL('/maulkorbberatung')
  await expect(nav).toBeHidden()
  await expect(page.getByRole('heading', { level: 1, name: 'Maulkorbberatung' })).toBeVisible()
})

test('das mobile Menü ist per Tastatur ein vollständiger Dialog', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  const assertNoBrowserErrors = monitorBrowserErrors(page)
  await page.goto('/', { waitUntil: 'load' })

  const menuButton = page.locator('button[aria-controls="mobile-navigation-dialog"]')
  await expect(menuButton).toHaveAccessibleName(/menü öffnen/i)
  await expect(menuButton).toHaveAttribute('aria-expanded', 'false')
  await expect(menuButton).toHaveAttribute('aria-controls')
  await menuButton.click()

  const dialog = page.getByRole('dialog')
  await expect(dialog).toBeVisible()
  await expect(dialog).toHaveAttribute('aria-modal', 'true')
  await expect(dialog.getByRole('navigation', { name: 'Mobile Hauptnavigation' })).toBeVisible()
  await expect(menuButton).toHaveAttribute('aria-expanded', 'true')
  await expect(menuButton).toHaveAccessibleName(/menü schließen/i)
  await expect
    .poll(() => page.evaluate(() => getComputedStyle(document.body).overflow))
    .toBe('hidden')
  expect(await dialog.evaluate(element => element.contains(document.activeElement))).toBe(true)

  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await expect(menuButton).toHaveAttribute('aria-expanded', 'false')
  await expect(menuButton).toHaveAccessibleName(/menü öffnen/i)
  await expect(menuButton).toBeFocused()
  await expect
    .poll(() => page.evaluate(() => getComputedStyle(document.body).overflow))
    .not.toBe('hidden')

  await menuButton.click()
  await expect(dialog).toBeVisible()
  await page.setViewportSize({ width: 1280, height: 800 })
  await expect(menuButton).toHaveAttribute('aria-expanded', 'false')
  await expect
    .poll(() => page.evaluate(() => getComputedStyle(document.body).overflow))
    .not.toBe('hidden')
  assertNoBrowserErrors()
})

test('das Design-Menü startet bei jedem Laden im Systemmodus und reagiert auf Änderungen', async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' })
  await page.addInitScript(() => localStorage.setItem('theme', 'light'))
  await page.goto('/')
  const toggle = page.getByRole('button', { name: 'Theme wechseln' })
  const light = page.getByRole('menuitemradio', { name: 'Hell' })
  const system = page.getByRole('menuitemradio', { name: 'System' })
  const root = page.locator('html')

  await expect(toggle).toBeEnabled()
  await expect(root).toHaveClass(/\bdark\b/)
  await page.emulateMedia({ colorScheme: 'light' })
  await expect(root).toHaveClass(/\blight\b/)
  await page.emulateMedia({ colorScheme: 'dark' })
  await expect(root).toHaveClass(/\bdark\b/)
  await toggle.press('Enter')
  await expect(system).toBeChecked()
  await expect(light).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(toggle).toBeFocused()
  await expect(root).toHaveClass(/\blight\b/)

  await page.reload()
  await expect(toggle).toBeEnabled()
  await expect(root).toHaveClass(/\bdark\b/)
  await toggle.press('Enter')
  await expect(system).toBeChecked()
})

test('Preisübersicht und Rechner sind verständlich bedienbar', async ({ page }) => {
  const assertNoBrowserErrors = monitorBrowserErrors(page)
  await page.goto('/hundebetreuung', { waitUntil: 'load' })

  const prices = page.locator('section#preise')
  await expect(prices.getByRole('tablist')).toHaveCount(0)
  const holidaySwitch = prices.getByRole('switch', { name: 'Feiertagspreise anzeigen' })
  await expect(holidaySwitch).not.toBeChecked()
  const careCard = prices.getByRole('region', { name: 'Hundebetreuung', exact: true })
  await expect(prices.getByRole('region', { name: 'Gassi gehen' })).toHaveCount(0)
  const trialCard = prices.getByRole('region', { name: 'Kennenlernen', exact: true })
  await expect(careCard.locator('data')).toHaveText(['35', '40'])
  const oneDog = prices.getByRole('button', { name: '1 Hund auswählen' })
  const twoDogs = prices.getByRole('button', { name: '2 Hunde auswählen' })
  await expect(oneDog).toHaveAttribute('aria-pressed', 'true')
  await holidaySwitch.focus()
  await holidaySwitch.press('Space')
  await expect(holidaySwitch).toBeChecked()
  await expect(careCard.locator('data')).toHaveText(['52,5', '60'])
  await expect(trialCard.locator('data')).toHaveText(['25', '45', '50'])
  await expect(trialCard).not.toContainText('Zahlungseingang')
  await expect(trialCard.getByText('Probetag', { exact: true })).toBeVisible()
  await expect(careCard.getByText('+10€', { exact: true })).toBeVisible()
  await expect(prices).not.toContainText(/Fahrtkosten|1,60\s*€/i)
  await twoDogs.focus()
  await twoDogs.press('Enter')
  await expect(twoDogs).toHaveAttribute('aria-pressed', 'true')
  await expect(oneDog).toHaveAttribute('aria-pressed', 'false')
  await expect(careCard.locator('data')).toHaveText(['90', '105'])
  await expect(trialCard.locator('data')).toHaveText(['25', '55', '65'])
  await holidaySwitch.press('Enter')
  await expect(holidaySwitch).not.toBeChecked()
  await expect(careCard.locator('data')).toHaveText(['60', '70'])
  await expect(trialCard.locator('data')).toHaveText(['25', '55', '65'])

  await prices.getByRole('button', { name: 'Gesamtpreis berechnen' }).click()
  await expect(prices.getByRole('heading', { name: 'Preisrechner', exact: true })).toBeFocused()
  await expect(twoDogs).toHaveAttribute('aria-pressed', 'true')
  await prices.getByRole('button', { name: '3 Hunde auswählen' }).click()
  await prices.getByRole('button', { name: 'Zur Preisübersicht' }).click()
  await expect(
    prices.getByRole('heading', { name: 'Preise & Services', exact: true }),
  ).toBeFocused()
  await expect(prices.getByRole('button', { name: '3 Hunde auswählen' })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  await expect(careCard.locator('data')).toHaveText(['85', '100'])
  await expect(trialCard.locator('data')).toHaveText(['25', '65', '75'])

  assertNoBrowserErrors()
})

test('Die Startseite bietet beide Steuerelemente für die Kundenstimmen', async ({ page }) => {
  const assertNoBrowserErrors = monitorBrowserErrors(page)
  await page.goto('/#stimmen')
  await expect(page.getByRole('button', { name: 'Vorheriges Testimonial' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Nächstes Testimonial' })).toBeVisible()
  await expect(page.locator('#stimmen')).toBeInViewport()
  assertNoBrowserErrors()
})

test('Die Preisfrage führt je nach Seite zur Übersicht oder direkt zum Betreuungsrechner', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  for (const [path, destination] of [
    ['/', '/preise'],
    ['/hundebetreuung', '#preise'],
  ]) {
    await page.goto(path + '#faq')
    const faq = page.locator('#faq')
    await faq.getByText('Preise & Buchung', { exact: true }).click()
    await faq.getByText('Was kostet die Hundebetreuung?', { exact: true }).click()
    const more = faq.getByRole('link', { name: 'Zu den Preisen und zum Preisrechner' })
    await expect(more).toHaveAttribute('href', destination)
    await more.press('Enter')
    await expect(page).toHaveURL(destination.startsWith('#') ? path + destination : destination)
    await expect(page.locator('#preise')).toBeInViewport()
  }
})

test('mobil bleibt die Hundeauswahl beim Preisvergleich in Reichweite', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/hundebetreuung')
  const prices = page.locator('section#preise')
  for (const name of ['Hundebetreuung', 'Kennenlernen']) {
    await expect(prices.getByRole('region', { name, exact: true })).toBeVisible()
  }
  await prices.getByRole('button', { name: '3 Hunde auswählen' }).click()
  await expect(prices.getByRole('region', { name: 'Hundebetreuung' }).locator('data')).toHaveText([
    '85',
    '100',
  ])
  await prices.getByRole('switch', { name: 'Feiertagspreise anzeigen' }).click()
  await expect(prices.getByRole('region', { name: 'Hundebetreuung' }).locator('data')).toHaveText([
    '127,5',
    '150',
  ])
  await expect(prices.getByRole('region', { name: 'Kennenlernen' }).locator('data')).toHaveText([
    '25',
    '65',
    '75',
  ])
  const trial = prices.getByRole('region', { name: 'Kennenlernen', exact: true })
  const one = prices.getByRole('button', { name: '1 Hund auswählen' })
  const three = prices.getByRole('button', { name: '3 Hunde auswählen' })
  for (const [width, height] of [
    [320, 568],
    [390, 844],
    [844, 390],
  ]) {
    await page.setViewportSize({ width, height })
    await trial.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }))
    const top = await trial.evaluate(el => el.getBoundingClientRect().top)
    const headerBottom = await page
      .getByRole('banner')
      .evaluate(el => el.getBoundingClientRect().bottom)
    for (const button of [one, three]) {
      await expect(button).toBeInViewport({ ratio: 1 })
      expect((await button.boundingBox())?.y).toBeGreaterThanOrEqual(headerBottom - 1)
      await button.click()
      await expect(button).toHaveAttribute('aria-pressed', 'true')
      expect(await trial.evaluate(el => el.getBoundingClientRect().top)).toBeCloseTo(top, 0)
    }
  }
  await page.locator('#faq').evaluate(el => el.scrollIntoView({ behavior: 'instant' }))
  await expect(one).not.toBeInViewport()
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
})

test('beide Kontaktformulare halten den Netlify-Vertrag ein, ohne zu senden', async ({ page }) => {
  const assertNoBrowserErrors = monitorBrowserErrors(page)
  await page.goto('/', { waitUntil: 'load' })

  for (const name of formNames) {
    const form = page.locator('section#kontakt form[name="' + name + '"]')
    await expect(form).toHaveCount(1)
    await expect(form).toHaveAttribute('action', '/contact-form.html')
    await expect(form).toHaveAttribute('method', /post/i)
    await expect(form).toHaveAttribute('data-netlify', 'true')
    await expect(form).toHaveAttribute('netlify-honeypot', 'bot-field')
    await expect(form.locator('input[name="form-name"][value="' + name + '"]')).toHaveCount(1)

    const honeypot = form.locator('input[name="bot-field"]')
    await expect(honeypot).toHaveAttribute('type', 'text')
    await expect(honeypot).not.toHaveAttribute('type', 'hidden')
    await expect(honeypot).toHaveAttribute('tabindex', '-1')

    for (const field of contactFields(name)) {
      const control = form.locator(`[name="${field.name}"]`)
      await expect(control).toHaveCount(1)
      await expect(control).toHaveAttribute('autocomplete', field.autoComplete)
      if (field.type === 'file' || field.type === 'checkbox') {
        await expect(control).toHaveAttribute('type', field.type)
        expect(await control.getAttribute('maxlength')).toBeNull()
      } else {
        await expect(control).toHaveAttribute('maxlength', String(field.maxLength))
      }
      if (field.required) await expect(control).toHaveAttribute('required', '')
      else await expect(control).not.toHaveAttribute('required', '')
    }

    await expect(form.locator('[aria-live="polite"]')).toHaveCount(0)
  }
  await expect(page.locator('#contact-panel [aria-live="polite"]')).toHaveCount(1)
  await expect(page.locator('#maulkorbberatung-panel [aria-live="polite"]')).toHaveCount(1)
  assertNoBrowserErrors()
})
