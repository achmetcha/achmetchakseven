import { test, expect } from '@playwright/test'

const BASE_URL = 'http://localhost:3000'

test.describe('Blog', () => {
  test('blog index loads and shows posts', async ({ page }) => {
    await page.goto(`${BASE_URL}/blog`)
    await expect(page.locator('h1')).toContainText('Blog')

    // Check all 4 posts are linked
    await expect(page.locator('a[href="/blog/moschee-erp-update"]')).toBeVisible()
    await expect(page.locator('a[href="/blog/mini-moschee-erp"]')).toBeVisible()
    await expect(page.locator('a[href="/blog/SQL_Workshop"]')).toBeVisible()
    await expect(page.locator('a[href="/blog/digit-recognition"]')).toBeVisible()
  })

  test('each blog post loads with correct title', async ({ page }) => {
    const posts = [
      { slug: 'moschee-erp-update', title: 'Moschee-ERP Update' },
      { slug: 'mini-moschee-erp', title: 'Projektvorstellung: Ein Mini-ERP' },
      { slug: 'SQL_Workshop', title: 'SQL-Bootcamp' },
      { slug: 'digit-recognition', title: 'KI im Browser' },
    ]

    for (const post of posts) {
      await page.goto(`${BASE_URL}/blog/${post.slug}`)
      await expect(page.locator('h1')).toContainText(post.title)
    }
  })
})