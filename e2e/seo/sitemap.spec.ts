import { test, expect } from '@playwright/test'

const ROUTES = ['', '/about', '/program']

test.describe('sitemap.xml', () => {
  test('is accessible and valid XML', async ({ request }) => {
    const res = await request.get('/sitemap.xml')
    expect(res.status()).toBe(200)
    expect(res.headers()['content-type']).toContain('xml')
  })

  test('contains all FR routes', async ({ request }) => {
    const body = await (await request.get('/sitemap.xml')).text()
    for (const route of ROUTES) {
      expect(body).toContain(`/fr${route}</loc>`)
    }
  })

  test('contains hreflang alternates for FR and EN', async ({ request }) => {
    const body = await (await request.get('/sitemap.xml')).text()
    for (const route of ROUTES) {
      expect(body).toContain(`hreflang="fr"`)
      expect(body).toContain(`hreflang="en"`)
      expect(body).toContain(`/en${route}`)
    }
  })
})
