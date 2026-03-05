import { test, expect } from '@playwright/test'

test.describe('robots.txt', () => {
  test('is accessible and contains expected directives', async ({ request }) => {
    const res = await request.get('/robots.txt')
    expect(res.status()).toBe(200)

    const body = await res.text()
    expect(body).toContain('User-Agent: *')
    expect(body).toContain('Allow: /')
    expect(body).toContain('Disallow: /studio')
    expect(body).toContain('Disallow: /api/')
    expect(body).toContain('Sitemap:')
  })
})
