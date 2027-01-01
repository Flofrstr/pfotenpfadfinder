import { expect, test, type Locator } from './fixtures'
import { CARE_AVAILABILITY } from '../../lib/site-data'

const sheetSizes = [12, 12, 12, 12, 9, 9]
const sheetCount = sheetSizes.length
const photoCount = sheetSizes.reduce((sum, size) => sum + size, 0)

function loadedPhotos(grid: Locator) {
  return grid
    .locator('img')
    .evaluateAll(
      (images: HTMLImageElement[]) => images.filter(image => image.naturalWidth > 0).length,
    )
}

test('das Album öffnet alle Fotos, reagiert auf Pfeiltasten und gibt den Fokus zurück', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  const openButton = page.getByRole('button', { name: 'Alle ' + photoCount + ' Fotos ansehen' })
  await openButton.click()
  const album = page.getByRole('dialog', { name: 'Fotoalbum' })
  await expect(album).toBeVisible()
  await expect(album.getByText('1 / ' + photoCount)).toBeVisible()
  await expect(album.getByRole('img')).toHaveAttribute('alt', /Zwei angeleinte Hunde/)
  await page.keyboard.press('ArrowLeft')
  await expect(album.getByText(photoCount + ' / ' + photoCount)).toBeVisible()
  await expect(album.getByRole('img')).toHaveAttribute('alt', /Baumstamm im Wald/)
  await page.keyboard.press('ArrowRight')
  const sources = new Set<string>()
  const descriptions = new Set<string>()
  for (let i = 0; i < photoCount; i++) {
    const image = album.getByRole('img')
    const { src, alt } = await image.evaluate(async (img: HTMLImageElement) => {
      await img.decode()
      return { src: img.currentSrc, alt: img.alt.trim() }
    })
    expect(alt).not.toBe('')
    descriptions.add(alt)
    if (process.env.CI) expect(src).toMatch(/\/bilder\/\d+-.+\.avif$/)
    sources.add(src)
    await album.getByRole('button', { name: 'Nächstes Foto' }).click()
  }
  expect(sources.size).toBe(photoCount)
  expect(descriptions.size).toBe(photoCount)
  await page.keyboard.press('Escape')
  await expect(album).toBeHidden()
  await expect(openButton).toBeFocused()
})

test('die Albumvorschau lädt die zwölf Fotos erst beim Annähern', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  const requests: string[] = []
  page.on('request', request => {
    if (request.resourceType() === 'image') requests.push(decodeURIComponent(request.url()))
  })
  await page.goto('/')
  const grid = page.locator('#album-photos')
  await expect(grid.locator('img')).toHaveCount(12)
  await page.evaluate(() => document.fonts.ready)
  expect(await loadedPhotos(grid)).toBe(0)
  // The embedded blur is available even before jumping to the gallery.
  const preview = grid.locator('img').first()
  await expect(preview).toBeVisible()
  await expect(preview).toHaveCSS('background-image', /data:image/)
  expect(
    requests.some(url => /(freunde|neugier|regen|dackelpaar|gross-und-klein)\./.test(url)),
  ).toBe(false)
  await grid.scrollIntoViewIfNeeded()
  await expect.poll(() => loadedPhotos(grid), { timeout: 10000 }).toBe(12)
  await expect.poll(() => requests.some(url => url.includes('neugier.'))).toBe(true)
  expect(requests.some(url => /(regen|dackelpaar|gross-und-klein)\./.test(url))).toBe(false)
  expect(requests.some(url => /\/(freunde|neugier)\./.test(new URL(url).pathname))).toBe(false)
})

test('eine langsame Albumseite ersetzt die sichtbaren Fotos erst nach dem Laden', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  const gate = Promise.withResolvers<void>()
  await page.route(/neugier\./, async route => {
    await gate.promise
    await route.continue()
  })
  await page.goto('/#einblicke')
  const grid = page.locator('#album-photos')
  const next = page.getByRole('button', { name: 'Nächste Albumseite' })
  const back = page.getByRole('button', { name: 'Vorherige Albumseite' })
  const first = grid.locator('img').first()
  await grid.scrollIntoViewIfNeeded()
  await expect.poll(() => loadedPhotos(grid)).toBe(12)
  try {
    await next.click()
    await expect(grid).toHaveAttribute('aria-busy', 'true')
    await expect(first).toHaveAttribute('alt', /Zwei angeleinte Hunde/)
    expect(await loadedPhotos(grid)).toBe(12)
    await expect(page.getByRole('button', { name: /Foto öffnen –/ })).toHaveCount(12)
    await back.click()
    await expect(grid).toHaveAttribute('aria-busy', 'false')
    await next.click()
  } finally {
    gate.resolve()
  }
  await expect(first).toHaveAttribute('alt', /braunem Bart.*rosa Blüten/)
  expect(await loadedPhotos(grid)).toBe(12)
  await expect(grid).toHaveAttribute('aria-busy', 'false')
})

test('Datensparmodus lädt nur angeforderte Seiten und ein Bildfehler blockiert das Album nicht', async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'connection', { value: { saveData: true } })
  })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.route(/neugier\./, route => route.abort())
  await page.goto('/#einblicke')
  const grid = page.locator('#album-photos')
  await grid.scrollIntoViewIfNeeded()
  await expect.poll(() => loadedPhotos(grid)).toBe(12)
  await expect(page.locator('#einblicke img')).toHaveCount(12)
  const next = page.getByRole('button', { name: 'Nächste Albumseite' })
  await next.click()
  await expect(page.getByText('Albumseite 2 / ' + sheetCount)).toBeVisible()
  await expect(grid.locator('img')).toHaveCount(11)
  await expect(grid.locator('button').first()).toHaveAccessibleName(/braunem Bart.*rosa Blüten/)
  await next.click()
  await expect(page.getByText('Albumseite 3 / ' + sheetCount)).toBeVisible()
})

test('die Großansicht zeigt die passende Vorschau, während das große Foto lädt', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  const gate = Promise.withResolvers<void>()
  await page.goto('/#einblicke')
  const print = page.locator('#album-photos button').first()
  await print.scrollIntoViewIfNeeded()
  const thumb = print.locator('img')
  await expect
    .poll(() => thumb.evaluate((image: HTMLImageElement) => image.naturalWidth))
    .toBeGreaterThan(0)
  const src = await thumb.evaluate((image: HTMLImageElement) => image.currentSrc)
  await page.route(/freunde\./, async route => {
    await gate.promise
    await route.continue()
  })
  const large = page.getByRole('dialog', { name: 'Fotoalbum' }).getByRole('img')
  try {
    await print.click()
    await expect(large).toHaveCSS('background-image', `url("${src}")`)
    await expect(large).toHaveJSProperty('naturalWidth', 0)
  } finally {
    gate.resolve()
  }
  await large.evaluate((image: HTMLImageElement) => image.decode())
})

test('die Fotoabzüge haben keine Sprüche und lassen sich über ihre Bildbeschreibung öffnen', async ({
  page,
}) => {
  await page.goto('/')
  const prints = page.locator('#einblicke button.print')
  await expect(prints).toHaveCount(12)
  for (const print of await prints.all()) {
    await expect(print).toHaveText('')
    await expect(print).toHaveAccessibleName(/Foto öffnen – .+/)
  }
  await prints.nth(2).click()
  const album = page.getByRole('dialog', { name: 'Fotoalbum' })
  await expect(album).toHaveText('3 / ' + photoCount)
  await expect(album.getByRole('img')).toHaveAttribute('alt', /ausgebreiteten Ohren/)
  await page.keyboard.press('Escape')
  await expect(prints.nth(2)).toBeFocused()
})

test('die letzte Albumseite füllt auf dem Desktop das Raster mit zwei großen Abzügen', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/#einblicke')
  const grid = page.locator('#album-photos')
  const height = await grid.evaluate(node => node.clientHeight)
  await page.getByRole('button', { name: 'Vorherige Albumseite' }).click()
  await expect(grid.locator('button')).toHaveCount(9)
  expect(await grid.evaluate(node => node.clientHeight)).toBe(height)
  const smallWidth = await grid
    .locator('button')
    .first()
    .evaluate(node => node.clientWidth)
  const main = grid.locator('button').nth(2)
  const second = grid.locator('button').nth(6)
  expect(await main.evaluate(node => node.clientWidth)).toBeGreaterThan(2 * smallWidth)
  expect(await second.evaluate(node => node.clientWidth)).toBeGreaterThan(2 * smallWidth)
  await second.click()
  const album = page.getByRole('dialog', { name: 'Fotoalbum' })
  await expect(album).toHaveText('64 / ' + photoCount)
  await expect(album.getByRole('img')).toHaveAttribute('alt', /Baumstumpf im Park/)
})

test('die Albumseiten zeigen alle Motive und öffnen das richtige Bild auf dem Handy', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/#einblicke')
  const gallery = page.locator('#einblicke')
  const next = gallery.getByRole('button', { name: 'Nächste Albumseite' })
  const back = gallery.getByRole('button', { name: 'Vorherige Albumseite' })
  const grid = gallery.locator('#album-photos')
  const height = await grid.evaluate(node => node.clientHeight)
  const prints = grid.locator('button')
  const photos = new Set<string>()
  for (const [i, size] of sheetSizes.entries()) {
    await expect(gallery.getByText('Albumseite ' + (i + 1) + ' / ' + sheetCount)).toBeVisible()
    await expect(prints).toHaveCount(size)
    expect(await grid.evaluate(node => node.clientHeight)).toBe(height)
    for (const print of await prints.all()) {
      await expect(print).toBeVisible()
      photos.add((await print.locator('img').getAttribute('alt')) ?? '')
    }
    await prints.nth(2).click()
    const album = gallery.getByRole('dialog')
    const offset = sheetSizes.slice(0, i).reduce((sum, length) => sum + length, 0)
    await expect(album).toHaveText(offset + 3 + ' / ' + photoCount)
    await page.keyboard.press('Escape')
    await next.click()
  }
  expect(photos.size).toBe(photoCount)
  const firstSheet = gallery.getByText('Albumseite 1 / ' + sheetCount)
  const lastSheet = gallery.getByText('Albumseite ' + sheetCount + ' / ' + sheetCount)
  await expect(firstSheet).toBeVisible()
  await back.click()
  await expect(lastSheet).toBeVisible()
  const finger = { identifier: 0, clientX: 240, clientY: 280 }
  await grid.dispatchEvent('touchstart', { touches: [finger] })
  await grid.dispatchEvent('touchend', {
    changedTouches: [{ ...finger, clientX: 160, clientY: 90 }],
  })
  await expect(lastSheet).toBeVisible()
  await grid.dispatchEvent('touchstart', { touches: [finger] })
  await grid.dispatchEvent('touchend', { changedTouches: [{ ...finger, clientX: 85 }] })
  await expect(firstSheet).toBeVisible()
})

test('in der lokalen Vorschau verlässt keine Nachricht das Formular', async ({ page }) => {
  await page.goto('/')
  const posts: string[] = []
  await page.route('**/contact-form.html', async route => {
    posts.push(route.request().method())
    await route.abort()
  })
  const form = page.locator('#contact-panel')
  const activePayload = () =>
    page
      .getByRole('form')
      .evaluate((element: HTMLFormElement) => Object.fromEntries(new FormData(element)))
  await form.getByLabel('Name', { exact: true }).fill('Muster')
  await form.getByLabel('E-Mail', { exact: true }).fill('muster@example.org')
  await form.getByRole('radio', { name: /konkreten Zeitraum/ }).check()
  await expect(form.getByLabel(/Betreuungszeitraum/)).toHaveAccessibleDescription(
    /Ob ein Platz frei ist, prüfe ich persönlich/,
  )
  await form.getByLabel(/Betreuungszeitraum/).fill('Mitte Mai')
  await form.getByLabel('Nachricht', { exact: true }).fill('Vorschau')
  const acknowledgement = 'Ich habe die Datenschutzerklärung und die AGB gelesen.'
  const confirmation = form.getByRole('checkbox', { name: acknowledgement, exact: true })
  await expect(confirmation).not.toBeChecked()
  const send = form.getByRole('button', { name: 'Nachricht senden' })
  await send.click()
  await expect(confirmation).toBeFocused()
  await expect(form.getByRole('status')).toHaveCount(0)
  await confirmation.press('Space')
  await send.click()
  await expect(form.getByRole('status')).toContainText('Lokale Vorschau')
  await expect(form.getByLabel('Nachricht', { exact: true })).toHaveValue('Vorschau')
  await expect(page.locator('#faq')).toHaveCount(0)
  await expect(page.getByRole('form', { name: 'Betreuung', exact: true })).toBeVisible()
  await expect(form.getByLabel(/Betreuungszeitraum/)).toBeVisible()
  await page.getByRole('radio', { name: 'Betreuung', exact: true }).press('ArrowRight')
  const muzzle = page.locator('#maulkorbberatung-panel')
  await expect(form).toBeHidden()
  await expect(page.getByRole('form', { name: 'Maulkorbberatung' })).toBeVisible()
  await expect(muzzle).not.toContainText(CARE_AVAILABILITY.detail)
  await muzzle.getByLabel('Name', { exact: true }).fill('Muster')
  await muzzle.getByLabel('E-Mail', { exact: true }).fill('muster@example.org')
  await muzzle.getByLabel(/Wofür braucht ihr/).fill('Bahnfahrt')
  await muzzle.getByLabel('Nachricht', { exact: true }).fill('Erster Korb')
  const validate = muzzle.getByRole('button', { name: 'Nachricht senden' })
  await validate.click()
  await expect(muzzle.getByRole('status')).toHaveCount(0)
  const measurements = muzzle.locator('input[name][inputmode=decimal]')
  await expect(measurements).toHaveCount(4)
  for (const field of await measurements.all()) {
    await expect(field).toHaveAttribute('required', '')
    await field.fill('12,5')
  }
  await validate.click()
  await expect(muzzle.getByRole('status')).toHaveCount(0)
  const photos = muzzle.locator('input[type=file]')
  await expect(photos).toHaveCount(3)
  for (const photo of await photos.all()) {
    await expect(photo).toHaveAttribute('required', '')
    await photo.setInputFiles('public/messanleitung/kopfbreite.png')
  }
  await expect(muzzle.getByRole('button', { name: /Foto entfernen/ })).toHaveCount(3)
  const muzzleConfirmation = muzzle.getByRole('checkbox', {
    name: 'Ich habe die Datenschutzerklärung gelesen.',
    exact: true,
  })
  await expect(muzzleConfirmation).not.toBeChecked()
  await validate.click()
  await expect(muzzleConfirmation).toBeFocused()
  await expect(muzzle.getByRole('status')).toHaveCount(0)
  await muzzleConfirmation.check()
  const adviceData = await activePayload()
  expect(adviceData).toMatchObject({
    'form-name': 'maulkorbberatung',
    datenschutz: 'gelesen',
    anlass: 'Bahnfahrt',
    message: 'Erster Korb',
  })
  expect(adviceData).not.toHaveProperty('zeitraum')
  expect(adviceData).not.toHaveProperty('anfrageart')
  await muzzle.getByRole('button', { name: 'Nachricht senden' }).click()
  await expect(muzzle.getByRole('status')).toContainText('Lokale Vorschau')
  await page.getByText('Betreuung', { exact: true }).click()
  await expect(form.getByLabel('Nachricht', { exact: true })).toHaveValue('Vorschau')
  const careData = await activePayload()
  expect(careData).toMatchObject({
    'form-name': 'contact',
    datenschutz_agb: 'gelesen',
    anfrageart: 'zeitraum',
    zeitraum: 'Mitte Mai',
    message: 'Vorschau',
  })
  expect(careData).not.toHaveProperty('anlass')
  expect(posts).toEqual([])
})

test('Kontakt und Terminanfrage öffnen direkt das Beratungsformular', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/maulkorbberatung')
  await page.getByRole('banner').getByRole('link', { name: 'Kontakt', exact: true }).click()
  await expect(page).toHaveURL('/maulkorbberatung#kontakt')
  const advice = page.getByRole('form', { name: 'Maulkorbberatung' })
  await expect(advice).toBeInViewport()
  await page.locator('#kontakt').getByText('Betreuung', { exact: true }).click()
  await expect(advice).toBeHidden()
  await page.getByRole('link', { name: 'Termin anfragen', exact: true }).click()
  await expect(advice).toBeInViewport()
})

test('das Panorama beginnt unter der Menüzeile und endet mit einer Welle', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  const header = page.getByRole('banner')
  const photo = page.locator('.panorama-photo')
  const contact = header.getByRole('link', { name: 'Kontakt', exact: true })
  const mode = header.getByRole('switch', { name: 'Dunkelmodus' })
  await expect(mode).toBeEnabled()
  for (const [width, height] of [
    [390, 844],
    [844, 390],
    [768, 1024],
    [1024, 1366],
    [1024, 768],
    [1280, 844],
  ]) {
    await page.setViewportSize({ width, height })
    const start = await header.evaluate(el => el.getBoundingClientRect().bottom)
    await expect(header).not.toHaveCSS('background-color', 'rgba(0, 0, 0, 0)')
    await expect(photo).toHaveCSS('mask-image', 'none')
    await expect(photo.locator('.section-wave')).toBeVisible()
    await expect(page.locator('#hero')).toHaveCSS('background-image', 'none')
    const bottom = await photo.evaluate(el => el.getBoundingClientRect().bottom)
    const lead = await page.locator('.panorama-copy .panorama-lead').boundingBox()
    expect(lead!.y).toBeGreaterThanOrEqual(start)
    const heading = page.locator('#hero-heading')
    const overlay = width >= 848 || (width >= 560 && height <= 576)
    await expect(heading).toHaveCSS('text-align', overlay ? 'left' : 'center')
    const actions = await page.locator('.panorama-links').boundingBox()
    const profileWave = page.locator('#about > .section-wave')
    if (overlay) {
      await expect(profileWave).toBeHidden()
      expect(lead!.y).toBeLessThan(bottom)
      expect(await photo.evaluate(el => getComputedStyle(el, '::after').backgroundImage)).toContain(
        'radial-gradient',
      )
      expect(actions!.y + actions!.height).toBeLessThan(bottom)
      expect(actions!.x + actions!.width).toBeLessThan(width * 0.55)
    } else {
      expect(lead!.y).toBeGreaterThan(bottom)
      await expect(profileWave).toBeVisible()
      expect(actions!.y + actions!.height).toBeLessThan((await profileWave.boundingBox())!.y)
    }
    expect(await photo.evaluate(el => getComputedStyle(el, '::after').backgroundImage)).toContain(
      'linear-gradient',
    )
    const contactColor = await contact.evaluate(el => getComputedStyle(el).backgroundColor)
    expect(contactColor).not.toBe('rgba(0, 0, 0, 0)')
    await expect(contact).toHaveCSS('text-shadow', 'none')
    await expect(mode.locator('svg')).toHaveCount(1)
    await expect(mode).not.toHaveCSS('background-color', 'rgba(0, 0, 0, 0)')
    expect((await photo.boundingBox())?.y).toBeCloseTo(start, 1)
    await page.evaluate(() => document.fonts.ready)
    await photo
      .locator('img')
      .evaluateAll((images: HTMLImageElement[]) => Promise.all(images.map(image => image.decode())))
    await test.info().attach('Header-' + width, {
      body: await header.screenshot({
        path: test.info().outputPath('Header-' + width + '.jpg'),
        type: 'jpeg',
        quality: 95,
      }),
      contentType: 'image/jpeg',
    })
    await page.evaluate(() => window.scrollTo(0, 100))
    await expect(header).toHaveAttribute('data-scrolled', 'true')
    await expect(header).not.toHaveCSS('background-color', 'rgba(0, 0, 0, 0)')
    await expect(contact).toHaveCSS('background-color', contactColor)
    expect((await photo.boundingBox())?.y).toBeCloseTo(start - 100, 1)
    await page.evaluate(() => window.scrollTo(0, 0))
    await expect(header).toHaveAttribute('data-scrolled', 'false')
  }
  await page.goto('/maulkorbberatung')
  await expect(header).not.toHaveCSS('background-color', 'rgba(0, 0, 0, 0)')
})

test('Stimmen und Fragen gehen ohne dekorative Hunde direkt in den Kontakt über', async ({
  page,
}) => {
  for (const path of ['/', '/hundebetreuung', '/maulkorbberatung']) {
    await page.goto(path)
    await expect(page.locator(':is(#faq, #stimmen) + #kontakt')).toBeVisible()
    await expect(page.locator('.mail-divider, [data-dog], .portrait-trigger')).toHaveCount(0)
    await expect(page.locator('#kontakt form:visible')).toHaveCount(1)
  }
})

test('die wichtigsten Buttons behalten gemeinsame Ecken und Abstände ohne Schlagschatten', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  const screens = [
    [320, 640],
    [390, 844],
    [480, 820],
    [568, 320],
    [768, 820],
    [820, 390],
    [1024, 768],
    [1440, 900],
  ] as const
  for (const path of ['/', '/hundebetreuung']) {
    await page.goto(path)
    const actions = page.locator(
      'header .header-contact, .panorama-links a, #preise [data-slot="button"]:not([aria-pressed]), #kontakt button[type="submit"]:visible',
    )
    const count = path === '/' ? 4 : 3
    await expect(actions).toHaveCount(count)
    for (const [width, height] of screens) {
      await page.setViewportSize({ width, height })
      const sizes = await actions.evaluateAll(nodes =>
        nodes
          .filter(el => el.clientHeight)
          .map(el => {
            const style = getComputedStyle(el)
            return {
              radius: style.borderRadius,
              shadow: style.boxShadow,
              height: el.getBoundingClientRect().height,
              overflow: el.scrollWidth > el.clientWidth + 1,
            }
          }),
      )
      expect(sizes.length).toBeGreaterThanOrEqual(count - 1)
      for (const style of sizes) {
        expect(style, 'Button bei ' + width + 'px').toMatchObject({
          radius: '8px',
          shadow: 'none',
          overflow: false,
        })
        expect(style.height).toBeGreaterThanOrEqual(44)
      }
      if (path === '/')
        expect((await page.locator('.panorama-links a').first().boundingBox())?.height).toBe(
          (await page.locator('.panorama-links a').last().boundingBox())?.height,
        )
    }
  }
  await page.goto('/maulkorbberatung')
  const appointment = page.getByRole('link', { name: 'Termin anfragen', exact: true })
  await expect(appointment).toHaveCSS('border-radius', '8px')
  await expect(appointment).toHaveCSS('box-shadow', 'none')
})

test('Startseite und beide Angebotsseiten passen auf kleine Handys, Tablets und große Bildschirme', async ({
  page,
}) => {
  for (const path of ['/', '/hundebetreuung', '/maulkorbberatung']) {
    await page.goto(path)
    await page.evaluate(() => document.fonts.ready)
    for (const width of [320, 360, 375, 390, 640, 768, 820, 1024, 1440, 1920]) {
      await page.setViewportSize({ width, height: 820 })
      await page.evaluate(
        () =>
          new Promise<void>(resolve =>
            requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
          ),
      )
      const overflowing = await page.evaluate(() =>
        [document.documentElement, ...document.querySelectorAll('h1,h2,h3')]
          .filter(e => e.scrollWidth > e.clientWidth + 1)
          .map(e => e.id || e.tagName),
      )
      expect(overflowing, path + ' bei ' + width + 'px').toEqual([])
    }
  }
})

test('im Collage-Entwurf reagiert das Motiv nur auf Zeigerbewegung', async ({ page }) => {
  await page.setViewportSize({ width: 1152, height: 960 })
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/entwurf/0')
  const picture = page.locator('#hero [role="img"]')
  await expect(picture).toHaveAccessibleName(/Collage/)
  await expect
    .poll(() => picture.evaluate(el => el.getAnimations({ subtree: true }).length))
    .toBe(0)
  const box = await picture.boundingBox()
  if (!box) throw new Error('Collage ist nicht sichtbar')
  expect(box.x).toBe(0)
  expect(box.width).toBe(1152)
  const matrix = (layer: string) =>
    picture.locator('[data-plane="' + layer + '"]').evaluate(el => {
      const transform = new DOMMatrix(getComputedStyle(el).transform)
      return { x: transform.m41, y: transform.m42, depth: transform.m13 }
    })
  const x = (layer: string) => matrix(layer).then(m => m.x)
  await expect(page.getByRole('button', { name: 'Theme wechseln' })).toBeEnabled()
  for (const [horizontal, vertical] of [
    [1, 1],
    [-1, 1],
    [-1, -1],
    [1, -1],
  ]) {
    await page.mouse.move(
      box.x + box.width * (0.5 + 0.48 * horizontal),
      box.y + box.height * (0.5 + 0.48 * vertical),
    )
    await expect.poll(async () => horizontal * (await x('collage'))).toBeGreaterThan(10)
    await expect.poll(async () => vertical * (await matrix('collage')).y).toBeGreaterThan(6)
    await expect(picture.locator('[data-plane="collage"]')).toBeInViewport({ ratio: 0.999 })
    expect(horizontal * (await x('forest'))).toBeLessThan(0)
    expect(horizontal * (await x('nearest'))).toBeGreaterThan(0)
    expect(Math.abs((await matrix('collage')).depth)).toBeGreaterThan(0.01)
  }
  await page.mouse.move(50, 20)
  await expect.poll(async () => Math.abs(await x('collage'))).toBeLessThan(0.05)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.mouse.move(box.x + box.width * 0.85, box.y + box.height * 0.2)
  await page.evaluate(() => window.scrollTo({ top: 200, behavior: 'instant' }))
  await expect.poll(async () => Math.abs(await x('collage'))).toBeLessThan(0.01)
  const after = await picture.boundingBox()
  expect(after?.y).toBeCloseTo(box.y - 200)
  expect(after?.width).toBe(box.width)
})

test('der Film im Vergleichsentwurf spielt nur auf Wunsch und pausiert beim Schließen', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/entwurf/0')
  const video = page.locator('video')
  const trigger = page.getByRole('button', { name: /Film ab!/ })
  await expect(video).toHaveJSProperty('paused', true)
  await trigger.focus()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('dialog', { name: 'Pfotenpfadfinder im Film' })).toBeVisible()
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime)).toBeGreaterThan(0)
  await expect(video).toHaveJSProperty('muted', true)
  await page.keyboard.press('Escape')
  await expect(video).toHaveJSProperty('paused', true)
  await expect(trigger).toBeFocused()
})

test('die persönliche Geschichte bleibt erhalten und der frühere Gassi-Service entfällt', async ({
  page,
  request,
}) => {
  await page.goto('/')
  const about = page.locator('#about')
  await expect(about).toContainText('Ich bin Michelle, Gründerin von Pfotenpfadfinder.')
  await expect(about).toContainText('Schon seit meiner Kindheit begleiten mich Hunde durchs Leben.')
  await expect(about).toContainText('Der Weg zur Selbstständigkeit')
  await expect(about).toContainText('bis zu drei Hunde gleichzeitig')
  await expect(about).toContainText('gemeinsamen Gassirunde')
  await expect(about.locator('summary')).toHaveCount(0)
  await expect(about.getByRole('heading', { name: 'Meine Geschichte mit Hunden' })).toBeVisible()
  await expect(about.getByRole('heading', { name: 'Der Weg zur Selbstständigkeit' })).toBeVisible()
  await expect(about.getByRole('heading', { name: 'Meine Vision' })).toBeVisible()
  const walks = about.getByRole('button', { name: /Foto vergrößern/ })
  await expect(walks).toHaveCount(3)
  await walks.first().click()
  const album = about.getByRole('dialog', { name: 'Fotoalbum' })
  await expect(album.getByRole('img')).toHaveAttribute('alt', /drei Hunden/)
  await page.keyboard.press('ArrowRight')
  await expect(album.getByRole('img')).toHaveAttribute('alt', /braunen Hund/)
  await page.keyboard.press('ArrowRight')
  await expect(album.getByRole('img')).toHaveAttribute('alt', /zwei Hunden/)
  await page.keyboard.press('Escape')
  await expect(walks.first()).toBeFocused()
  await expect(about).toContainText(
    'Mein großer Traum ist es, eines Tages eine eigene Hundetagesstätte zu eröffnen',
  )
  for (const path of [
    '/',
    '/hundebetreuung',
    '/maulkorbberatung',
    '/impressum',
    '/datenschutz',
    '/llms.txt',
  ]) {
    const response = await request.get(path)
    expect(await response.text()).not.toMatch(/Gassi-Service|Gassi gehen|walk-prices/i)
  }
  await page.locator('#angebot a[href="/maulkorbberatung"]').click()
  await expect(page).toHaveURL(/\/maulkorbberatung$/)
  await expect(
    page.getByRole('heading', { level: 1, name: 'Maulkorbberatung', exact: true }),
  ).toBeVisible()
  await expect(page.locator('main')).not.toContainText('In Planung')
  await page.locator('#faq summary').first().click()
  await expect(page.locator('#faq details[open] p')).toBeVisible()
})

test('Maulkorbberatung zeigt das aktuelle Angebot und die einzelnen Preise', async ({
  page,
  request,
}) => {
  await page.goto('/')
  await expect(page.getByRole('button', { name: 'Theme wechseln' })).toBeEnabled()
  const service = page.getByRole('region', { name: 'Meine Angebote', exact: true })
  await expect(
    service.getByRole('heading', { name: 'Maulkorbberatung', exact: true }),
  ).toBeVisible()
  await expect(service).toContainText('Individuelle Beratung ab 35 €')
  await service.getByRole('link', { name: 'Zur Maulkorbberatung' }).click()
  await expect(page).toHaveURL(/\/maulkorbberatung$/)
  // Next can briefly retain the previous head during client-side navigation.
  await expect
    .poll(() =>
      page
        .locator('head meta[name=description]')
        .evaluateAll(nodes => nodes.map(node => node.getAttribute('content'))),
    )
    .toEqual([expect.stringMatching(/Maulkorbberatung.*35 €/)])
  await expect(page.locator('head meta[name=description]')).not.toHaveAttribute(
    'content',
    /plant|Planung/,
  )
  const sections = page.getByRole('banner').getByLabel('Maulkorbberatung – Abschnitte')
  await sections.click()
  await expect(
    page.getByRole('banner').getByRole('link', { name: 'Preise', exact: true }),
  ).toHaveAttribute('href', '/maulkorbberatung#preise')
  await sections.press('Escape')
  await page.getByRole('link', { name: 'Preise ansehen', exact: true }).click()
  const prices = page.getByRole('region', { name: 'Preise', exact: true })
  await expect(prices).toBeInViewport()
  const markers = prices.locator('dt .trail-marker')
  await expect(markers).toHaveCount(2)
  await expect(markers.last().locator('svg')).toHaveCSS('clip-path', 'circle(36%)')
  for (const marker of await markers.all()) {
    await expect(marker).toHaveCSS('border-top-width', '0px')
    expect(await marker.evaluate(el => getComputedStyle(el, '::before').borderTopStyle)).toBe(
      'dashed',
    )
  }
  await expect(prices.locator('dt')).toHaveText([
    'Individuelle Beratung',
    'Maulkorb',
    'Nasenpolster',
    'Nackenriemen',
    'Kehlriemen',
    'Fressschutz',
  ])
  await expect(prices.locator('dd')).toHaveText([
    'ab 35 €',
    'ab 35 €',
    'ab 15 €',
    'ab 20 €',
    'ab 10 €',
    'ab 20 €',
  ])
  await expect(prices.getByRole('link', { name: 'Termin anfragen' })).toHaveAttribute(
    'href',
    '#kontakt',
  )
  await expect(prices.locator('a[href^="tel:"]')).toHaveCount(1)
  for (const path of ['/', '/hundebetreuung', '/maulkorbberatung', '/llms.txt']) {
    const res = await request.get(path)
    expect(res.ok()).toBe(true)
    expect(await res.text()).not.toMatch(/In Planung|plant eine Maulkorbberatung|Was ich vorhabe/i)
  }
  for (const width of [320, 390, 768, 1280]) {
    await page.setViewportSize({ width, height: 844 })
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
  }
})

test('Passform und Beratungsfragen sind auch auf dem Handy und per Tastatur erreichbar', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/maulkorbberatung')
  await expect(page.getByRole('button', { name: 'Theme wechseln' })).toBeEnabled()
  const guide = page.getByRole('region', { name: 'Sitzt der Maulkorb richtig?' })
  await page.getByRole('button', { name: 'Mobiles Menü öffnen' }).click()
  await page.getByRole('dialog').getByLabel('Maulkorbberatung – Abschnitte').press('Enter')
  await page.getByRole('dialog').getByRole('link', { name: 'Passform', exact: true }).press('Enter')
  await expect(page).toHaveURL(/\/maulkorbberatung#passform$/)
  await expect(guide).toBeInViewport()
  await expect(guide.getByRole('listitem')).toHaveCount(3)
  await expect(guide.getByRole('img', { name: /Drahtmaulkorb/ })).toBeVisible()
  await expect(guide).toContainText('Hecheln')
  await expect(guide).toContainText('trinken')
  await page.getByRole('button', { name: 'Mobiles Menü öffnen' }).click()
  await page.getByRole('dialog').getByLabel('Maulkorbberatung – Abschnitte').click()
  await page.getByRole('dialog').getByRole('link', { name: 'Häufige Fragen', exact: true }).click()
  await expect(page).toHaveURL(/\/maulkorbberatung#faq$/)
  const faq = page.locator('#faq')
  await expect(faq).toBeInViewport()
  for (const [question, answer] of [
    ['Was hilft dir bei meiner Anfrage?', 'Abstand'],
    ['Was bringen Polster und Riemen?', 'Kehlriemen'],
    ['Hilft ein Fressschutz beim Spaziergang?', 'trotzdem durchkommen'],
    ['Wie fange ich mit der Gewöhnung an?', 'selbst hineinstecken'],
  ]) {
    const summary = faq.getByText(question, { exact: true })
    await summary.press('Enter')
    await expect(faq.locator('details[open] p')).toContainText(answer)
    await summary.press('Space')
    await expect(faq.locator('details[open]')).toHaveCount(0)
  }
})

test('Die Pfoten am rechten Rand zeigen den Scrollfortschritt in beide Richtungen', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.setViewportSize({ width: 1280, height: 800 })
  const trail = page.locator('.paw-trail')
  const paws = trail.locator('span')
  const active = () =>
    paws.evaluateAll(nodes => nodes.filter(n => Number(getComputedStyle(n).opacity) > 0.15).length)

  for (const path of ['/', '/hundebetreuung', '/maulkorbberatung']) {
    await page.goto(path)
    await expect(trail).toBeVisible()
    await expect(trail).toHaveAttribute('aria-hidden', 'true')
    await expect(trail).toHaveCSS('pointer-events', 'none')
    await expect(trail).toHaveCSS('position', 'fixed')
    await expect(trail).toHaveCSS('opacity', '1')
    await expect(paws).toHaveCount(20)
    await expect(paws.first()).toHaveCSS('width', '20px')
    await expect(paws.first()).toHaveCSS('height', '20px')
    await expect(paws.first()).toHaveCSS('mask-image', /scroll-paw\.svg/)
    await expect(paws.first()).toHaveCSS('transition-duration', '0s')
    await page.evaluate(() => document.fonts.ready)
    for (const [percent, steps] of [
      [0, 1],
      [52, 11],
      [100, 20],
      [22, 5],
    ]) {
      await page.evaluate(position => {
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight
        window.scrollTo({ top: (height * position) / 100, behavior: 'instant' })
      }, percent)
      await expect.poll(active).toBe(steps)
    }
  }
  await page.setViewportSize({ width: 390, height: 844 })
  await expect(trail).toBeHidden()
  await page.setViewportSize({ width: 768, height: 1024 })
  await expect(trail).toBeVisible()
  await page.keyboard.press('End')
  await expect.poll(active).toBe(20)
  await page.addStyleTag({ content: 'html { font-size: 200% }' })
  await expect(trail).toBeHidden()
})

test('Dezente Einzelpfoten lassen Texte und Formulare frei und kommen ohne Wege aus', async ({
  page,
}) => {
  const assets: string[] = []
  page.on('request', request => assets.push(new URL(request.url()).pathname))
  for (const [path, ids] of [
    ['/', ['about', 'qualifikationen', 'stimmen', 'kontakt']],
    ['/hundebetreuung', ['warum-ich', 'faq', 'kontakt']],
    ['/maulkorbberatung', ['messanleitung', 'faq', 'kontakt']],
  ] as const) {
    await page.goto(path)
    await expect(page.locator('.trail-margins, [data-trail]')).toHaveCount(0)
    const backgrounds = page.locator('.paw-background')
    await expect(backgrounds).toHaveCount(ids.length)
    expect(
      await backgrounds.evaluateAll(layers => layers.map(layer => layer.closest('section')?.id)),
    ).toEqual(ids)
    for (const width of [390, 768, 1280, 1366, 1440, 1920]) {
      await page.setViewportSize({ width, height: 900 })
      const layouts = await backgrounds.evaluateAll(layers =>
        layers.map(layer => {
          const content = Array.from(
            layer.parentElement!.querySelectorAll(':scope > .container > *'),
            el => el.getBoundingClientRect(),
          )
          const paws = Array.from(layer.children).filter(el => el.getClientRects().length)
          const style = getComputedStyle(layer)
          return {
            decorative:
              layer.getAttribute('aria-hidden') === 'true' && style.pointerEvents === 'none',
            visible: paws.length > 0 && Number(style.opacity) > 0 && Number(style.opacity) < 0.1,
            clear: paws.every(el => {
              const rect = el.getBoundingClientRect()
              return content.every(
                box =>
                  rect.bottom <= box.top ||
                  rect.right <= box.left ||
                  rect.top >= box.bottom ||
                  rect.left >= box.right,
              )
            }),
          }
        }),
      )
      for (const layout of layouts)
        expect(layout, path + ' bei ' + width).toEqual({
          decorative: true,
          visible: true,
          clear: true,
        })
    }
  }
  expect(assets.filter(asset => /\/(?:pfotenspur|konturen)\.svg/.test(asset))).toEqual([])
})

test('Im Dezember bleiben die normalen Blumen am Hut, im Album und bei den Angeboten', async ({
  page,
}) => {
  await page.clock.setFixedTime(new Date('2030-12-24T12:00:00+01:00'))
  for (const [path, area] of [
    ['/', '#einblicke'],
    ['/hundebetreuung', '.service-intro'],
    ['/maulkorbberatung', '.service-intro .meadow-flowers'],
  ] as const) {
    await page.goto(path)
    // Wait for the client clock, since the initial server render uses the default flowers.
    await expect(page.locator('footer')).toContainText('© 2030')
    await expect(page.locator('header .scout-hat circle.fill-honey')).toBeVisible()
    await expect(page.locator('footer .scout-hat circle.fill-honey')).toBeVisible()
    await expect(page.locator(area).locator('circle.fill-honey').first()).toBeVisible()
    await expect(page.locator('[data-season="winter"]')).toHaveCount(0)
  }
})

test('Die Wortmarke und der Rucksack bleiben als Gestaltungselemente erhalten', async ({
  page,
  request,
}) => {
  await page.clock.setFixedTime(new Date('2026-04-10T12:00:00+02:00'))
  await page.goto('/#qualifikationen')
  await expect(page.locator('#qualifikationen image')).toHaveAttribute(
    'href',
    '/illustrationen/rucksack.webp',
  )
  const logo = page.locator('header .nav-brand svg')
  await expect(logo).toHaveCSS('filter', 'none')
  const response = await request.get('/pfadfinder.svg')
  expect(response.ok()).toBe(true)
  const [rendered, exported] = await logo.evaluate(
    (element, source) => {
      const standalone = new DOMParser().parseFromString(source, 'image/svg+xml')
      return [element, standalone].map(root =>
        Array.from(root.querySelectorAll('path'), path => path.getAttribute('d')),
      )
    },
    await response.text(),
  )
  expect(rendered.length).toBeGreaterThan(0)
  expect(rendered).toEqual(exported)
})

test('der Schalter im Header folgt dem System und lässt den Logo-Hund unverändert', async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' })
  await page.addInitScript(() => localStorage.setItem('theme', 'dark'))
  await page.goto('/')
  const header = page.getByRole('banner')
  const control = header.getByRole('switch', { name: 'Dunkelmodus' })
  await expect(page.locator('#hero').getByRole('switch')).toHaveCount(0)
  const logo = header.locator('.nav-brand svg')
  const logoStyle = () =>
    logo.evaluate(el => {
      const { width, height, padding, backgroundColor, color, filter } = getComputedStyle(el)
      return { width, height, padding, backgroundColor, color, filter }
    })
  const root = page.locator('html')
  await expect(control).toBeEnabled()
  await expect(root).toHaveClass(/\blight\b/)
  await expect(control).not.toBeChecked()
  const lightLogo = await logoStyle()
  expect(lightLogo).toMatchObject({ padding: '0px', backgroundColor: 'rgba(0, 0, 0, 0)' })
  await control.press('Space')
  await expect(control).toBeChecked()
  await expect(root).toHaveClass(/\bdark\b/)
  expect(await logoStyle()).toEqual(lightLogo)
  await expect(page.getByRole('button', { name: 'Helles Farbschema einschalten' })).toHaveCount(0)
  await page.getByRole('button', { name: 'Theme wechseln' }).click()
  await expect(page.getByRole('menuitemradio', { name: 'Dunkel' })).toBeChecked()
  await page.getByRole('menuitemradio', { name: 'System' }).click()
  await expect(control).not.toBeChecked()
  await page.emulateMedia({ colorScheme: 'dark' })
  await expect(control).toBeChecked()
  await control.click()
  await expect(root).toHaveClass(/\blight\b/)
  await page.reload()
  await expect(control).toBeChecked()
  await expect(root).toHaveClass(/\bdark\b/)
  await page.evaluate(() => document.fonts.ready)
  for (const [width, height] of [
    [320, 568],
    [366, 740],
    [390, 844],
    [480, 820],
    [568, 320],
    [640, 960],
    [820, 390],
    [1024, 768],
    [1280, 800],
    [1440, 900],
  ]) {
    await page.setViewportSize({ width, height })
    await expect(control).toBeInViewport({ ratio: 1 })
    const box = await control.boundingBox()
    expect(box?.height).toBeGreaterThanOrEqual(44)
    const items = await header
      .locator('a:visible,button:visible')
      .evaluateAll(nodes => nodes.map(el => el.getBoundingClientRect().toJSON()))
    for (const [i, item] of items.entries()) {
      expect(item.left, 'Abstand bei ' + width + 'px').toBeGreaterThanOrEqual(
        items[i - 1]?.right ?? 0,
      )
      expect(item.right).toBeLessThanOrEqual(width)
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
  }
  await page.evaluate(() => window.scrollTo(0, 450))
  await expect(header).toHaveAttribute('data-scrolled', 'true')
  await expect(control).toBeInViewport({ ratio: 1 })
  const darkLogo = await logoStyle()
  await control.click()
  await expect(root).toHaveClass(/\blight\b/)
  expect(await logoStyle()).toEqual(darkLogo)
  await page.locator('#angebot a[href="/maulkorbberatung"]').click()
  await expect(page).toHaveURL('/maulkorbberatung')
  await expect(control).toBeInViewport({ ratio: 1 })
  await expect(control).not.toBeChecked()
})
