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
      'Professionelle Hundebetreuung und Maulkorbberatung in Gevelsberg',
    )
    await expect(page.locator('#hero a[href="#angebot"]')).toHaveText('Mein Angebot')
    await expect(page.locator('header a[href$="#angebot"]')).toHaveAttribute(
      'href',
      '/entwurf/' + id + '#angebot',
    )
    if (id === '2') {
      await expect(page.locator('#hero .panorama-photo img')).toHaveCount(2)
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
  test(name + ' zeigt Ort und Überschrift vor dem Scrollen', async ({ page }) => {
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
        page.getByText('Professionelle Hundebetreuung und Maulkorbberatung in Gevelsberg', {
          exact: true,
        }),
      ).toBeInViewport({ ratio: 1 })
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
    }
    await page.setViewportSize({ width: 390, height: 844 })
    await page.getByRole('button', { name: 'Mobiles Menü öffnen' }).click()
    await page.getByRole('dialog').getByRole('link', { name: 'Einblicke' }).click()
    await expect(page).toHaveURL('/entwurf/' + id + '#einblicke')
    await expect(page.locator('#gallery-title')).toBeInViewport()
  })
}

test('Auf das Panorama folgen Michelle, die beiden Angebote und das Fotoalbum', async ({
  page,
}) => {
  for (const path of ['/', '/entwurf/2']) {
    await page.goto(path)
    await expect(page.locator('#landschaft, .picnic, [data-landscape]')).toHaveCount(0)
    await expect(page.locator('#hero.panorama-hero + #about')).toBeVisible()
    const offer = page.locator('#about + #angebot')
    await expect(offer.getByRole('heading', { name: 'Meine Angebote', exact: true })).toBeVisible()
    await expect(offer.getByRole('link')).toHaveCount(2)
    await expect(page.locator('#angebot + #einblicke + #stimmen + #faq + #kontakt')).toBeVisible()
  }
})

test('das Panorama füllt die komplette Breite und behält die Originalproportionen', async ({
  page,
}) => {
  const requests: string[] = []
  page.on('request', request => {
    const url = new URL(request.url())
    const src = url.searchParams.get('url') ?? url.pathname
    if (src === '/album/links.jpeg' || src === '/album/rechts.jpeg') requests.push(src)
  })
  await page.goto('/')
  const picture = page.locator('#hero .panorama-photo')
  const photos = picture.locator('img')
  await expect(photos).toHaveCount(2)
  expect(requests.toSorted()).toEqual(['/album/links.jpeg', '/album/rechts.jpeg'])
  await expect(photos.first()).toHaveAttribute('src', /links\.jpeg/)
  await expect(photos.last()).toHaveAttribute('src', /rechts\.jpeg/)
  for (const [width, height] of [
    [320, 568],
    [390, 844],
    [768, 1024],
    [851, 600],
    [852, 600],
    [1024, 1366],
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
    const [left, right] = await photos.evaluateAll(nodes =>
      nodes.map(el => {
        const rect = el.getBoundingClientRect()
        return {
          left: rect.left,
          top: rect.top,
          right: rect.right,
          bottom: rect.bottom,
          width: rect.width,
          height: rect.height,
        }
      }),
    )
    expect(left.width / left.height).toBeCloseTo(1638 / 2048, 2)
    expect(right.width / right.height).toBeCloseTo(1638 / 2048, 2)
    expect(left.right).toBeCloseTo(right.left, 1)
    expect(left.top).toBe(right.top)
    expect(right.right).toBeCloseTo(width, 1)
    expect(left.left).toBe(0)
    expect(left.width).toBeCloseTo(width / 2, 1)
    expect(right.width).toBeCloseTo(width / 2, 1)
    // A wide, uncut photograph can extend below the fold. The hero must include its last row.
    const hero = await page.locator('#hero').evaluate(el => el.getBoundingClientRect().bottom)
    const about = await page.locator('#about').evaluate(el => el.getBoundingClientRect().top)
    expect(Math.abs(about - hero), 'Übergang zu Über mich bei ' + width + 'px').toBeLessThan(3)
    const header = page.getByRole('banner')
    const headerBottom = await header.evaluate(el => el.getBoundingClientRect().bottom)
    expect(left.top).toBeCloseTo(headerBottom, 0)
    await expect(header).toHaveCSS(
      'background-color',
      await page.locator('body').evaluate(el => getComputedStyle(el).backgroundColor),
    )
    const title = await page.locator('#hero-heading').evaluate(el => el.getBoundingClientRect().top)
    if (width >= 852 && width >= height) {
      expect(title).toBeGreaterThan(left.top)
      expect(title).toBeLessThan(left.bottom)
    } else {
      expect(title).toBeGreaterThan(left.bottom)
    }
    expect(right.bottom).toBeLessThanOrEqual(hero + 0.1)
    expect(left.bottom).toBeCloseTo(right.bottom, 1)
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
    await expect(page.locator('#hero-heading')).toBeInViewport()
    const picture = page.locator('#hero').getByRole('img', { name: /Michelle.*Collage/ })
    await expect(picture).toBeInViewport()
    await expect(picture.locator('img')).toHaveCount(2)
    await expect(page.locator('#hero .panorama-edge')).toHaveCount(0)
    for (const image of await picture.locator('img').all()) {
      await expect(image).toHaveAttribute('fetchpriority', 'high')
      await expect(image).toHaveAttribute('sizes', '50vw')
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

test('Preistabelle und Rechner zeigen die gleiche Auswahl an Hunden', async ({ page }) => {
  await page.goto('/preise')
  const rates = page.locator('#preise-betreuung')
  const calculator = page.locator('#preisrechner')
  for (const count of [1, 3, 2, 1]) {
    const dogs = count === 1 ? '1 Hund' : count + ' Hunde'
    const name = dogs + ' auswählen'
    await rates.getByRole('button', { name }).click()
    await expect(rates.getByRole('button', { name })).toHaveAttribute('aria-pressed', 'true')
    await expect(
      rates.getByText(count === 1 ? 'Preis für 1 Hund' : 'Gesamtpreis für ' + dogs),
    ).toBeVisible()
    await expect(calculator.getByRole('button', { name })).toHaveAttribute('aria-pressed', 'true')
  }
  await calculator.getByRole('button', { name: '2 Hunde auswählen' }).click()
  await expect(rates.getByRole('button', { name: '2 Hunde auswählen' })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  await expect(rates.locator('data')).toHaveText(['60', '70', '25', '55', '65'])
})
