import type { BrowserContext, Page } from '@playwright/test'
import { request as httpRequest } from 'node:http'

import { deleteDocument } from './support/admin'
import { assertAuthState } from './support/environment'
import {
  assertAuthenticatedAdmin,
  BASE_URL,
  expect,
  restrictContextToLocalhost,
  test,
} from './fixtures'

const runId = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
const prefix = `QA E2E Phase06 ${runId}`
const email = `qa-phase06-${runId}@codedway.example`

async function anonymousContext(browserContext: BrowserContext) {
  const browser = browserContext.browser()
  if (!browser) throw new Error('Playwright browser is unavailable.')
  const context = await browser.newContext({
    baseURL: BASE_URL,
    serviceWorkers: 'block',
    storageState: { cookies: [], origins: [] },
  })
  await restrictContextToLocalhost(context)
  return context
}

async function findInquiries(page: Page) {
  const result = await page.evaluate(async (targetEmail) => {
    const query = new URLSearchParams({ limit: '20', 'where[email][equals]': targetEmail })
    const response = await fetch(`/api/inquiries?${query}`)
    return { body: await response.text(), status: response.status }
  }, email)
  if (result.status < 200 || result.status >= 300) {
    throw new Error(`Authenticated Inquiry lookup failed with ${result.status}: ${result.body.slice(0, 500)}`)
  }
  return (JSON.parse(result.body) as { docs: Array<Record<string, unknown> & { id: number | string; name: string }> }).docs
}

async function cleanupInquiries(page: Page) {
  for (const inquiry of await findInquiries(page)) {
    if (!inquiry.name.startsWith(prefix)) throw new Error('Refusing to delete a non-QA inquiry.')
    const status = await page.evaluate(async (id) => {
      const response = await fetch(`/api/inquiries/${id}`, { method: 'DELETE' })
      return response.status
    }, inquiry.id)
    expect(status).toBeGreaterThanOrEqual(200)
    expect(status).toBeLessThan(300)
  }
}

function inquiryData(suffix = 'Primary') {
  return {
    company: 'Codedway QA',
    consent: true,
    email,
    message: `${prefix} disposable Development inquiry ${suffix}.`,
    name: `${prefix} ${suffix}`,
    phone: '+92 300 0000000',
    topic: 'new-product',
    website: '',
  }
}

async function postChunkedContact(body: string) {
  return new Promise<number>((resolve, reject) => {
    const request = httpRequest(`${BASE_URL}/api/contact`, {
      headers: {
        'Content-Type': 'application/json',
        Origin: BASE_URL,
        'Sec-Fetch-Site': 'same-origin',
        'Transfer-Encoding': 'chunked',
      },
      method: 'POST',
    }, (response) => {
      response.resume()
      response.once('end', () => resolve(response.statusCode ?? 0))
    })
    request.once('error', reject)
    const midpoint = Math.floor(body.length / 2)
    request.write(body.slice(0, midpoint))
    request.end(body.slice(midpoint))
  })
}

test.setTimeout(5 * 60_000)

test('Phase 06 V1 routes, inquiries, metadata, accessibility, and security headers', async ({ context, page }) => {
  assertAuthState()
  await assertAuthenticatedAdmin(page)
  const anonymous = await anonymousContext(context)

  try {
    await test.step('verify static V1 routes, metadata, error behavior, and headers', async () => {
      for (const path of ['/about', '/contact', '/privacy', '/terms']) {
        const response = await anonymous.request.get(path)
        expect(response.ok()).toBe(true)
        const html = await response.text()
        expect(html).toContain('<h1')
        expect(html).toContain(`href="${BASE_URL}${path}"`)
        expect(response.headers()['x-content-type-options']).toBe('nosniff')
        expect(response.headers()['x-frame-options']).toBe('DENY')
      }

      const privacy = await anonymous.request.get('/privacy')
      expect(await privacy.text()).toContain('noindex')
      for (const path of ['/work', '/careers']) {
        const emptyListing = await anonymous.request.get(path)
        expect(emptyListing.ok()).toBe(true)
        expect(await emptyListing.text()).toContain('noindex')
      }
      expect((await anonymous.request.get('/insights?page=999')).status()).toBe(404)

      const home = await anonymous.request.get('/')
      const homeHtml = await home.text()
      expect(homeHtml).not.toContain('"email":"hello@codedway.com"')
      const sitemap = await (await anonymous.request.get('/sitemap.xml')).text()
      expect(sitemap).toContain(`${BASE_URL}/about`)
      expect(sitemap).toContain(`${BASE_URL}/contact`)
      expect(sitemap).not.toContain(`${BASE_URL}/privacy`)
      expect(sitemap).not.toContain(`${BASE_URL}/terms`)

      const missing = await anonymous.request.get('/services/qa-e2e-missing-service')
      expect(missing.status()).toBe(404)
      const missingHtml = await missing.text()
      expect(missingHtml).toContain('noindex')
      await page.goto('/services/qa-e2e-missing-service')
      await expect(page.locator('link[rel="canonical"]')).toHaveCount(0)

      await page.goto('/about')
      await page.keyboard.press('Tab')
      await expect(page.getByRole('link', { name: 'Skip to main content' })).toBeFocused()
      await page.keyboard.press('Enter')
      await expect(page.locator('#main-content')).toBeFocused()
    })

    await test.step('enforce anonymous Inquiry access and contact validation', async () => {
      expect((await anonymous.request.get('/api/inquiries')).status()).toBe(403)
      expect((await anonymous.request.post('/api/inquiries', { data: {} })).status()).toBe(403)
      expect((await anonymous.request.post('/api/contact', {
        data: inquiryData(),
        headers: { Origin: 'https://example.com' },
      })).status()).toBe(403)

      const invalid = await anonymous.request.post('/api/contact', {
        data: {},
        headers: { Origin: BASE_URL },
      })
      expect(invalid.status()).toBe(400)
      expect((await invalid.json()).fieldErrors).toMatchObject({
        consent: expect.any(String),
        email: expect.any(String),
        message: expect.any(String),
        name: expect.any(String),
        topic: expect.any(String),
      })

      const spam = await anonymous.request.post('/api/contact', {
        data: { ...inquiryData('Spam'), website: 'bot.example' },
        headers: { Origin: BASE_URL },
      })
      expect(spam.status()).toBe(200)
      expect(await findInquiries(page)).toHaveLength(0)

      const oversizedChunked = JSON.stringify({ ...inquiryData('Chunked'), extra: 'x'.repeat(33 * 1024) })
      expect(await postChunkedContact(oversizedChunked)).toBe(413)
      expect(await findInquiries(page)).toHaveLength(0)
    })

    await test.step('submit an accessible contact inquiry and manage it in Payload', async () => {
      const formPage = await anonymous.newPage()
      await formPage.goto('/contact')
      await formPage.getByRole('button', { name: 'Send inquiry' }).click()
      await expect(formPage.getByText('Enter your name.')).toBeVisible()
      await expect(formPage.getByLabel('Name')).toHaveAttribute('aria-describedby', 'contact-name-error')

      await formPage.getByLabel('Name').fill(`${prefix} Primary`)
      await formPage.getByLabel('Email address').fill(email)
      await formPage.getByLabel(/Company/).fill('Codedway QA')
      await formPage.getByLabel(/Phone/).fill('+92 300 0000000')
      await formPage.getByLabel('What would you like to discuss?').selectOption('new-product')
      await formPage.getByLabel('How can we help?').fill(`${prefix} disposable Development inquiry Primary.`)
      await formPage.getByLabel(/I agree that Codedway/).check()
      await formPage.getByRole('button', { name: 'Send inquiry' }).click()
      await expect(formPage.getByText(/inquiry has been received/)).toBeVisible()
      await expect(formPage.getByRole('button', { name: 'Inquiry sent' })).toBeDisabled()
      await formPage.close()

      const [inquiry] = await findInquiries(page)
      expect(inquiry).toMatchObject({
        company: 'Codedway QA',
        email,
        name: `${prefix} Primary`,
        privacyConsent: true,
        status: 'new',
        topic: 'new-product',
      })
      expect(inquiry).not.toHaveProperty('ip')

      await page.goto(`/admin/collections/inquiries/${inquiry.id}`)
      await expect(page.locator('#field-name')).toHaveValue(`${prefix} Primary`)
      const status = page.locator('#field-status').getByRole('combobox')
      await status.click()
      await status.fill('In progress')
      await page.getByRole('option', { name: 'In progress', exact: true }).click()
      const update = page.waitForResponse((response) =>
        response.request().method() === 'PATCH' && new URL(response.url()).pathname === `/api/inquiries/${inquiry.id}`,
      )
      await page.locator('#action-save').click()
      expect((await update).ok()).toBe(true)

      await deleteDocument(page)
      expect(await findInquiries(page)).toHaveLength(0)
    })

    await test.step('rate limit valid inquiry submissions without leaking personal data', async () => {
      let limited = false
      for (let attempt = 0; attempt < 7; attempt += 1) {
        const response = await anonymous.request.post('/api/contact', {
          data: inquiryData(`Rate ${attempt}`),
          headers: { Origin: BASE_URL },
        })
        if (response.status() === 429) {
          expect(response.headers()['retry-after']).toBeTruthy()
          limited = true
          break
        }
        expect(response.status()).toBe(201)
      }
      expect(limited).toBe(true)
    })
  } finally {
    await cleanupInquiries(page)
    await anonymous.close()
  }
})
