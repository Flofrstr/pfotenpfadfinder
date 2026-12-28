import { expect, test } from './fixtures'

test('Echte Fotos ersetzen die dekorativen Hunde auf den öffentlichen Seiten', async ({ page }) => {
  for (const path of [
    '/',
    '/hundebetreuung',
    '/maulkorbberatung',
    '/preise',
    '/qualifikationen',
    '/geschichte',
  ]) {
    await page.goto(path)
    await expect(
      page.locator(
        'main :is([data-dog], .dog-pack, .portrait-trigger, .scout-logo, [data-puppy], img[src*="pfadfinder-maulkorb"])',
      ),
    ).toHaveCount(0)
    await expect(page.locator('header .nav-brand .scout-logo')).toBeVisible()
    await expect(page.locator('main')).not.toContainText(/Tipp auf (?:die Hunde|den Dackel)/)
  }
})
test('Echte Bilder zeigen Betreuungsalltag und Maulkorb im Einsatz', async ({ page }) => {
  for (const [path, region, n] of [
    ['/hundebetreuung#warum-ich', '#warum-ich', 3],
    ['/maulkorbberatung#messanleitung', '#messanleitung', 1],
  ] as const) {
    await page.goto(path)
    const images = page.locator(region).getByRole('img')
    await expect(images).toHaveCount(n)
    for (const image of await images.all()) {
      await image.scrollIntoViewIfNeeded()
      await expect(image).toHaveAttribute('alt', /.+/)
      await image.evaluate((img: HTMLImageElement) => img.decode())
    }
  }
})
test('Profilfotos lassen sich per Tastatur und Wischgeste vergleichen', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 })
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' })
  await page.goto('/geschichte')
  const trigger = page.getByRole('button', { name: /Foto vergrößern.*drei Hunden/ })
  await expect(page.getByRole('switch', { name: 'Dunkelmodus' })).toBeChecked()
  await trigger.press('Enter')
  const dialog = page.getByRole('dialog', { name: 'Fotoalbum' })
  const photo = dialog.getByRole('img')
  await expect(photo).toHaveAttribute('alt', /drei Hunden/)
  await page.keyboard.press('ArrowRight')
  await expect(photo).toHaveAttribute('alt', /braunen Hund/)
  await photo.dispatchEvent('touchstart', {
    touches: [{ identifier: 0, clientX: 32, clientY: 100 }],
  })
  await photo.dispatchEvent('touchend', {
    changedTouches: [{ identifier: 0, clientX: 180, clientY: 99 }],
  })
  await expect(photo).toHaveAttribute('alt', /drei Hunden/)
  await dialog.getByLabel('Fotoalbum schließen').click()
  await expect(trigger).toBeFocused()
  await trigger.press('Space')
  await expect(dialog).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(trigger).toBeFocused()
})
