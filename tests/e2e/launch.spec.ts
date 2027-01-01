import { expect, test } from './fixtures'

test.use({ reducedMotion: 'reduce' })

test('Das Formular nimmt erst Eingaben an, wenn der Entwurf bereit ist', async ({ page }) => {
  const scripts = Promise.withResolvers<void>()
  await page.route('**/_next/static/**/*.js*', async route => {
    await scripts.promise
    await route.continue()
  })
  const form = page.getByRole('form', { name: 'Maulkorbberatung' })
  const length = form.getByRole('textbox', { name: 'Schnauzenlänge' })
  try {
    await page.goto('/maulkorbberatung#masse', { waitUntil: 'commit' })
    await expect(length).toBeDisabled()
    await expect(form.locator('input[type=file]').first()).toBeDisabled()
    await expect(form.getByLabel('Name', { exact: true })).toBeDisabled()
    await expect(form.getByRole('button', { name: 'Nachricht senden' })).toBeDisabled()
  } finally {
    scripts.resolve()
  }
  await length.fill('8,5')
  await form.getByLabel('Name', { exact: true }).fill('Muster')
  await expect(length).toHaveValue('8,5')
})

test('Eine erste Anfrage zur Betreuung braucht keinen Zeitraum', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 })
  await page.goto('/hundebetreuung#kontakt')
  const form = page.getByRole('form', { name: 'Betreuung', exact: true })
  const period = form.getByLabel(/Betreuungszeitraum/)
  const dated = form.getByRole('radio', { name: /konkreten Zeitraum/ })
  const open = form.getByRole('radio', { name: 'Der Zeitraum ist noch offen' })
  const group = form.getByRole('group', { name: 'Wann brauchst du Betreuung?' })
  const meeting = /Vor der ersten Betreuung lernen wir uns bei einer gemeinsamen Gassirunde kennen/
  await expect(dated).not.toBeChecked()
  await expect(open).not.toBeChecked()
  await expect(period).toHaveCount(0)
  await dated.check()
  await expect(group).toHaveAccessibleDescription(meeting)
  await expect(group.getByText(meeting)).toBeVisible()
  await expect(period).toHaveJSProperty('required', true)
  await period.fill('  ')
  await expect(period).toHaveValue('')
  await period.fill('Anfang August')
  await dated.press('ArrowRight')
  await expect(open).toBeChecked()
  await expect(group.getByText(meeting)).toBeVisible()
  await expect(period).toHaveCount(0)
  const payload = await form.evaluate((node: HTMLFormElement) =>
    Object.fromEntries(new FormData(node)),
  )
  expect(payload).toHaveProperty('anfrageart', 'offen')
  expect(payload).not.toHaveProperty('zeitraum')
  await form.getByLabel('Name', { exact: true }).fill('Muster')
  await form.getByLabel('E-Mail', { exact: true }).fill('muster@example.org')
  await form
    .getByLabel('Nachricht', { exact: true })
    .fill('Wir möchten dich für eine spätere Betreuung kennenlernen.')
  await form.getByRole('checkbox').check()
  await form.getByRole('button', { name: 'Nachricht senden' }).click()
  await expect(page.getByRole('status').filter({ hasText: 'Lokale Vorschau' })).toBeVisible()
  await dated.check()
  await expect(period).toHaveValue('Anfang August')
})

test('Berechnung öffnet die Betreuung und schützt einen eigenen Zeitraum', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2027-01-03T11:00:00Z'))
  await page.setViewportSize({ width: 320, height: 640 })
  await page.goto('/#kontakt')
  const period = page.locator('#contact-zeitraum')
  await page.getByRole('radio', { name: 'Der Zeitraum ist noch offen' }).check()
  await page.locator('#kontakt').getByText('Maulkorbberatung', { exact: true }).click()
  const calculator = page.locator('#preisvergleich')
  await calculator.locator('summary').click()
  const button = (name: string) => calculator.getByRole('button', { name, exact: true })
  await button('2 Hunde auswählen').click()
  await button('12. Januar 2027').click()
  await button('15. Januar 2027').click()
  await button('Ab 12 Uhr + Tagesbetreuung').click()
  await calculator.getByRole('checkbox', { name: /Nie allein/ }).check()
  const request = calculator.getByRole('link', { name: 'Verfügbarkeit anfragen' })
  await request.click()
  await expect(page.getByRole('form', { name: 'Betreuung', exact: true })).toBeVisible()
  await expect(page.getByRole('radio', { name: /konkreten Zeitraum/ })).toBeChecked()
  await expect(period).toHaveValue(
    /12.1.2027 bis 15.1.2027 · 2 Hunde · Abholung ab 12 Uhr · Nie allein/,
  )
  await expect(period).toHaveJSProperty('tagName', 'TEXTAREA')
  expect(
    await period.evaluate(
      element =>
        element.scrollWidth <= element.clientWidth &&
        element.scrollHeight <= element.clientHeight + 1,
    ),
  ).toBe(true)
  await period.fill('Im März nach Absprache')
  await request.click()
  await expect(period).toHaveValue('Im März nach Absprache')
  await page.getByRole('button', { name: 'Auswahl übernehmen' }).click()
  await expect(period).toHaveValue(/2 Hunde/)
})

test('Entwurf mit Maß und Foto bleibt beim Wechsel der Unterseite im Tab', async ({ page }) => {
  await page.goto('/maulkorbberatung#kontakt')
  const form = page.getByRole('form', { name: 'Maulkorbberatung' })
  const length = form.getByRole('textbox', { name: 'Schnauzenlänge' })
  const text = form.locator('textarea')
  await length.fill('8,5')
  await text.fill('Unversendete Testnachricht')
  const files = form.locator('input[type=file]')
  await files.first().setInputFiles('public/messanleitung/kopfbreite.png')
  const clear = form.getByRole('button', { name: /Foto entfernen/ })
  await expect(clear).toBeVisible()
  await page.locator('header a[href="/hundebetreuung"]').first().click()
  await expect(page).toHaveURL('/hundebetreuung')
  await page.goBack()
  await expect(text).toHaveValue('Unversendete Testnachricht')
  await expect(length).toHaveValue('8,5')
  await expect(clear).toBeVisible()
  expect(await files.first().evaluate((field: HTMLInputElement) => field.files?.[0]?.type)).toBe(
    'image/jpeg',
  )
  await clear.click()
  await page.reload()
  await expect(text).toHaveValue('')
  await expect(clear).toHaveCount(0)
})

test('Preisvergleich erhält Berechnung und Tastaturzugang zur Liste', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2027-01-03T11:00:00Z'))
  await page.goto('/hundebetreuung#preise')
  const button = (name: string) => page.getByRole('button', { name, exact: true })
  await button('Gesamtpreis berechnen').click()
  await button('5. Januar 2027').click()
  await button('26. Januar 2027').click()
  await button('Zur Preisübersicht').click()
  await button('Gesamtpreis berechnen').click()
  await expect(page.getByRole('status', { name: 'Gesamtpreis' })).toHaveText('840 €')
  await expect(page.getByRole('region', { name: 'Kosten je Betreuungstag' })).toHaveAttribute(
    'tabindex',
    '0',
  )
  await button('12. Januar 2027').click()
  await button('Nur diesen Tag betreuen').click()
  await expect(page.getByRole('status', { name: 'Gesamtpreis' })).toHaveText('35 €')
})

test('Die geöffnete FAQ bleibt nach dem Abstecher zu den AGB erhalten', async ({ page }) => {
  await page.goto('/hundebetreuung#faq')
  await page.locator('#faq summary').filter({ hasText: 'Preise & Buchung' }).click()
  await page.locator('#faq summary').filter({ hasText: 'Wie läuft die Buchung' }).click()
  const terms = page.locator('#faq a[href*="paragraf-8"]')
  await terms.click()
  await expect(page).toHaveURL('/agb#paragraf-8')
  await page.goBack()
  await expect(terms).toBeVisible()
})

test('Navi bleibt auch bei vergrößerter Grundschrift und Textabständen erreichbar', async ({
  page,
}) => {
  await page.goto('/')
  await page.evaluate(() => document.fonts.ready)
  for (const style of [
    'html {font-size:125%}',
    'html {font-size:150%}',
    'html {font-size:200%}',
    'header *, footer * {letter-spacing:.12em!important;word-spacing:.16em!important;line-height:1.5!important}',
  ]) {
    const tag = await page.addStyleTag({ content: style })
    for (const width of [320, 375, 390, 412, 416, 640, 768, 780, 832, 992, 1008, 1024]) {
      await page.setViewportSize({ width, height: 800 })
      const header = page.getByRole('banner')
      for (const area of [header, page.getByRole('contentinfo')]) {
        expect(
          await area.evaluate(el => el.scrollWidth - el.clientWidth),
          area.toString() + ' ' + style + ' bei ' + width,
        ).toBeLessThanOrEqual(1)
      }
      await expect(header.locator('.header-contact')).toBeInViewport({ ratio: 1 })
      if (width < 1024)
        await expect(header.getByRole('button', { name: 'Mobiles Menü öffnen' })).toBeInViewport({
          ratio: 1,
        })
    }
    await tag.evaluate(el => el.parentNode?.removeChild(el))
  }
})

test('Messanleitung zeigt vier gelbe Schritte online und im Formular', async ({ page }) => {
  await page.goto('/maulkorbberatung#messanleitung')
  for (const selector of ['#messanleitung ol li .trail-marker', '#masse label span.bg-sunshine']) {
    const markers = page.locator(selector)
    await expect(markers).toHaveText(['1', '2', '3', '4'])
    expect(
      await markers.evaluateAll(items =>
        items.every(item => item.classList.contains('bg-sunshine')),
      ),
    ).toBe(true)
  }
})
