import { expect, test } from './fixtures'
import { variants } from '../../lib/hero-variants'

test('alle Einstiege sind aus der Vorschauleiste und über Direktlinks erreichbar', async ({
  page,
}) => {
  await page.goto('/entwurf/2')
  const preview = page.getByRole('navigation', { name: 'Hero-Entwürfe' })
  for (const { id, name } of variants) {
    const link = preview.getByRole('link', { name: 'Variante ' + id + ' – ' + name })
    await link.click()
    await expect(page).toHaveURL('/entwurf/' + id)
    await expect(link).toHaveAttribute('aria-current', 'page')
    await expect(page.locator('main')).toHaveCount(1)
    await expect(page.locator('head meta[name="robots"]')).toHaveCount(1)
    await expect(page.locator('head meta[name="robots"]')).toHaveAttribute('content', /noindex/)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Der familiäre Wohlfühlort für deinen Hund',
    )
    await expect(page.locator('#hero')).toContainText(
      'Professionelle Hundebetreuung und Maulkorbberatung',
    )
    await expect(page.locator('#hero')).not.toContainText('Gevelsberg')
    await expect(page.locator('#hero a[href="#angebot"]')).toHaveText('Mein Angebot')
    await expect(page.locator('header nav .section-link')).toHaveText([
      'Startseite',
      'Hundebetreuung',
      'Maulkorbberatung',
    ])
    if (id === '2') {
      await expect(page.locator('#hero .panorama-photo img')).toHaveCount(1)
      await expect(page.locator('video, [data-plane]')).toHaveCount(0)
    } else {
      await expect(page.locator('[data-plane="forest"]')).toHaveCount(1)
      await expect(
        page.locator((id === '1' ? '#einblicke' : '#hero') + ' [data-plane="collage"]'),
      ).toBeVisible()
      await expect(page.locator('video')).toHaveCount(1)
    }
    await expect(
      page.getByRole('banner').getByRole('link', { name: 'Kontakt', exact: true }),
    ).toHaveAttribute('href', '/entwurf/' + id + '#kontakt')
  }
  await preview.getByRole('button', { name: 'Varianten ausblenden' }).click()
  await expect(preview).toBeHidden()
  await page.getByRole('button', { name: 'Varianten anzeigen' }).click()
  await preview.getByRole('link', { name: 'Startseite' }).click()
  await expect(page).toHaveURL('/')
  await expect(preview).toBeHidden()
  await expect(page.locator('#hero.panorama-hero')).toBeVisible()
})

for (const { id, name } of variants.filter(variant => variant.id !== '0')) {
  test(
    name + ' zeigt beide Angebote und die Überschrift an der vorgesehenen Position',
    async ({ page }) => {
      await page.goto('/entwurf/' + id)
      await page.evaluate(() => document.fonts.ready)
      for (const [width, height] of [
        [320, 640],
        [390, 844],
        [768, 1024],
        [1280, 720],
        [1440, 900],
      ]) {
        await page.setViewportSize({ width, height })
        await expect(page.locator('#hero-heading')).toBeInViewport({ ratio: 1 })
        await expect(
          page.getByText('Professionelle Hundebetreuung und Maulkorbberatung', {
            exact: true,
          }),
        ).toBeInViewport({ ratio: 1 })
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
      }
      await page.setViewportSize({ width: 390, height: 844 })
      await page.getByRole('button', { name: 'Mobiles Menü öffnen' }).click()
      await page.getByRole('dialog').getByLabel('Startseite – Abschnitte').click()
      await page.getByRole('dialog').getByRole('link', { name: 'Fotoalbum' }).click()
      await expect(page).toHaveURL('/entwurf/' + id + '#einblicke')
      await expect(page.locator('#gallery-title')).toBeInViewport()
    },
  )
}

test('Auf die Collage folgt erst Über mich und dann Meine Angebote', async ({ page }) => {
  for (const path of ['/', '/entwurf/2']) {
    await page.goto(path)
    await expect(page.locator('#landschaft, .picnic, [data-landscape]')).toHaveCount(0)
    const offer = page.locator('#hero.panorama-hero + #about + #angebot')
    await expect(offer.getByRole('heading', { name: 'Meine Angebote', exact: true })).toBeVisible()
    await expect(offer.getByRole('link')).toHaveCount(2)
  }
})

test('das Panorama füllt die komplette Breite und behält die Originalproportionen', async ({
  page,
}) => {
  const requests: string[] = []
  page.on('request', request => {
    const url = new URL(request.url())
    const src = url.searchParams.get('url') ?? url.pathname
    if (src.includes('panorama.')) requests.push(src)
  })
  await page.goto('/')
  const picture = page.locator('#hero .panorama-photo')
  const photos = picture.locator('img')
  await expect(photos).toHaveCount(1)
  expect(requests).toHaveLength(1)
  await expect(photos.first()).toHaveAttribute('src', /panorama\./)
  for (const [width, height] of [
    [320, 568],
    [360, 640],
    [390, 844],
    [768, 1024],
    [1024, 768],
    [1280, 720],
    [1440, 900],
    [2560, 1080],
    [1440, 600],
    [800, 360],
    [568, 320],
    [844, 390],
  ]) {
    await page.setViewportSize({ width, height })
    await page.evaluate(
      () =>
        new Promise<void>(resolve =>
          requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
        ),
    )
    await expect(picture).toBeInViewport()
    const suffix = page.locator('#hero-heading span').last()
    expect(
      await suffix.evaluate(
        element => element.clientHeight / parseFloat(getComputedStyle(element).lineHeight),
      ),
    ).toBeLessThan(1.1)
    const photo = await photos.boundingBox()
    expect(photo!.width / photo!.height).toBeCloseTo(3276 / 2613, 2)
    expect(photo!.x).toBe(0)
    expect(photo!.width).toBeCloseTo(width, 1)
    const hero = await page.locator('#hero').evaluate(el => el.getBoundingClientRect().bottom)
    const frame = await picture.boundingBox()
    expect(frame!.y + frame!.height).toBeLessThanOrEqual(hero + 1)
    // Sample just below the lowest chins in the source image, including the two dachshunds.
    const clear = await picture.locator('.section-wave path').evaluate((path: SVGPathElement) => {
      const image = path.closest('.panorama-photo')!.querySelector('img')!.getBoundingClientRect()
      const toPath = path.getScreenCTM()!.inverse()
      return [
        [0.18, 0.94],
        [0.46, 0.9],
        [0.64, 0.92],
        [0.81, 0.94],
        [0.94, 0.92],
      ].every(([x, y]) => {
        const chin = new DOMPoint(image.x + x * image.width, image.y + y * image.height)
        return !path.isPointInFill(chin.matrixTransform(toPath))
      })
    })
    expect(clear, 'Freie Schnauzen bei ' + width + 'px').toBe(true)
    if (height >= 568) await expect(page.locator('.panorama-links')).toBeInViewport({ ratio: 1 })
    const about = await page.locator('#about').evaluate(el => el.getBoundingClientRect().top)
    expect(Math.abs(about - hero), 'Übergang zu Über mich bei ' + width + 'px').toBeLessThan(2)
  }
})

test('die Startseite liefert das statische Panorama ohne JavaScript oder Videosteuerung', async ({
  browser,
  baseURL,
}) => {
  const page = await browser.newPage({ baseURL, javaScriptEnabled: false })
  try {
    await page.goto('/')
    await expect(
      page.locator('#hero button, #hero video, #hero dialog, #hero [data-plane]'),
    ).toHaveCount(0)
    await expect(page.locator('#hero-heading')).toBeVisible()
    const picture = page.locator('#hero').getByRole('img', { name: /Michelle.*Collage/ })
    await expect(picture).toBeInViewport()
    await expect(picture).toHaveAttribute('alt', /Michelle.*Collage/)
    await expect(page.locator('.panorama-photo > .section-wave')).toBeVisible()
    for (const image of await picture.all()) {
      await expect(image).toHaveAttribute('fetchpriority', 'high')
      await expect(image).toHaveAttribute('sizes', /min-resolution: 3dppx.*100vw$/)
      // The fullscreen placeholder must not rasterize a viewport-sized SVG blur.
      await expect(image).toHaveAttribute('style', /data:image\/(webp|jpeg|avif|png);base64,/)
      await expect(image).toHaveJSProperty('complete', true)
      expect(await image.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0)
    }
  } finally {
    await page.close()
  }
})

test('das Foto bleibt bei Mausbewegungen still und lädt weder Film noch Zeichnung', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'no-preference', colorScheme: 'dark' })
  const media: string[] = []
  page.on('request', req => {
    if (
      /rudel\.webp|\.mp4|wald\.webp/.test(req.url()) &&
      decodeURIComponent(req.url()).includes('/album/')
    )
      media.push(req.url())
  })
  await page.goto('/')
  await expect(page.locator('html')).toHaveClass(/dark/)
  await expect(page.getByRole('button', { name: 'Theme wechseln' })).toBeEnabled()
  const picture = page.locator('#hero .panorama-photo')
  const box = await picture.boundingBox()
  if (!box) throw Error('Panorama fehlt')
  for (const f of [0.05, 0.5, 0.95]) {
    await page.mouse.move(box.x + box.width * f, box.y + box.height * f)
    expect(await picture.boundingBox()).toEqual(box)
    expect(await picture.evaluate(el => el.getAnimations({ subtree: true }).length)).toBe(0)
  }
  expect(media).toEqual([])
})
