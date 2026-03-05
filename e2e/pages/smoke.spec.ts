import { test, expect } from '@playwright/test'

const ROUTES = ['/fr', '/en', '/fr/about', '/en/about', '/fr/program', '/en/program']

for (const route of ROUTES) {
  test(`${route} returns 200`, async ({ request }) => {
    const res = await request.get(route)
    expect(res.status()).toBe(200)
  })
}
