import { chmod, mkdir, rename, rm } from 'node:fs/promises'
import { dirname } from 'node:path'

import { test, expect } from './fixtures'
import { AUTH_STATE_PATH } from './support/environment'

test.setTimeout(10 * 60_000)

test('capture a human-authenticated Payload admin session', async ({ context, page }) => {
  await page.goto('/admin')
  await page.waitForLoadState('domcontentloaded')
  await page.waitForTimeout(1_500)

  if (/\/admin\/login/.test(page.url())) {
    console.log('Payload login is ready. Complete sign-in in the Playwright window; input is not recorded.')
  }

  await page.waitForFunction(
    () =>
      window.location.pathname.startsWith('/admin') &&
      !window.location.pathname.startsWith('/admin/login') &&
      document.body.textContent?.includes('Services'),
    undefined,
    { timeout: 9 * 60_000 },
  )
  await expect(page.getByRole('link', { name: 'Services' }).first()).toBeVisible()

  await mkdir(dirname(AUTH_STATE_PATH), { recursive: true })
  const temporaryPath = `${AUTH_STATE_PATH}.tmp`
  await context.storageState({ path: temporaryPath })
  await rm(AUTH_STATE_PATH, { force: true })
  await rename(temporaryPath, AUTH_STATE_PATH)
  try {
    await chmod(AUTH_STATE_PATH, 0o600)
  } catch {
    // Windows may not apply POSIX mode bits; the ignored local directory remains the security boundary.
  }

  console.log('Authenticated Payload state saved locally. No credentials or tokens were printed.')
})
