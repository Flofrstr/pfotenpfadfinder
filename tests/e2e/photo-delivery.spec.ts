import { expect, test } from './fixtures'

// CI runs against the production build. Development uses Next's on-demand fallback.
for (const mobile of [true, false]) {
  test.describe(mobile ? 'Fotos auf dem Handy' : 'Fotos am Desktop', () => {
    test.use({
      viewport: mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 },
      deviceScaleFactor: mobile ? 2 : 1,
      reducedMotion: 'reduce',
    })
    test('Der Build liefert passende Vorschauen ohne doppelte Bildanfragen', async ({ page }) => {
      test.skip(!process.env.CI, 'Nur für den Produktionsbuild')
      const requests: string[] = []
      page.on('request', request => {
        if (request.resourceType() === 'image') requests.push(new URL(request.url()).pathname)
      })
      const verify = async (selector: string, count: number) => {
        const photos = page.locator(selector)
        await expect(photos).toHaveCount(count)
        await photos.first().scrollIntoViewIfNeeded()
        const urls = await photos.evaluateAll((images: HTMLImageElement[]) =>
          Promise.all(
            images.map(async img => {
              await img.decode()
              return new URL(img.currentSrc).pathname
            }),
          ),
        )
        for (const url of urls) expect(url).toMatch(/^\/bilder\/\d+-.+\.[a-f0-9]{12}\.avif$/)
        return urls
      }
      await page.goto('/')
      const panorama = await verify('.panorama-photo img', 1)
      for (const url of panorama) {
        expect(url).toContain(mobile ? '/828-' : '/1440-')
        expect(requests.filter(path => path === url)).toHaveLength(1)
      }
      await verify('#angebot img', 2)
      await verify('#album-photos img', 12)
      await page.goto('/hundebetreuung')
      await verify('button[aria-label^="Foto vergrößern"] img', 5)
      await verify('#warum-ich img', 3)
      const careFaq = await verify('#faq img', 1)
      await page.goto('/maulkorbberatung#messanleitung')
      await verify('#messanleitung button img', 1)
      await verify('#passform img', 1)
      const muzzleFaq = await verify('#faq img', 1)
      expect(muzzleFaq).not.toEqual(careFaq)
      expect(requests).not.toContain('/_next/image')
      expect(requests).not.toContain('/.netlify/images')
    })
  })
}
