import { expect, test } from './fixtures'

test('Jedes Abzeichen sitzt mittig in seinem eigenen Rahmen', async ({ page }) => {
  for (const route of ['/', '/hundebetreuung', '/maulkorbberatung']) {
    await page.goto(route)
    const offsets = await page.locator('[data-motif]').evaluateAll(elements => {
      // Measure in the frame's own coordinates so page rotation and scale don't affect the result.
      return elements.map(motif => {
        const frame = motif.parentElement?.querySelector('circle, rect')
        if (!(motif instanceof SVGGraphicsElement) || !(frame instanceof SVGGraphicsElement)) {
          throw new Error('Motiv oder Rahmen fehlt')
        }
        const local = frame.getScreenCTM()!.inverse().multiply(motif.getScreenCTM()!)
        const { x, y, width, height } = motif.getBBox()
        const centre = new DOMPoint(x + width / 2, y + height / 2).matrixTransform(local)
        const box = frame.getBBox()
        const dx = centre.x - (box.x + box.width / 2)
        const dy = centre.y - (box.y + box.height / 2)
        return { name: motif.dataset.motif, offset: Math.hypot(dx, dy) }
      })
    })
    if (route === '/') {
      await expect(page.locator('#qualifikationen [data-motif]')).toHaveCount(6)
      expect(offsets.map(item => item.name)).toEqual(
        expect.arrayContaining([
          'forest',
          'paws',
          'first-aid',
          'mountains',
          'muzzle',
          'chat',
          'care',
          'camera',
          'heart',
          'letter',
        ]),
      )
    } else {
      expect(offsets.map(item => item.name)).toContain('question')
    }
    for (const { name, offset } of offsets) {
      expect(offset, route + ' ' + name).toBeLessThan(0.1)
    }
  }
})

test('Angebot, Video und Maulkorbpreis zeigen denselben Aufnäher vom Rucksack', async ({
  page,
}) => {
  await page.goto('/')
  const backpack = await page.locator('#qualifikationen image').getAttribute('href')
  expect(backpack).toBe('/illustrationen/rucksack.webp')
  const motif = '[data-motif="muzzle"]'
  const original = page.locator('#qualifikationen').locator(motif)
  await expect(original).toBeVisible()
  const artwork = await original.evaluate(element => element.outerHTML)

  const patch = `svg:has(${motif})`
  const offer = page.locator('#angebot article').filter({ hasText: 'Maulkorbberatung' })
  const badge = offer.locator(patch)
  await expect(badge).toBeVisible()
  await expect(badge).toHaveAttribute('viewBox', '-40 -40 80 80')
  await expect(badge).toHaveAttribute('aria-hidden', 'true')
  expect(await badge.locator(motif).evaluate(element => element.outerHTML)).toBe(artwork)

  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/maulkorbberatung')
  for (const section of ['.service-intro', '#preise']) {
    const copy = page.locator(section).locator(patch)
    await expect(copy).toBeVisible()
    await expect(copy).toHaveAttribute('viewBox', '-40 -40 80 80')
    await expect(copy).toHaveAttribute('aria-hidden', 'true')
    expect(await copy.locator(motif).evaluate(element => element.outerHTML)).toBe(artwork)
  }
})

test('Nur die Maulkorbberatung zeigt den Hund neben dem Seitentitel', async ({ page }) => {
  for (const path of ['/', '/hundebetreuung', '/maulkorbberatung']) {
    await page.goto(path)
    await expect(
      page.locator('main :is([data-dog], .dog-pack, .portrait-trigger, .scout-logo, [data-puppy])'),
    ).toHaveCount(0)
    const dog = page.locator('main img[src="/pfadfinder-maulkorb.svg"]')
    await expect(dog).toHaveCount(path === '/maulkorbberatung' ? 1 : 0)
    if (path === '/maulkorbberatung') {
      const title = page.getByRole('heading', { level: 1, name: 'Maulkorbberatung', exact: true })
      await dog.evaluate((img: HTMLImageElement) => img.decode())
      for (const width of [320, 390, 768, 1024, 1440, 1920]) {
        await page.setViewportSize({ width, height: 820 })
        await page.evaluate(() => document.fonts.ready)
        const heading = await title.boundingBox()
        const image = await dog.boundingBox()
        if (!heading || !image) throw new Error('Titel oder Illustration fehlt')
        expect(image.x).toBeGreaterThanOrEqual(heading.x + heading.width - 1)
        expect(image.x + image.width).toBeLessThanOrEqual(width)
        expect(Math.abs(image.y + image.height / 2 - heading.y - heading.height / 2)).toBeLessThan(
          1,
        )
      }
    }
    await expect(page.locator('header .nav-brand .scout-logo')).toBeVisible()
    await expect(page.locator('main')).not.toContainText(/Tipp auf (?:die Hunde|den Dackel)/)
  }
})

test('Auf dem Handy sind die Preise vor Fotos und Video erreichbar', async ({ page }) => {
  for (const path of ['/hundebetreuung', '/maulkorbberatung']) {
    await page.setViewportSize({ width: 320, height: 568 })
    await page.goto(path)
    await page.evaluate(() => document.fonts.ready)
    const intro = page.locator('.service-intro')
    await expect(intro.locator('a[href="#preise"]')).toBeInViewport({ ratio: 1 })
    if (path === '/maulkorbberatung') {
      await expect(intro.locator('a[href="#messanleitung"]')).toBeInViewport({ ratio: 1 })
    }
  }
})

test('Echte Bilder zeigen Betreuungsalltag und Maulkorb im Einsatz', async ({ page }) => {
  for (const [path, region, n] of [
    ['/hundebetreuung#warum-ich', '#warum-ich', 3],
    ['/maulkorbberatung#passform', '#passform', 1],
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
  await page.goto('/#geschichte')
  const trigger = page.getByRole('button', { name: /Foto vergrößern.*braunen Hund/ })
  await expect(page.getByRole('switch', { name: 'Dunkelmodus' })).toBeChecked()
  await trigger.press('Enter')
  const dialog = page.getByRole('dialog', { name: 'Fotoalbum' })
  const photo = dialog.getByRole('img')
  await expect(photo).toHaveAttribute('alt', /braunen Hund/)
  await page.keyboard.press('ArrowRight')
  await expect(photo).toHaveAttribute('alt', /zwei Hunden/)
  await photo.dispatchEvent('touchstart', {
    touches: [{ identifier: 0, clientX: 32, clientY: 100 }],
  })
  await photo.dispatchEvent('touchend', {
    changedTouches: [{ identifier: 0, clientX: 180, clientY: 99 }],
  })
  await expect(photo).toHaveAttribute('alt', /braunen Hund/)
  await dialog.getByLabel('Fotoalbum schließen').click()
  await expect(trigger).toBeFocused()
  await trigger.press('Space')
  await expect(dialog).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(trigger).toBeFocused()
})
