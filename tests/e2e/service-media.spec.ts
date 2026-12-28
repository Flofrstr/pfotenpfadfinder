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
