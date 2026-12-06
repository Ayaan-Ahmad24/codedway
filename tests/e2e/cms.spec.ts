import type { APIRequestContext, BrowserContext } from '@playwright/test'

import { expect, test, BASE_URL, restrictContextToLocalhost, assertAuthenticatedAdmin } from './fixtures'
import {
  approveProject,
  approveTestimonial,
  deleteDocument,
  expectPublishError,
  expectUnpublishError,
  fillProject,
  fillService,
  fillTestimonial,
  publish,
  saveDraft,
  unpublish,
} from './support/admin'
import { assertAuthState } from './support/environment'

const runId = `${Date.now().toString(36)}-${process.pid}`
const prefix = `QA E2E ${runId}`
const service = {
  capability: `${prefix} capability`,
  category: 'Product engineering',
  deliverable: `${prefix} deliverable`,
  description: `${prefix} service description for browser verification.`,
  name: `${prefix} Service`,
  slug: `qa-e2e-${runId}-service`,
  summary: `${prefix} service summary.`,
}
const draftService = {
  ...service,
  name: `${prefix} Draft Service`,
  slug: `qa-e2e-${runId}-draft-service`,
}
const project = {
  description: `${prefix} project description for browser verification.`,
  scope: `${prefix} project scope`,
  serviceName: draftService.name,
  slug: `qa-e2e-${runId}-project`,
  summary: `${prefix} project summary.`,
  title: `${prefix} Project`,
}
const testimonial = {
  clientName: `${prefix} Person`,
  company: `${prefix} Company`,
  projectTitle: project.title,
  quote: `${prefix} approved disposable testimonial quote.`,
  role: 'QA reviewer',
}

type CreatedRecord = { collection: 'services' | 'projects' | 'testimonials'; id: string; title: string }
const created: CreatedRecord[] = []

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

async function expectAnonymousCount(
  api: APIRequestContext,
  collection: CreatedRecord['collection'],
  field: string,
  value: string,
  expected: number,
) {
  await expect
    .poll(async () => {
      const response = await api.get(`/api/${collection}`, {
        params: { draft: 'true', limit: '10', [`where[${field}][equals]`]: value },
      })
      expect(response.ok()).toBe(true)
      return (await response.json()).totalDocs as number
    })
    .toBe(expected)
}

async function expectEventuallyContains(api: APIRequestContext, path: string, value: string, present: boolean) {
  await expect
    .poll(async () => {
      const response = await api.get(path)
      if (!response.ok()) return false
      const text = await response.text()
      return text.includes(value)
    })
    .toBe(present)
}

async function cleanupRecord(api: APIRequestContext, record: CreatedRecord) {
  const path = `/api/${record.collection}/${record.id}?draft=true`
  const response = await api.get(path)
  if (response.status() === 404) return
  expect(response.ok()).toBe(true)
  const document = await response.json()
  const actualTitle = document.name || document.title || document.clientName
  if (actualTitle !== record.title || !actualTitle.startsWith(prefix)) {
    throw new Error(`Refusing to clean up a non-QA ${record.collection} record.`)
  }
  const deletion = await api.delete(path, {
    headers: { Origin: BASE_URL },
  })
  expect(deletion.ok()).toBe(true)
  await expect
    .poll(async () => (await api.get(path)).status())
    .toBe(404)
}

test.setTimeout(8 * 60_000)

test('Payload CMS authenticated lifecycle and public revalidation', async ({ context, page }) => {
  assertAuthState()
  const cleanup = context.request
  let anonymous: BrowserContext | undefined

  try {
    await test.step('confirm stored authentication and anonymous protection', async () => {
      await assertAuthenticatedAdmin(page)
      anonymous = await anonymousContext(context)
      const anonymousPage = await anonymous.newPage()
      await anonymousPage.goto('/admin/collections/services')
      await expect(anonymousPage).toHaveURL(/\/admin\/login/)
      await expect(anonymousPage.getByLabel('Email')).toBeVisible()
      await expect(anonymousPage.getByLabel('Password')).toBeVisible()
      expect((await anonymous.request.post('/api/services', { data: {} })).status()).toBe(403)
      expect((await anonymous.request.get('/api/services/versions')).status()).toBe(403)
    })

    await test.step('validate, draft, publish, edit, and duplicate-check a Service', async () => {
      await page.goto('/admin/collections/services/create')
      const validationResponse = page.waitForResponse(
        (response) => response.request().method() === 'POST' && new URL(response.url()).pathname === '/api/services',
      )
      await page.locator('#action-save').click()
      const invalidSubmission = await validationResponse
      expect(invalidSubmission.status()).toBe(400)
      expect(JSON.stringify(await invalidSubmission.json())).toContain('The following fields are invalid:')

      await fillService(page, service)
      const serviceID = await saveDraft(page)
      created.push({ collection: 'services', id: serviceID, title: service.name })
      await expectAnonymousCount(anonymous!.request, 'services', 'slug', service.slug, 0)
      expect((await anonymous!.request.get(`/services/${service.slug}`)).status()).toBe(404)

      await publish(page)
      await expectAnonymousCount(anonymous!.request, 'services', 'slug', service.slug, 1)
      const publicPage = await anonymous!.newPage()
      await publicPage.goto(`/services/${service.slug}`)
      await expect(publicPage.getByRole('heading', { level: 1, name: service.name })).toBeVisible()
      await expectEventuallyContains(anonymous!.request, '/', service.name, true)
      await publicPage.goto('/')
      await publicPage.getByRole('button', { name: 'Services' }).click()
      await expect(publicPage.getByRole('link', { name: new RegExp(service.name) })).toBeVisible()
      await expectEventuallyContains(anonymous!.request, '/sitemap.xml', `/services/${service.slug}`, true)

      const editedSummary = `${service.summary} Edited.`
      await page.locator('#field-summary').fill(editedSummary)
      await publish(page)
      await publicPage.goto(`/services/${service.slug}`)
      await expect(publicPage.getByRole('main').getByText(editedSummary, { exact: true })).toBeVisible()

      const duplicate = await context.newPage()
      await duplicate.goto('/admin/collections/services/create')
      await fillService(duplicate, { ...service, name: `${prefix} Duplicate` })
      await expectPublishError(duplicate, 'invalid: slug')
      await duplicate.close()
      await publicPage.close()

      await page.goto('/admin/collections/services/create')
      await fillService(page, draftService)
      const draftServiceID = await saveDraft(page)
      created.push({ collection: 'services', id: draftServiceID, title: draftService.name })
    })

    await test.step('draft, relate, safeguard, publish, and render a Project', async () => {
      await page.goto('/admin/collections/projects/create')
      await fillProject(page, project)
      const projectID = await saveDraft(page)
      created.push({ collection: 'projects', id: projectID, title: project.title })
      await expectAnonymousCount(anonymous!.request, 'projects', 'slug', project.slug, 0)
      expect((await anonymous!.request.get(`/work/${project.slug}`)).status()).toBe(404)

      await expectPublishError(page, 'Case studies require explicit publication approval.')
      await approveProject(page)
      await expectPublishError(page, 'Every related service must be published before the case study.')
      const publishedService = created.find((item) => item.collection === 'services' && item.title === service.name)!
      const updateRelationStatus = await page.evaluate(async ({ id, relatedServiceID }) => {
        const response = await fetch(`/api/projects/${id}?draft=true`, {
          body: JSON.stringify({ relatedServices: [relatedServiceID] }),
          headers: { 'Content-Type': 'application/json' },
          method: 'PATCH',
        })
        return response.status
      }, { id: projectID, relatedServiceID: publishedService.id })
      expect(updateRelationStatus).toBeGreaterThanOrEqual(200)
      expect(updateRelationStatus).toBeLessThan(300)
      await page.reload()
      await approveProject(page)
      await publish(page)
      await expectAnonymousCount(anonymous!.request, 'projects', 'slug', project.slug, 1)
      const publicPage = await anonymous!.newPage()
      await publicPage.goto(`/work/${project.slug}`)
      await expect(publicPage.getByRole('heading', { level: 1, name: project.title })).toBeVisible()
      await publicPage.goto('/')
      await expect(publicPage.getByRole('link', { name: 'Work', exact: true })).toBeVisible()
      await expectEventuallyContains(anonymous!.request, '/sitemap.xml', `/work/${project.slug}`, true)
      await publicPage.close()

      await page.goto(`/admin/collections/services/${publishedService.id}`)
      await expectUnpublishError(page, 'A service referenced by a published case study cannot be unpublished or deleted.')
    })

    await test.step('draft, safeguard, publish, and expose an approved Testimonial', async () => {
      await page.goto('/admin/collections/testimonials/create')
      await fillTestimonial(page, testimonial)
      const testimonialID = await saveDraft(page)
      created.push({ collection: 'testimonials', id: testimonialID, title: testimonial.clientName })
      await expectAnonymousCount(anonymous!.request, 'testimonials', 'clientName', testimonial.clientName, 0)

      await expectPublishError(page, 'Testimonials require explicit client publication approval.')
      await approveTestimonial(page)
      await publish(page)
      await expectAnonymousCount(anonymous!.request, 'testimonials', 'clientName', testimonial.clientName, 1)
      await expectEventuallyContains(anonymous!.request, '/', testimonial.quote, true)
      const publicPage = await anonymous!.newPage()
      await publicPage.goto('/')
      await expect(publicPage.getByText(testimonial.quote, { exact: false })).toBeVisible()
      await publicPage.close()
    })

    await test.step('unpublish, revalidate, and delete every disposable record', async () => {
      await page.goto(`/admin/collections/testimonials/${created.find((item) => item.collection === 'testimonials')!.id}`)
      await unpublish(page)
      await expectAnonymousCount(anonymous!.request, 'testimonials', 'clientName', testimonial.clientName, 0)
      await deleteDocument(page)

      await page.goto(`/admin/collections/projects/${created.find((item) => item.collection === 'projects')!.id}`)
      await unpublish(page)
      await expectAnonymousCount(anonymous!.request, 'projects', 'slug', project.slug, 0)
      expect((await anonymous!.request.get(`/work/${project.slug}`)).status()).toBe(404)
      await expectEventuallyContains(anonymous!.request, '/sitemap.xml', `/work/${project.slug}`, false)
      const navigationPage = await anonymous!.newPage()
      await navigationPage.goto('/')
      await expect(navigationPage.getByRole('link', { name: 'Work', exact: true })).toHaveCount(0)
      await navigationPage.close()
      await deleteDocument(page)

      await page.goto(`/admin/collections/services/${created.find((item) => item.collection === 'services')!.id}`)
      await unpublish(page)
      await expectAnonymousCount(anonymous!.request, 'services', 'slug', service.slug, 0)
      expect((await anonymous!.request.get(`/services/${service.slug}`)).status()).toBe(404)
      await expectEventuallyContains(anonymous!.request, '/sitemap.xml', `/services/${service.slug}`, false)
      await deleteDocument(page)

      const draftServiceRecord = created.find(
        (item) => item.collection === 'services' && item.title === draftService.name,
      )!
      await page.goto(`/admin/collections/services/${draftServiceRecord.id}`)
      await deleteDocument(page)
    })

  } finally {
    for (const record of [...created].reverse()) await cleanupRecord(cleanup, record)
    await anonymous?.close()
  }
})

test('public theme, responsive navigation, metadata, and admin layout remain usable', async ({ page }) => {
  await page.setViewportSize({ height: 900, width: 1440 })
  await page.goto('/')
  await expect(page).toHaveTitle(/Codedway/)
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /^http:\/\/localhost:3000\/?$/)
  expect(await page.locator('script[type="application/ld+json"]').textContent()).toContain('Organization')

  const desktopTheme = page.locator('select[aria-label="Color theme"]:visible')
  await desktopTheme.selectOption('dark')
  await expect(page.locator('html')).toHaveClass(/dark/)
  await expect(page.locator('meta[name="theme-color"]').first()).toHaveAttribute('content', '#15191B')
  await page.goto('/services')
  expect(await page.evaluate(() => localStorage.getItem('codedway-theme'))).toBe('dark')

  await page.setViewportSize({ height: 844, width: 390 })
  await page.goto('/')
  await page.getByRole('button', { name: 'Open navigation' }).click()
  await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).toBeVisible()
  const mobileTheme = page.locator('select[aria-label="Color theme"]:visible')
  await mobileTheme.selectOption('light')
  await expect(page.locator('html')).not.toHaveClass(/dark/)
  await mobileTheme.selectOption('system')
  expect(await page.evaluate(() => localStorage.getItem('codedway-theme'))).toBe('system')
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)

  await page.getByRole('button', { name: 'Close navigation' }).click()
  await page.goto('/admin', { waitUntil: 'domcontentloaded' })
  await expect(page.getByRole('link', { name: 'Services' }).first()).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
})

