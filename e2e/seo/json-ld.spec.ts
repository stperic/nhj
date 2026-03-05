import { test, expect } from '@playwright/test'

for (const locale of ['fr', 'en'] as const) {
  test.describe(`JSON-LD on /${locale}`, () => {
    test('contains MusicFestival schema', async ({ page }) => {
      await page.goto(`/${locale}`)
      const scripts = await page.locator('script[type="application/ld+json"]').allTextContents()
      const jsonLds = scripts.map((s) => JSON.parse(s))
      const festival = jsonLds.find((ld) => ld['@type'] === 'MusicFestival')

      expect(festival).toBeDefined()
      expect(festival['@context']).toBe('https://schema.org')
      expect(festival.location).toBeDefined()
    })

    test('contains Organization schema', async ({ page }) => {
      await page.goto(`/${locale}`)
      const scripts = await page.locator('script[type="application/ld+json"]').allTextContents()
      const jsonLds = scripts.map((s) => JSON.parse(s))
      const org = jsonLds.find((ld) => ld['@type'] === 'Organization')

      expect(org).toBeDefined()
      expect(org.logo).toBeTruthy()
    })
  })
}
