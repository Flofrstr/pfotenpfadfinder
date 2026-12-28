import { expect, test, type Locator } from './fixtures'

const sheetSizes = [8, 8, 8, 8, 8, 8, 9, 9]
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
  await expect(album.getByRole('img')).toHaveAttribute('alt', /Drei Hunde genießen das Abendlicht/)
  await page.keyboard.press('ArrowLeft')
  await expect(album.getByText(photoCount + ' / ' + photoCount)).toBeVisible()
  await expect(album.getByRole('img')).toHaveAttribute('alt', /zusammen in einem Körbchen/)
  await page.keyboard.press('ArrowRight')
  const sources = new Set<string>()
  for (let i = 0; i < photoCount; i++) {
    const image = album.getByRole('img')
    await image.evaluate((img: HTMLImageElement) => img.decode())
    sources.add(await image.evaluate((img: HTMLImageElement) => img.currentSrc))
    await album.getByRole('button', { name: 'Nächstes Foto' }).click()
  }
  expect(sources.size).toBe(photoCount)
  await page.keyboard.press('Escape')
  await expect(album).toBeHidden()
  await expect(openButton).toBeFocused()
})

test('die Albumvorschau lädt die acht Fotos erst beim Annähern', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  const requests: string[] = []
  page.on('request', request => {
    if (request.resourceType() === 'image') requests.push(decodeURIComponent(request.url()))
  })
  await page.goto('/')
  const grid = page.locator('#album-photos')
  await expect(grid.locator('img')).toHaveCount(sheetSizes[0])
  await page.evaluate(() => document.fonts.ready)
  expect(await loadedPhotos(grid)).toBe(0)
  expect(
    requests.some(url => /\b(abendlicht|freunde|holzzaun|rudel|kuschelzeit)\./.test(url)),
  ).toBe(false)
  await grid.scrollIntoViewIfNeeded()
  await expect.poll(() => loadedPhotos(grid), { timeout: 10000 }).toBe(sheetSizes[0])
  await expect.poll(() => requests.some(url => url.includes('/freunde.'))).toBe(true)
  expect(requests.some(url => /(holzzaun|rudel|kuschelzeit)\./.test(url))).toBe(false)
  expect(requests.some(url => /\/(abendlicht|freunde)\./.test(new URL(url).pathname))).toBe(false)
})

test('eine langsame Albumseite ersetzt die sichtbaren Fotos erst nach dem Laden', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  const gate = Promise.withResolvers<void>()
  await page.route(/freunde\./, async route => {
    await gate.promise
    await route.continue()
  })
  await page.goto('/#einblicke')
  const grid = page.locator('#album-photos')
  const next = page.getByRole('button', { name: 'Nächste Albumseite' })
  const back = page.getByRole('button', { name: 'Vorherige Albumseite' })
  const first = grid.locator('img').first()
  await grid.scrollIntoViewIfNeeded()
  await expect.poll(() => loadedPhotos(grid)).toBe(sheetSizes[0])
  try {
    await next.click()
    await expect(grid).toHaveAttribute('aria-busy', 'true')
    await expect(first).toHaveAttribute('alt', /Drei Hunde genießen das Abendlicht/)
    expect(await loadedPhotos(grid)).toBe(sheetSizes[0])
    await expect(page.getByRole('button', { name: /Foto öffnen –/ })).toHaveCount(sheetSizes[0])
    await back.click()
    await expect(grid).toHaveAttribute('aria-busy', 'false')
    await next.click()
  } finally {
    gate.resolve()
  }
  await expect(first).toHaveAttribute('alt', /Zwei angeleinte Hunde/)
  expect(await loadedPhotos(grid)).toBe(sheetSizes[1])
  await expect(grid).toHaveAttribute('aria-busy', 'false')
})

test('Datensparmodus lädt nur angeforderte Seiten und ein Bildfehler blockiert das Album nicht', async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'connection', { value: { saveData: true } })
  })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.route(/freunde\./, route => route.abort())
  await page.goto('/#einblicke')
  const grid = page.locator('#album-photos')
  await grid.scrollIntoViewIfNeeded()
  await expect.poll(() => loadedPhotos(grid)).toBe(sheetSizes[0])
  await expect(page.locator('#einblicke img')).toHaveCount(sheetSizes[0])
  const next = page.getByRole('button', { name: 'Nächste Albumseite' })
  await next.click()
  await expect(page.getByText('Albumseite 2 / ' + sheetCount)).toBeVisible()
  await expect(grid.locator('img')).toHaveCount(sheetSizes[1] - 1)
  await expect(grid.locator('button').first()).toHaveAccessibleName(/Zwei angeleinte Hunde/)
  await next.click()
  await expect(page.getByText('Albumseite 3 / ' + sheetCount)).toBeVisible()
})

test('die Großansicht zeigt die passende Vorschau, während das Original lädt', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  const gate = Promise.withResolvers<void>()
  await page.route(
    url => /\/abendlicht\./.test(url.pathname),
    async route => {
      await gate.promise
      await route.continue()
    },
  )
  await page.goto('/#einblicke')
  const print = page.locator('#album-photos button').first()
  await print.scrollIntoViewIfNeeded()
  const thumb = print.locator('img')
  await expect
    .poll(() => thumb.evaluate((image: HTMLImageElement) => image.naturalWidth))
    .toBeGreaterThan(0)
  const src = await thumb.evaluate((image: HTMLImageElement) => image.currentSrc)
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

test('die Fotos haben keine Sprüche und lassen sich über ihre Bildbeschreibung öffnen', async ({
  page,
}) => {
  await page.goto('/')
  const prints = page.locator('#album-photos button')
  await expect(prints).toHaveCount(sheetSizes[0])
  await expect(prints.nth(0)).toHaveAccessibleName(/Abendlicht im Garten/)
  await expect(prints.nth(1)).toHaveAccessibleName(/auf der Terrasse/)
  await expect(prints.nth(2)).toHaveAccessibleName(/am Waldbach/)
  for (const print of await prints.all()) {
    await expect(print).toHaveText('')
    await expect(print).toHaveAccessibleName(/Foto öffnen – .+/)
  }
  await prints.nth(2).click()
  const album = page.getByRole('dialog', { name: 'Fotoalbum' })
  await expect(album).toHaveText('3 / ' + photoCount)
  await expect(album.getByRole('img')).toHaveAttribute('alt', /am Waldbach/)
  await page.keyboard.press('Escape')
  await expect(prints.nth(2)).toBeFocused()
})

async function expectMosaic(grid: Locator, columns: number) {
  const layout = await grid.evaluate(node => {
    const tiles = Array.from(node.querySelectorAll('button'))
    const rects = tiles.map(tile => tile.getBoundingClientRect())
    const bounds = node.getBoundingClientRect()
    return {
      columns: new Set(rects.map(rect => rect.left)).size,
      heights: new Set(rects.map(rect => Math.round(rect.height))).size,
      fullColumns: rects.filter(rect => Math.abs(rect.bottom - bounds.bottom) < 1).length,
      borderless: tiles.every(tile => {
        const style = getComputedStyle(tile)
        const image = tile.querySelector('img')
        return (
          style.rotate === 'none' &&
          Number.parseFloat(style.borderRadius) > 0 &&
          tile.clientWidth === image?.clientWidth &&
          tile.clientHeight === image.clientHeight
        )
      }),
    }
  })
  expect(layout.columns).toBe(columns)
  expect(layout.heights).toBeGreaterThan(1)
  expect(layout.fullColumns).toBe(columns)
  expect(layout.borderless).toBe(true)
}

test('erste und letzte Albumseite füllen auf dem Desktop drei gleich hohe Spalten', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/#einblicke')
  const grid = page.locator('#album-photos')
  const height = await grid.evaluate(node => node.clientHeight)
  await expectMosaic(grid, 3)
  const group = grid.locator('img').first()
  await expect(group).toHaveCSS('object-position', '50% 44%')
  expect(await group.evaluate(img => img.clientHeight / img.clientWidth)).toBeGreaterThan(1.4)
  await page.getByRole('button', { name: 'Vorherige Albumseite' }).click()
  await expect(grid.locator('button')).toHaveCount(9)
  expect(await grid.evaluate(node => node.clientHeight)).toBe(height)
  await expectMosaic(grid, 3)
  await grid.locator('button').nth(6).click()
  const album = page.getByRole('dialog', { name: 'Fotoalbum' })
  await expect(album).toHaveText('64 / ' + photoCount)
  await expect(album.getByRole('img')).toHaveAttribute('alt', /mit Maulkorb/)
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
    await expectMosaic(grid, 2)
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
  await expect(page.locator('#faq')).toHaveCount(1)
  await expect(page.getByRole('form', { name: 'Betreuung', exact: true })).toBeVisible()
  await expect(form.getByLabel(/Betreuungszeitraum/)).toBeVisible()
  await page.getByRole('radio', { name: 'Betreuung', exact: true }).press('ArrowRight')
  const muzzle = page.locator('#maulkorbberatung-panel')
  await expect(form).toBeHidden()
  await expect(page.getByRole('form', { name: 'Maulkorbberatung' })).toBeVisible()
  await expect(muzzle).not.toContainText('Notfallaufnahmen')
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
  const muzzleConfirmation = muzzle.getByRole('checkbox', { name: acknowledgement, exact: true })
  await expect(muzzleConfirmation).not.toBeChecked()
  await validate.click()
  await expect(muzzleConfirmation).toBeFocused()
  await expect(muzzle.getByRole('status')).toHaveCount(0)
  await muzzleConfirmation.check()
  const adviceData = await activePayload()
  expect(adviceData).toMatchObject({
    'form-name': 'maulkorbberatung',
    datenschutz_agb: 'gelesen',
    anlass: 'Bahnfahrt',
    message: 'Erster Korb',
  })
  expect(adviceData).not.toHaveProperty('zeitraum')
  await muzzle.getByRole('button', { name: 'Nachricht senden' }).click()
  await expect(muzzle.getByRole('status')).toContainText('Lokale Vorschau')
  await page.getByText('Betreuung', { exact: true }).click()
  await expect(form.getByLabel('Nachricht', { exact: true })).toHaveValue('Vorschau')
  const careData = await activePayload()
  expect(careData).toMatchObject({
    'form-name': 'contact',
    datenschutz_agb: 'gelesen',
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

test('das Panorama beginnt auf allen Bildschirmgrößen unter der Navigation', async ({ page }) => {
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
    if (width < 852 || width < height) {
      const bottom = await photo.evaluate(el => el.getBoundingClientRect().bottom)
      expect((await page.locator('.panorama-copy').boundingBox())?.y).toBeGreaterThanOrEqual(bottom)
    }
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

test('Die Fragen gehen ohne dekorative Hunde direkt in den Kontakt über', async ({ page }) => {
  for (const path of ['/', '/hundebetreuung', '/maulkorbberatung']) {
    await page.goto(path)
    await expect(page.locator('#faq + #kontakt')).toBeVisible()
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

test('Startseite und Hundebetreuung passen auf kleine Handys, Tablets und große Bildschirme', async ({
  page,
}) => {
  for (const path of ['/', '/hundebetreuung']) {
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
  await expect(about).toContainText(
    'Ich bin Michelle, 25 Jahre alt und Gründerin von Pfotenpfadfinder.',
  )
  await expect(about).toContainText('höchstens drei Hunde gleichzeitig')
  await expect(about).toContainText('gemeinsamen Gassirunde')
  await about.getByRole('link', { name: 'Zu meiner Geschichte' }).press('Enter')
  await expect(page).toHaveURL('/geschichte')
  const story = page.locator('#geschichte')
  await expect(story).toContainText('Schon seit meiner Kindheit begleiten mich Hunde durchs Leben.')
  await expect(story).toContainText('Der Weg zur Selbstständigkeit')
  await expect(story).toContainText(
    'Mein großer Traum ist es, eines Tages eine eigene Hundetagesstätte zu eröffnen',
  )
  const walks = story.getByRole('button', { name: /Foto vergrößern/ })
  await expect(walks).toHaveCount(3)
  await walks.nth(1).press('Enter')
  const album = story.getByRole('dialog', { name: 'Fotoalbum' })
  await expect(album.getByRole('img')).toHaveAttribute('alt', /braunen Hund/)
  await page.keyboard.press('ArrowRight')
  await expect(album.getByRole('img')).toHaveAttribute('alt', /zwei Hunden/)
  await page.keyboard.press('Escape')
  await expect(walks.nth(1)).toBeFocused()
  await page.getByRole('link', { name: /Zurück zu „Über mich“/ }).click()
  await expect(page).toHaveURL('/#about')
  for (const path of [
    '/geschichte',
    '/qualifikationen',
    '/preise',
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
  await page.locator('summary').first().click()
  await expect(page.locator('details[open] p')).toBeVisible()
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
  await expect(service).toContainText('In Gevelsberg · ab 35 €')
  await service.getByRole('link', { name: 'Beratung & Preise' }).click()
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
  await expect(
    page.getByRole('banner').getByRole('link', { name: 'Preise', exact: true }),
  ).toHaveAttribute('href', '/maulkorbberatung#preise')
  await page.getByRole('link', { name: 'Zur Preisliste', exact: true }).click()
  const prices = page.getByRole('region', { name: 'Preise', exact: true })
  await expect(prices).toBeInViewport()
  await expect(prices.locator('dt')).toHaveText([
    'Individuelle Beratung',
    'Hochwertiger Maulkorb',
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
  await page.getByRole('dialog').getByRole('link', { name: 'Passform', exact: true }).press('Enter')
  await expect(page).toHaveURL(/\/maulkorbberatung#passform$/)
  await expect(guide).toBeInViewport()
  await expect(guide.getByRole('listitem')).toHaveCount(3)
  await expect(
    page.locator('#messanleitung').getByRole('img', { name: /Drahtmaulkorb/ }),
  ).toBeVisible()
  await expect(guide).toContainText('Hecheln')
  await expect(guide).toContainText('trinken')
  await page.getByRole('button', { name: 'Mobiles Menü öffnen' }).click()
  await page.getByRole('dialog').getByRole('link', { name: 'FAQ', exact: true }).click()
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

test('die Pfotenspur folgt der Scrollposition und lässt den Inhalt bedienbar', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.setViewportSize({ width: 1280, height: 800 })
  const trail = page.locator('.paw-trail')
  const active = () =>
    trail
      .locator('span')
      .evaluateAll(
        nodes => nodes.filter(n => Number.parseFloat(getComputedStyle(n).opacity) > 0.15).length,
      )
  for (const path of ['/', '/hundebetreuung', '/maulkorbberatung']) {
    await page.goto(path)
    await expect(trail).toBeVisible()
    await expect(trail).toHaveAttribute('aria-hidden', 'true')
    await expect(trail).toHaveCSS('pointer-events', 'none')
    await expect(trail.locator('span')).toHaveCount(20)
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
})

test('Die Wortmarke und der Rucksack bleiben als Gestaltungselemente erhalten', async ({
  page,
  request,
}) => {
  await page.clock.setFixedTime(new Date('2026-04-10T12:00:00+02:00'))
  await page.goto('/qualifikationen')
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
