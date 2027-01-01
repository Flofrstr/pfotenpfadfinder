import { expect, test } from './fixtures'

test('Kalender hat einen Tabstopp und funktioniert per Tastatur über den Monatswechsel', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.clock.setFixedTime(new Date('2026-10-30T12:00:00Z'))
  await page.goto('/hundebetreuung#preise')
  await page.getByRole('button', { name: 'Gesamtpreis berechnen' }).press('Enter')
  const calendar = page.getByRole('region', { name: 'Zeitraum', exact: true })
  const day = (label: RegExp) => calendar.getByRole('button', { name: label })
  await calendar.getByRole('button', { name: 'Nächster Monat' }).press('Tab')
  await expect(day(/^30\. Oktober/)).toBeFocused()
  await page.keyboard.press('ArrowLeft')
  await expect(day(/^30\. Oktober/)).toBeFocused()
  await page.keyboard.press('ArrowRight')
  await page.keyboard.press('Enter')
  await page.keyboard.press('ArrowRight')
  await expect(day(/^1\. November/)).toBeFocused()
  await page.keyboard.press('ArrowDown')
  await expect(day(/^8\. November/)).toBeFocused()
  await page.keyboard.press('Home')
  await expect(day(/^2\. November/)).toBeFocused()
  await page.keyboard.press('Space')
  await expect(calendar.getByText('2 Nächte')).toBeVisible()
  await expect(calendar.locator('button[tabindex="0"]')).toHaveCount(1)
  await page.keyboard.press('Tab')
  await expect(day(/^2\. November/)).not.toBeFocused()
})

for (const width of [390, 1280]) {
  test(`Preisrechner: Feiertage, Optionen und Tagesbetreuung bei ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.clock.setFixedTime(new Date('2026-10-02T10:00:00+02:00'))
    await page.goto('/hundebetreuung')

    const start = page.getByRole('button', { name: 'Gesamtpreis berechnen' })
    await start.focus()
    await start.press('Enter')
    await expect(page.getByRole('heading', { name: 'Preisrechner', exact: true })).toBeFocused()
    const calculator = page.getByRole('region', { name: 'Preisrechner', exact: true })
    const calendar = calculator.getByRole('region', { name: 'Zeitraum', exact: true })
    const availabilityNotice = calendar.getByRole('heading', {
      name: 'Freie Termine nur auf Anfrage',
    })
    const total = calculator.getByRole('status', { name: 'Gesamtpreis', exact: true })
    await expect(availabilityNotice).toBeVisible()
    await expect(
      calendar.getByText(
        /Der Kalender zeigt die Preise. Ob der Termin noch frei ist, prüfe ich auf Anfrage/,
      ),
    ).toBeVisible()
    await expect(calendar.getByText(/Auch belegte Tage sind auswählbar/)).toBeVisible()
    await expect(calendar.getByRole('link', { name: 'Betreuung anfragen' })).toHaveAttribute(
      'href',
      '#kontakt',
    )
    await expect(total).toHaveText('– €')
    await expect(
      calculator.getByRole('button', { name: '1. Oktober 2026', exact: true }),
    ).toBeDisabled()

    await calculator.getByRole('button', { name: '2. Oktober 2026', exact: true }).click()
    await expect(total).toHaveText('– €')
    await calculator.getByRole('button', { name: '5. Oktober 2026', exact: true }).click()
    await expect(total).toHaveText('140 €')
    await expect(calendar.getByRole('link', { name: 'Wunschtermin anfragen' })).toBeVisible()
    await expect(calculator.getByText(/Deine Auswahl reserviert keinen Platz/)).toBeVisible()
    const compare = calculator.getByRole('button', { name: 'Gesamtpreis für 2 Hunde' })
    if (width === 390) {
      await total.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }))
      const top = await total.evaluate(el => el.getBoundingClientRect().top)
      await expect(compare).toBeInViewport({ ratio: 1 })
      await compare.click()
      await expect(total).toHaveText('245 €')
      await expect(calculator.getByRole('button', { name: '2 Hunde auswählen' })).toHaveAttribute(
        'aria-pressed',
        'true',
      )
      expect(await total.evaluate(el => el.getBoundingClientRect().top)).toBeCloseTo(top, 0)
      await calculator.getByRole('button', { name: 'Gesamtpreis für 1 Hund' }).click()
      await expect(total).toHaveText('140 €')
    } else {
      await expect(compare).not.toBeVisible()
    }
    await expect(availabilityNotice).toBeVisible()
    await expect(calculator.getByText(/^Übernachtung /)).toHaveCount(3)
    await expect(
      calculator.getByText('Feiertage im Zeitraum: Tag der Deutschen Einheit'),
    ).toHaveCount(1)

    await calculator.getByRole('button', { name: 'Ab 12 Uhr + Tagesbetreuung' }).click()
    await expect(total).toHaveText('175 €')
    await expect(calculator.getByText('Optional · +10 € pro Tag/Nacht')).toBeVisible()
    await calculator.getByRole('checkbox', { name: /Nie allein Pauschale/ }).check()
    await expect(total).toHaveText('215 €')
    await calculator.getByRole('checkbox', { name: /Einzelbetreuung gewünscht/ }).check()
    await expect(total).toHaveText('345 €')
    await calculator.getByRole('button', { name: '3 Hunde auswählen' }).click()
    await expect(total).toHaveText('475 €')
    await calculator.getByRole('button', { name: '1 Hund auswählen' }).click()
    await expect(total).toHaveText('215 €')
    await expect(
      calculator.getByRole('checkbox', { name: /Einzelbetreuung gewünscht/ }),
    ).not.toBeChecked()
    await expect(calculator.getByRole('link', { name: 'Verfügbarkeit anfragen' })).toHaveAttribute(
      'href',
      '#kontakt',
    )

    await calculator.getByRole('button', { name: 'Zurücksetzen' }).click()
    await expect(total).toHaveText('– €')
    await calculator.getByRole('checkbox', { name: /Nie allein Pauschale/ }).uncheck()
    const holiday = calculator.getByRole('button', {
      name: '3. Oktober 2026 (Feiertag)',
      exact: true,
    })
    await holiday.click()
    await holiday.click()
    await expect(total).toHaveText('52,5 €')
    await expect(calculator.getByText('1 Tag Tagesbetreuung')).toBeVisible()
    await expect(
      calculator.getByRole('button', { name: 'Ab 12 Uhr + Tagesbetreuung' }),
    ).toHaveCount(0)

    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
    ).toBe(true)
  })
}
