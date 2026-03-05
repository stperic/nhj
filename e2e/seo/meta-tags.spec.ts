import { test, expect } from '@playwright/test'

const PAGES = [
  { path: '/fr', lang: 'fr' },
  { path: '/en', lang: 'en' },
  { path: '/fr/about', lang: 'fr' },
  { path: '/en/about', lang: 'en' },
  { path: '/fr/program', lang: 'fr' },
  { path: '/en/program', lang: 'en' },
]

for (const { path, lang } of PAGES) {
  test.describe(`${path}`, () => {
    test('has correct lang attribute', async ({ page }) => {
      await page.goto(path)
      const htmlLang = await page.locator('html').getAttribute('lang')
      expect(htmlLang).toBe(lang)
    })

    test('has OG title and description', async ({ page }) => {
      await page.goto(path)
      const ogTitle = await page.locator('meta[property="og:title"]').getAttribute('content')
      const ogDesc = await page.locator('meta[property="og:description"]').getAttribute('content')
      expect(ogTitle).toBeTruthy()
      expect(ogDesc).toBeTruthy()
    })

    test('has OG locale', async ({ page }) => {
      await page.goto(path)
      const ogLocale = await page.locator('meta[property="og:locale"]').getAttribute('content')
      expect(ogLocale).toMatch(/^(fr_CA|en_CA)$/)
    })

    test('has OG image', async ({ page }) => {
      await page.goto(path)
      const ogImage = await page.locator('meta[property="og:image"]').getAttribute('content')
      expect(ogImage).toBeTruthy()
      expect(ogImage).toContain('http')
    })
  })
}
