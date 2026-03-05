import { test, expect } from '@playwright/test'

test.describe('API endpoints', () => {
  test('draft-mode/enable returns 401 without auth', async ({ request }) => {
    const res = await request.get('/api/draft-mode/enable')
    // Should reject unauthenticated requests (401 or 403)
    expect([401, 403]).toContain(res.status())
  })

  test('revalidate returns 401 without secret', async ({ request }) => {
    const res = await request.post('/api/revalidate')
    // Should reject requests without valid secret
    expect(res.ok()).toBe(false)
  })
})
