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
