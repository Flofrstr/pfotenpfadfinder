import { test as base } from '@playwright/test'

export { expect, type Locator, type Page } from '@playwright/test'

// Exercise the rest of the site in a returning visitor's session.
// The first visit is covered separately in availability.spec.ts.
export const test = base.extend({
  page: async ({ page }, use) => {
    await page.addInitScript(() => sessionStorage.setItem('care-availability-seen', '1'))
    await use(page)
  },
})
