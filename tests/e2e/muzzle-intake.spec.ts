import { expect, test } from '@playwright/test'

const measurements = [
  ['Schnauzenlänge', 'schnauzenlaenge', '8,5', 'Nasenspitze'],
  ['Schnauzenbreite', 'schnauzenbreite', '6', 'von einer Seite der Schnauze zur anderen'],
  ['Kopfbreite', 'kopfbreite', '12', 'vor den Ohren'],
  ['Schnauzenumfang', 'schnauzenumfang', '22.5', 'Nicht zuziehen'],
]

test('Messanleitung zeigt alle vier Zeichnungen und akzeptiert positive Zentimeterwerte', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.emulateMedia({ reducedMotion: 'reduce', colorScheme: 'dark' })
  await page.goto('/maulkorbberatung#kontakt')
  const form = page.getByRole('form', { name: 'Maulkorbberatung' })
  const start = form.getByRole('button', { name: 'Messanleitung für Schnauzenlänge' })
  await start.click()
  for (const [label, name, , hint] of measurements) {
    const dialog = page.getByRole('dialog', { name: label })
    await expect(dialog).toBeVisible()
    await expect(dialog).toContainText(hint)
    await expect(dialog.locator('img')).toHaveAttribute('src', '/messanleitung/' + name + '.png')
    const source = await dialog.locator('img').evaluate(async (image: HTMLImageElement) => {
      await image.decode()
      return image.currentSrc
    })
    if (process.env.CI) {
      expect(source).toContain('/bilder/864-' + name + '.')
      expect(source).toMatch(/\.avif$/)
    }
    await page.keyboard.press('ArrowRight')
  }
  await page.keyboard.press('Escape')
  await expect(start).toBeFocused()
  const length = form.getByRole('textbox', { name: 'Schnauzenlänge' })
  for (const invalid of ['0', '0,0', '-1', '8cm']) {
    await length.fill(invalid)
    await expect(length).toHaveJSProperty('willValidate', true)
    expect(await length.evaluate((input: HTMLInputElement) => input.validity.valid)).toBe(false)
  }
  for (const [label, , value] of measurements) {
    const field = form.getByRole('textbox', { name: label })
    await field.fill(value)
    expect(await field.evaluate((input: HTMLInputElement) => input.validity.valid)).toBe(true)
  }
  const download = page.waitForEvent('download')
  await form.getByRole('link', { name: 'Anleitung als PDF' }).click()
  expect((await download).suggestedFilename()).toBe('Pfotenpfadfinder-Messanleitung-Maulkorb.pdf')
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
})

test('Messwerte lassen sich in der Großansicht bearbeiten und landen je einmal im Formular', async ({
  page,
}) => {
  await page.setViewportSize({ width: 568, height: 320 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/maulkorbberatung#kontakt')
  const form = page.getByRole('form', { name: 'Maulkorbberatung' })
  await form.getByRole('button', { name: 'Messanleitung für Schnauzenlänge' }).click()
  const guide = page.getByRole('dialog')
  const entry = guide.getByRole('textbox')
  await entry.fill('0')
  await entry.press('Enter')
  await expect(entry).toHaveAttribute('aria-invalid', 'true')
  for (const [label, , value] of measurements) {
    await expect(guide).toHaveAccessibleName(label)
    await entry.fill(value)
    await entry.press('ArrowLeft')
    await expect(guide).toHaveAccessibleName(label)
    await expect(guide.locator('img')).toBeInViewport({ ratio: 1 })
    const next = guide.getByRole('button', { name: /Weiter|Fertig/ })
    await expect(next).toBeInViewport({ ratio: 1 })
    await next.click()
  }
  await expect(guide).toBeHidden()
  const data = await form.evaluate((node: HTMLFormElement) =>
    Array.from(new FormData(node).entries()).filter(([, v]) => typeof v === 'string' && v),
  )
  expect(data).toEqual([
    ['form-name', 'maulkorbberatung'],
    ...measurements.map(([, name, value]) => [name, value]),
  ])
  await form.getByRole('textbox', { name: 'Kopfbreite' }).fill('13,5')
  await form.getByRole('button', { name: 'Messanleitung für Kopfbreite' }).click()
  await expect(entry).toHaveValue('13,5')
  await guide.getByRole('button', { name: 'Vorheriges Maß' }).click()
  await expect(entry).toHaveValue('6')
  await page.keyboard.press('Escape')
})

test('Beratung behält Maße und Fotos getrennt von der Betreuung und lässt sich zurücksetzen', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/#kontakt')
  await page.locator('#kontakt').getByText('Maulkorbberatung', { exact: true }).click()
  const form = page.getByRole('form', { name: 'Maulkorbberatung' })
  await form.getByRole('textbox', { name: 'Schnauzenlänge' }).fill('8,5')
  const files = form.locator('input[type=file]')
  await expect(files).toHaveCount(3)
  await files
    .first()
    .setInputFiles({ name: 'kaputt.jpg', mimeType: 'image/jpeg', buffer: Buffer.from('kaputt') })
  await expect(form.getByRole('alert')).toContainText('JPG')
  await form.getByRole('button', { name: 'Foto entfernen – Von vorne' }).click()
  for (const field of await files.all()) {
    await field.setInputFiles('public/messanleitung/kopfbreite.png')
  }
  await expect(form.getByRole('button', { name: /Foto entfernen/ })).toHaveCount(3)
  await form.getByRole('button', { name: 'Foto entfernen – Von oben' }).click()
  await page.locator('#kontakt').getByText('Betreuung', { exact: true }).click()
  await expect(
    page.getByRole('form').locator('input[type=file],input[inputmode=decimal]'),
  ).toHaveCount(0)
  await page.locator('#kontakt').getByText('Maulkorbberatung', { exact: true }).click()
  const data = await form.evaluate((element: HTMLFormElement) => {
    const payload = new FormData(element)
    const photo = (key: string) => {
      const file = payload.get(key)
      return file instanceof File ? [file.name, file.type, file.size > 0] : null
    }
    return [
      payload.get('schnauzenlaenge'),
      photo('foto_vorne'),
      photo('foto_oben'),
      photo('foto_seite'),
    ]
  })
  expect(data).toEqual([
    '8,5',
    ['foto_vorne.jpg', 'image/jpeg', true],
    ['', 'application/octet-stream', false],
    ['foto_seite.jpg', 'image/jpeg', true],
  ])
  await form.evaluate((element: HTMLFormElement) => element.reset())
  await expect(form.getByRole('button', { name: /Foto entfernen/ })).toHaveCount(0)
  await expect(form.getByRole('textbox', { name: 'Schnauzenlänge' })).toHaveValue('')
})
