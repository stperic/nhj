import { test, expect } from '@playwright/test'

test('Sanity Studio loads', async ({ page }) => {
  await page.goto('/studio')
  // Studio renders a #sanity root element
  await expect(page.locator('#sanity')).toBeVisible({ timeout: 15_000 })
})
