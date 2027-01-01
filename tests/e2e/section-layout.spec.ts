import { expect, test } from './fixtures'

const paths = ['/', '/hundebetreuung', '/maulkorbberatung']
const screens = [
  { width: 320, height: 640 },
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1024, height: 768 },
  { width: 1366, height: 768 },
  { width: 1440, height: 900 },
  { width: 1920, height: 1080 },
]

for (const colorScheme of ['light', 'dark'] as const) {
  test(`Überschriften und Abstände folgen auf allen drei Seiten demselben Raster (${colorScheme})`, async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' })
    const patterns = new Map<number, unknown>()
    for (const path of paths) {
      await page.goto(path)
      const sections = page.locator('main > section:not(#hero)')
      await expect(sections.locator('.eyebrow')).toHaveCount(0)
      const fonts = await page.locator('main').evaluate(main => {
        const heading = getComputedStyle(main.querySelector('h1')!).fontFamily
        const body = getComputedStyle(main).fontFamily
        return {
          distinct: heading !== body,
          exceptions: Array.from(main.querySelectorAll('h2,h3,p,figcaption'))
            .filter(
              el => getComputedStyle(el).fontFamily !== (el.tagName === 'H2' ? heading : body),
            )
            .map(el => el.textContent?.slice(0, 40)),
        }
      })
      expect(fonts, path).toEqual({ distinct: true, exceptions: [] })
      await expect(sections).not.toHaveCount(0)
      for (const screen of screens) {
        await page.setViewportSize(screen)
        await page.evaluate(() => document.fonts.ready)
        const measurements = await sections.evaluateAll(nodes =>
          nodes.map(node => {
            const title = node.querySelector('h2')!
            const header = node.querySelector('.section-heading')!
            const body = node.querySelector('.section-body')!
            const style = getComputedStyle(title)
            return {
              id: node.id,
              overflow: title.scrollWidth - title.clientWidth,
              pattern: {
                align: style.textAlign,
                fontSize: style.fontSize,
                weight: style.fontWeight,
                lineHeight: style.lineHeight,
                inset: Math.round(
                  title.getBoundingClientRect().top - node.getBoundingClientRect().top,
                ),
                gap: Math.round(
                  body.getBoundingClientRect().top - header.getBoundingClientRect().bottom,
                ),
              },
            }
          }),
        )
        for (const { id, overflow, pattern } of measurements) {
          const info = path + '#' + id + ' bei ' + screen.width + 'px'
          expect(overflow, info).toBeLessThanOrEqual(1)
          expect(pattern.weight, info).toBe('650')
          if (id === 'about') {
            expect(pattern.align, info).toBe('left')
            expect(pattern.gap, info).toBe(20)
            const photo = await page.locator('#about img').first().boundingBox()
            const title = await page.locator('#about-title').boundingBox()
            if (screen.width >= 768) expect(title!.x, info).toBeGreaterThan(photo!.x + photo!.width)
            else expect(title!.y, info).toBeGreaterThan(photo!.y + photo!.height)
            continue
          }
          expect(pattern.align, info).toBe('center')
          expect(pattern.inset, info).toBeGreaterThanOrEqual(64)
          expect(pattern.gap, info).toBeGreaterThanOrEqual(40)
          if (!patterns.has(screen.width)) patterns.set(screen.width, pattern)
          expect(pattern, info).toEqual(patterns.get(screen.width))
        }
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(screen.width)
      }
    }
  })
}

test('Desktopfotos wachsen mit der Textspalte und bleiben auf großen Monitoren begrenzt', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  for (const path of paths) {
    await page.goto(path)
    const sizes = []
    for (const [width, height] of [
      [1366, 768],
      [1920, 1080],
      [2560, 1440],
    ]) {
      await page.setViewportSize({ width, height })
      await page.evaluate(() => document.fonts.ready)
      const artwork = page.locator(
        path === '/' ? '.section-profile > div:first-child' : '.service-intro figure',
      )
      const box = await artwork.boundingBox()
      if (!box) throw new Error('Das Bild fehlt auf ' + path)
      expect(box.height).toBeLessThan(height - 128)
      expect(box.width).toBeGreaterThan(width === 1366 ? 400 : 450)
      sizes.push(box.width)
      if (path === '/hundebetreuung') {
        const row = page.locator('#warum-ich .section-body > div').first()
        const frame = row.locator('.print')
        await expect(frame).toHaveCount(3)
        const ratio = await row.evaluate(el => el.clientWidth / el.parentElement!.clientWidth)
        expect(ratio).toBeGreaterThan(0.95)
        expect(await frame.first().evaluate(el => el.clientWidth)).toBeGreaterThan(340)
      }
    }
    expect(sizes[1]).toBeGreaterThan(sizes[0])
    expect(sizes[2]).toBeCloseTo(sizes[1], 0)
  }
})

test('Große Schrift lässt Platz für Fotos, Preise und Qualifikationen', async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 960 })
  for (const path of paths) {
    await page.goto(path)
    await page.addStyleTag({ content: 'html {font-size:200%}' })
    await page.evaluate(() => document.fonts.ready)
    const problems = await page.locator('main').evaluate(main => {
      const range = document.createRange()
      const errors = []
      for (const el of main.querySelectorAll('dt,dd,h3,h4,li p,summary')) {
        if (el.closest('[inert],dialog,.sr-only,[aria-hidden="true"]') || !el.clientWidth) continue
        range.selectNodeContents(el)
        if (
          [...range.getClientRects()].some(
            rect => rect.width > 2 && (rect.left < -1 || rect.right > innerWidth + 1),
          )
        ) {
          errors.push(el.textContent?.slice(0, 40))
        }
      }
      return errors
    })
    expect(problems, path).toEqual([])
    if (path !== '/') {
      const art = page.locator('.service-intro figure')
      const title = page.locator('.service-intro h1')
      expect((await art.boundingBox())!.y).toBeGreaterThan((await title.boundingBox())!.y)
    }
  }
})

test('Rechtstexte sind auch auf schmalen Handys lesbar und halten die Überschrift zusammen', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 640 })
  for (const path of ['/impressum', '/datenschutz', '/agb']) {
    await page.goto(path)
    await page.evaluate(() => document.fonts.ready)
    const heading = page.getByRole('heading', { level: 1 })
    const lines = await heading.evaluate(title => {
      const style = getComputedStyle(title)
      return Math.round(
        (title.clientHeight - parseFloat(style.paddingBottom)) / parseFloat(style.lineHeight),
      )
    })
    expect(lines, path).toBeLessThanOrEqual(path === '/agb' ? 3 : 1)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
  }
})
