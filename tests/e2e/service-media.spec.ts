import { expect, test } from './fixtures'

test.use({ reducedMotion: 'reduce', viewport: { width: 375, height: 812 }, hasTouch: true })

test('Alle fünf Betreuungsfotos lassen sich einzeln und als Album ansehen', async ({ page }) => {
  await page.goto('/hundebetreuung')
  const prints = page.getByRole('button', { name: /^Foto vergrößern/ })
  await expect(prints).toHaveCount(5)
  const album = page.getByRole('dialog', { name: 'Fotoalbum' })
  const photos = new Set<string>()
  for (const print of await prints.all()) {
    const alt = await print.locator('img').getAttribute('alt')
    if (!alt) throw new Error('Das Motiv braucht eine Beschreibung')
    await print.tap()
    const image = album.getByRole('img', { name: alt, exact: true })
    await expect(image).toBeVisible()
    await image.evaluate((img: HTMLImageElement) => img.decode())
    photos.add(await image.evaluate((img: HTMLImageElement) => img.currentSrc))
    await page.keyboard.press('Escape')
    await expect(album).toBeHidden()
  }
  expect(photos.size).toBe(5)
  await prints.last().press('Enter')
  await page.keyboard.press('ArrowRight')
  await expect(album.getByRole('img', { name: /Körbchen/ })).toBeVisible()
  await album.getByRole('button', { name: 'Fotoalbum schließen' }).click()
  await expect(prints.last()).toBeFocused()
})

test('Videovorschaubild funktioniert auch ohne AVIF', async ({ page }) => {
  await page.goto('/maulkorbberatung')
  const fallback = page.locator('.service-intro figure picture img')
  await fallback.evaluate(async (image: HTMLImageElement) => {
    image.closest('picture')?.querySelector('source')?.remove()
    await new Promise(resolve => requestAnimationFrame(resolve))
    await image.decode()
  })
  await expect(fallback).toHaveAttribute('src', '/album/drahtmaulkorb.jpg')
  expect(await fallback.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(
    0,
  )
})

test('Maulkorbvideo lädt erst beim Abspielen und pausiert beim Schließen', async ({ page }) => {
  const requests: string[] = []
  page.on('request', request => {
    if (request.url().endsWith('/drahtmaulkorb.mp4')) requests.push(request.url())
  })
  await page.goto('/maulkorbberatung')
  const preview = page.locator('figure video:visible')
  await expect(preview).toHaveAttribute('preload', 'none')
  await expect(preview).toHaveJSProperty('paused', true)
  expect(requests).toEqual([])
  await page.getByRole('button', { name: 'Maulkorbvideo abspielen' }).tap()
  await expect
    .poll(() => preview.evaluate((v: HTMLVideoElement) => v.currentTime))
    .toBeGreaterThan(0)
  expect(requests.length).toBeGreaterThan(0)
  await expect(preview).toHaveJSProperty('muted', true)
  await page.getByRole('button', { name: 'Video pausieren' }).tap()
  await expect(preview).toHaveJSProperty('paused', true)
  const expand = page.getByRole('button', { name: 'Video vergrößern' })
  await expand.press('Enter')
  const dialog = page.getByRole('dialog', { name: 'Maulkorb im Detail' })
  await expect(dialog).toBeVisible()
  await expect(dialog.locator('video')).toHaveJSProperty('paused', false)
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await expect(page.locator('dialog[aria-label="Maulkorb im Detail"] video')).toHaveJSProperty(
    'paused',
    true,
  )
  await expect(expand).toBeFocused()
})

for (const width of [375, 1280]) {
  test(
    'Messblatt außerhalb des Formulars vergrößern und herunterladen bei ' + width + ' px',
    async ({ page }) => {
      await page.setViewportSize({ width, height: 812 })
      await page.emulateMedia({ colorScheme: width === 375 ? 'dark' : 'light' })
      await page.goto('/maulkorbberatung#messanleitung')
      const section = page.locator('main > #messanleitung')
      const preview = section.getByRole('button', { name: 'Messanleitung vergrößern' })
      await expect(preview).toBeInViewport()
      await preview.locator('img').evaluate((img: HTMLImageElement) => img.decode())
      if (width === 375) await preview.tap()
      else await preview.press('Enter')
      const dialog = page.getByRole('dialog', { name: 'Messanleitung für den Maulkorb' })
      const viewport = dialog.getByRole('region', { name: 'Messblatt mit vier Schritten' })
      const sheet = dialog.getByRole('img', { name: /Messblatt mit vier Zeichnungen/ })
      await expect(sheet).toBeVisible()
      await sheet.evaluate((img: HTMLImageElement) => img.decode())
      if (process.env.CI) {
        expect(await sheet.evaluate((img: HTMLImageElement) => img.currentSrc)).toMatch(
          /-messblatt\..+\.avif$/,
        )
      }
      const initial = await sheet.evaluate(img => img.clientWidth)
      await dialog.getByRole('button', { name: 'Weiter vergrößern' }).click()
      await expect.poll(() => sheet.evaluate(img => img.clientWidth)).toBeGreaterThan(initial)
      // A whole column of the two-column sheet must fit even on small screens.
      const columnWidth = await sheet.evaluate(img => img.clientWidth / 2)
      const visibleWidth = await viewport.evaluate(el => el.clientWidth)
      expect(Math.abs(columnWidth - visibleWidth)).toBeLessThan(1)
      await dialog.getByRole('button', { name: 'Auf Breite anpassen' }).click()
      await expect.poll(() => sheet.evaluate(img => img.clientWidth)).toBe(initial)
      if (width === 375) await dialog.getByRole('button', { name: 'Messanleitung schließen' }).tap()
      else await page.keyboard.press('Escape')
      await expect(dialog).toBeHidden()
      await expect(preview).toBeFocused()
      const download = page.waitForEvent('download')
      await section.getByRole('link', { name: 'Messanleitung als PDF' }).click()
      expect((await download).suggestedFilename()).toBe(
        'Pfotenpfadfinder-Messanleitung-Maulkorb.pdf',
      )
    },
  )
}

test('Die Messanleitung ist auch nach Formularwechsel wieder direkt erreichbar', async ({
  page,
}) => {
  await page.goto('/maulkorbberatung')
  const link = page.getByRole('link', { name: 'Zur Messanleitung' })
  const guide = page.locator('#masse')
  await link.click()
  await expect(page.locator('#messanleitung')).toBeInViewport()
  await expect(page.locator('#messanleitung li')).toHaveCount(4)
  const enter = page.getByRole('link', { name: 'Maße eintragen' })
  await enter.click()
  await expect(guide).toBeInViewport()
  await page.locator('#kontakt').getByText('Betreuung', { exact: true }).click()
  await expect(guide).toBeHidden()
  await enter.press('Enter')
  await expect(guide).toBeInViewport()
  await expect(guide.getByRole('button', { name: /Messanleitung für/ })).toHaveCount(4)
})
