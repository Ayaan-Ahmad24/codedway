import { test as base, expect, type BrowserContext, type Page } from '@playwright/test'

import { BASE_URL, isAllowedBrowserURL } from './support/environment'

export async function restrictContextToLocalhost(context: BrowserContext) {
  await context.route('**/*', async (route) => {
    if (!isAllowedBrowserURL(route.request().url())) {
      await route.abort('blockedbyclient')
      return
    }
    await route.continue()
  })
}

export async function assertAuthenticatedAdmin(page: Page) {
  await page.goto('/admin')
  await page.waitForLoadState('domcontentloaded')
  await page.waitForTimeout(1_500)
  if (/\/admin\/login/.test(page.url())) {
    throw new Error('Authenticated state is missing or expired. Run pnpm test:e2e:auth.')
  }
  await expect(page.getByRole('link', { name: 'Services' }).first()).toBeVisible()
}

export const test = base.extend({
  page: async ({ page }, run) => {
    await restrictContextToLocalhost(page.context())
    await run(page)
  },
})

export { expect, BASE_URL }
