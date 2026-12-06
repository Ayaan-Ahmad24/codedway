import type { APIRequestContext, BrowserContext, Page } from '@playwright/test'

import { expect, test, BASE_URL, restrictContextToLocalhost, assertAuthenticatedAdmin } from './fixtures'
import {
  currentDocumentId,
  deleteDocument,
  expectPublishError,
  publish,
  saveDraft,
  unpublish,
} from './support/admin'
import {
  confirmArticleMediaRights,
  fillArticle,
  fillArticleMedia,
  fillJob,
  setJobDeadline,
  setJobStatus,
  waitForRichTextEditor,
} from './support/phase05-admin'
import { assertAuthState } from './support/environment'

const runId = `${Date.now().toString(36)}-${process.pid}`
const prefix = `QA E2E ${runId}`
const category = `${prefix} engineering notes`
const article = {
  body: `${prefix} article body with useful, disposable verification content.`,
  category,
  excerpt: `${prefix} article excerpt.`,
  slug: `qa-e2e-${runId}-article`,
  title: `${prefix} Article`,
}
const relatedArticle = {
  body: `${prefix} related article body.`,
  category,
  excerpt: `${prefix} related article excerpt.`,
  slug: `qa-e2e-${runId}-related-article`,
  title: `${prefix} Related Article`,
}
const job = {
  deadline: 'Dec 31, 2099 12:00 PM',
  department: `${prefix} Engineering`,
  description: `${prefix} job description.`,
  employmentType: 'Full-time',
  location: 'Lahore, Pakistan',
  requirement: `${prefix} job requirement`,
  responsibility: `${prefix} job responsibility`,
  slug: `qa-e2e-${runId}-job`,
  title: `${prefix} Engineer`,
  workMode: 'Hybrid',
}

type Collection = 'articles' | 'jobs'
type CreatedRecord = { collection: Collection; id: string; title: string }
const created: CreatedRecord[] = []

const validPdf = Buffer.from('%PDF-1.7\n1 0 obj\n<< /Type /Catalog >>\nendobj\nstartxref\n0\n%%EOF')

function createMinimalDocxFixture() {
  const names = ['[Content_Types].xml', '_rels/.rels', 'word/document.xml']
  const directoryOffset = 30
  const directorySize = names.reduce((total, name) => total + 46 + Buffer.byteLength(name), 0)
  const content = Buffer.alloc(directoryOffset + directorySize + 22)
  content.writeUInt32LE(0x04034b50, 0)
  let offset = directoryOffset
  for (const name of names) {
    const encoded = Buffer.from(name)
    content.writeUInt32LE(0x02014b50, offset)
    content.writeUInt16LE(encoded.length, offset + 28)
    encoded.copy(content, offset + 46)
    offset += 46 + encoded.length
  }
  content.writeUInt32LE(0x06054b50, offset)
  content.writeUInt16LE(names.length, offset + 8)
  content.writeUInt16LE(names.length, offset + 10)
  content.writeUInt32LE(directorySize, offset + 12)
  content.writeUInt32LE(directoryOffset, offset + 16)
  return content
}

const validDocx = createMinimalDocxFixture()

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
  collection: Collection,
  slug: string,
  expected: number,
) {
  await expect
    .poll(async () => {
      const response = await api.get(`/api/${collection}`, {
        params: { draft: 'true', limit: '10', 'where[slug][equals]': slug },
        timeout: 15_000,
      })
      expect(response.ok()).toBe(true)
      return (await response.json()).totalDocs as number
    })
    .toBe(expected)
}

async function expectEventuallyContains(
  api: APIRequestContext,
  path: string,
  value: string,
  present: boolean,
) {
  await expect
    .poll(async () => {
      const response = await api.get(path, { timeout: 15_000 })
      if (!response.ok()) return false
      return (await response.text()).includes(value)
    })
    .toBe(present)
}

async function cleanupRecord(api: APIRequestContext, record: CreatedRecord) {
  let response = await api.get(`/api/${record.collection}/${record.id}`, { timeout: 15_000 })
  for (let attempt = 0; !response.ok() && response.status() !== 404 && attempt < 4; attempt += 1) {
    await new Promise((resolve) => setTimeout(resolve, 500 * (attempt + 1)))
    response = await api.get(`/api/${record.collection}/${record.id}`, { timeout: 15_000 })
  }
  if (response.status() === 404) return
  expect(response.ok()).toBe(true)
  const document = await response.json()
  if (document.title !== record.title || !document.title.startsWith(prefix)) {
    throw new Error(`Refusing to clean up a non-QA ${record.collection} record.`)
  }
  const deletion = await api.delete(`/api/${record.collection}/${record.id}`, {
    headers: { Origin: BASE_URL },
    timeout: 15_000,
  })
  expect(deletion.ok()).toBe(true)
}

async function submitApplication(
  api: APIRequestContext,
  options: {
    cv?: { buffer: Buffer; mimeType: string; name: string }
    failDelivery?: boolean
    fields?: Record<string, string>
    origin?: string
  } = {},
) {
  const multipart: Record<string, string | { buffer: Buffer; mimeType: string; name: string }> = {
    consent: 'true',
    coverMessage: `${prefix} cover message.`,
    email: 'qa-applicant@codedway.example',
    fullName: `${prefix} Applicant`,
    jobSlug: job.slug,
    linkedinUrl: 'https://www.linkedin.com/in/codedway-qa',
    phone: '+92 300 0000000',
    cv: options.cv ?? { buffer: validPdf, mimeType: 'application/pdf', name: 'qa-cv.pdf' },
    ...options.fields,
  }
  return api.post('/api/careers/apply', {
    headers: {
      Origin: options.origin ?? BASE_URL,
      ...(options.failDelivery ? { 'x-codedway-e2e-smtp-fail': '1' } : {}),
    },
    multipart,
    timeout: 30_000,
  })
}

async function assertNoOverflow(page: Page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
}

test.setTimeout(10 * 60_000)

test('Phase 05 authenticated CMS, public content, and SMTP-only applications', async ({ context, page }) => {
  assertAuthState()
  const cleanup = context.request
  let anonymous: BrowserContext | undefined

  try {
    await test.step('confirm authentication and anonymous collection protection', async () => {
      console.log('[phase05] authentication')
      await assertAuthenticatedAdmin(page)
      anonymous = await anonymousContext(context)
      for (const collection of ['articles', 'jobs'] as const) {
        expect((await anonymous.request.post(`/api/${collection}`, { data: {} })).status()).toBe(403)
        expect((await anonymous.request.get(`/api/${collection}/versions`)).status()).toBe(403)
      }
      expect((await anonymous.request.get('/api/applications')).status()).toBe(404)
    })

    await test.step('validate media and complete the Article lifecycle', async () => {
      console.log('[phase05] articles')
      await page.goto('/admin/collections/articles/create')
      await waitForRichTextEditor(page)
      const validationResponse = page.waitForResponse(
        (response) => response.request().method() === 'POST' && new URL(response.url()).pathname === '/api/articles',
      )
      await page.locator('#action-save').click()
      expect((await validationResponse).status()).toBe(400)

      await fillArticle(page, article)
      await fillArticleMedia(page, 'featuredImage', {
        alt: `${prefix} editorial grid`,
        height: 900,
        url: '/brand/editorial-grid.svg',
        width: 1200,
      })
      await saveDraft(page)
      created.push({ collection: 'articles', id: currentDocumentId(page), title: article.title })
      await expectAnonymousCount(anonymous!.request, 'articles', article.slug, 0)
      expect((await anonymous!.request.get(`/insights/${article.slug}`)).status()).toBe(404)

      const unsafeMedia = await context.newPage()
      await unsafeMedia.goto('/admin/collections/articles/create')
      await fillArticle(unsafeMedia, { ...article, slug: `${article.slug}-unsafe`, title: `${prefix} Unsafe Media` })
      await fillArticleMedia(unsafeMedia, 'featuredImage', {
        alt: 'Disposable QA image',
        height: 600,
        url: 'http://example.com/unsafe.jpg',
        width: 800,
      })
      await confirmArticleMediaRights(unsafeMedia, 'featuredImage')
      await expectPublishError(unsafeMedia, 'invalid: Featured Image 1 > Url')
      await unsafeMedia.locator('#field-featuredImage__0__url').fill('/brand/editorial-grid.svg')
      await unsafeMedia.locator('#field-featuredImage__0__alt').fill('')
      await expectPublishError(unsafeMedia, 'invalid: Featured Image 1 > Alt')
      await unsafeMedia.close()

      await expectPublishError(page, 'Every article media asset must have publication rights confirmed.')
      await confirmArticleMediaRights(page, 'featuredImage')
      await publish(page)
      await expectAnonymousCount(anonymous!.request, 'articles', article.slug, 1)
      const publicPage = await anonymous!.newPage()
      await publicPage.goto(`/insights/${article.slug}`)
      await expect(publicPage.getByRole('heading', { level: 1, name: article.title })).toBeVisible()
      const editorialImage = publicPage.getByRole('img', { name: `${prefix} editorial grid` })
      await expect(editorialImage).toBeVisible()
      expect(await editorialImage.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0)
      await expect(publicPage.locator('link[rel="canonical"]')).toHaveAttribute(
        'href',
        `${BASE_URL}/insights/${article.slug}`,
      )
      const articleSchemas = await publicPage.locator('script[type="application/ld+json"]').allTextContents()
      expect(articleSchemas).toContainEqual(
        expect.stringContaining('BlogPosting'),
      )
      expect(articleSchemas).toContainEqual(
        expect.stringContaining(`"contentUrl":"${BASE_URL}/brand/editorial-grid.svg"`),
      )
      await expectEventuallyContains(anonymous!.request, '/', article.title, true)
      await expectEventuallyContains(anonymous!.request, '/sitemap.xml', `/insights/${article.slug}`, true)
      await publicPage.goto('/')
      await expect(publicPage.getByRole('link', { name: 'Insights', exact: true })).toBeVisible()

      const duplicate = await context.newPage()
      await duplicate.goto('/admin/collections/articles/create')
      await fillArticle(duplicate, { ...article, title: `${prefix} Duplicate Article` })
      await expectPublishError(duplicate, 'invalid: slug')
      await duplicate.close()

      await page.goto('/admin/collections/articles/create')
      await fillArticle(page, relatedArticle)
      await saveDraft(page)
      created.push({ collection: 'articles', id: currentDocumentId(page), title: relatedArticle.title })
      await publish(page)
      await publicPage.goto(`/insights/${article.slug}`)
      await expect(publicPage.getByRole('link', { name: relatedArticle.title })).toBeVisible()

      const editedExcerpt = `${article.excerpt} Edited.`
      const original = created.find((item) => item.title === article.title)!
      await page.goto(`/admin/collections/articles/${original.id}`)
      await page.locator('#field-excerpt').fill(editedExcerpt)
      await publish(page)
      await publicPage.goto(`/insights/${article.slug}`)
      await expect(publicPage.getByText(editedExcerpt, { exact: true })).toBeVisible()
      await publicPage.close()
    })

    await test.step('complete Job CRUD and enforce status and deadline behavior', async () => {
      console.log('[phase05] jobs')
      await page.goto('/admin/collections/jobs/create')
      console.log('[phase05] jobs: fill')
      await fillJob(page, job)
      console.log('[phase05] jobs: status')
      await setJobStatus(page, 'Open')
      console.log('[phase05] jobs: draft')
      await saveDraft(page)
      created.push({ collection: 'jobs', id: currentDocumentId(page), title: job.title })
      await expectAnonymousCount(anonymous!.request, 'jobs', job.slug, 0)
      expect((await anonymous!.request.get(`/careers/${job.slug}`)).status()).toBe(404)

      await publish(page)
      console.log('[phase05] jobs: published')
      await expectAnonymousCount(anonymous!.request, 'jobs', job.slug, 1)
      const publicPage = await anonymous!.newPage()
      await publicPage.goto(`/careers/${job.slug}`)
      await expect(publicPage.getByRole('heading', { level: 1, name: job.title })).toBeVisible()
      await expect(publicPage.locator('link[rel="canonical"]')).toHaveAttribute(
        'href',
        `${BASE_URL}/careers/${job.slug}`,
      )
      expect((await publicPage.locator('script[type="application/ld+json"]').allTextContents()).join('')).toContain(
        'JobPosting',
      )
      await expect(publicPage.getByRole('button', { name: 'Send application' })).toBeVisible()
      await expectEventuallyContains(anonymous!.request, '/sitemap.xml', `/careers/${job.slug}`, true)
      await publicPage.goto('/')
      await expect(publicPage.getByRole('link', { name: 'Careers', exact: true })).toBeVisible()

      const duplicate = await context.newPage()
      await duplicate.goto('/admin/collections/jobs/create')
      await fillJob(duplicate, { ...job, title: `${prefix} Duplicate Job` })
      await expectPublishError(duplicate, 'invalid: slug')
      await duplicate.close()
      console.log('[phase05] jobs: duplicate checked')

      await setJobStatus(page, 'Closed')
      await publish(page)
      console.log('[phase05] jobs: closed')
      expect((await submitApplication(anonymous!.request)).status()).toBe(409)
      await publicPage.goto(`/careers/${job.slug}`)
      await expect(publicPage.getByRole('button', { name: 'Send application' })).toHaveCount(0)
      expect((await publicPage.locator('script[type="application/ld+json"]').allTextContents()).join('')).not.toContain(
        'JobPosting',
      )

      await setJobStatus(page, 'Open')
      await setJobDeadline(page, 'Jan 1, 2020 12:00 PM')
      await publish(page)
      console.log('[phase05] jobs: expired')
      expect((await submitApplication(anonymous!.request)).status()).toBe(409)

      await setJobDeadline(page, job.deadline)
      await publish(page)
      console.log('[phase05] jobs: reopened')
      await publicPage.close()
    })

    await test.step('validate SMTP-only application security and failure states', async () => {
      console.log('[phase05] smtp')
      const missing = await anonymous!.request.post('/api/careers/apply', {
        headers: { Origin: BASE_URL },
        multipart: { jobSlug: job.slug },
      })
      expect(missing.status()).toBe(400)
      expect((await missing.json()).fieldErrors).toMatchObject({ consent: expect.any(String), cv: expect.any(String) })

      expect((await submitApplication(anonymous!.request, { origin: 'https://example.com' })).status()).toBe(403)

      const invalidFile = await submitApplication(anonymous!.request, {
        cv: { buffer: Buffer.from('not a pdf'), mimeType: 'application/pdf', name: 'qa-cv.pdf' },
      })
      expect(invalidFile.status()).toBe(400)
      expect((await invalidFile.json()).fieldErrors.cv).toContain('valid PDF or DOCX')

      const oversized = await submitApplication(anonymous!.request, {
        cv: { buffer: Buffer.alloc(3 * 1024 * 1024 + 1), mimeType: 'application/pdf', name: 'qa-cv.pdf' },
      })
      expect([400, 413]).toContain(oversized.status())

      const spam = await submitApplication(anonymous!.request, { fields: { website: 'bot.example' } })
      expect(spam.status()).toBe(200)

      const formPage = await anonymous!.newPage()
      await formPage.goto(`/careers/${job.slug}`)
      await formPage.getByRole('button', { name: 'Send application' }).click()
      await expect(formPage.getByText('Consent is required to submit an application.')).toBeVisible()
      await expect(formPage.getByText('Attach your CV as a PDF or DOCX file.')).toBeVisible()
      await formPage.getByLabel('Full name').fill(`${prefix} Applicant`)
      await formPage.getByLabel('Email address').fill('qa-applicant@codedway.example')
      await formPage.getByLabel(/Phone number/).fill('+92 300 0000000')
      await formPage.getByLabel(/LinkedIn profile/).fill('https://www.linkedin.com/in/codedway-qa')
      await formPage.getByLabel(/Cover message/).fill(`${prefix} cover message.`)
      await formPage.getByLabel('CV attachment').setInputFiles({
        buffer: validPdf,
        mimeType: 'application/pdf',
        name: 'qa-cv.pdf',
      })
      await formPage.getByLabel(/I consent to Codedway/).check()
      await formPage.getByRole('button', { name: 'Send application' }).click()
      await expect(formPage.getByText(/accepted by our mail server/)).toBeVisible()
      await expect(formPage.getByRole('button', { name: 'Application sent' })).toBeDisabled()
      await formPage.close()

      const docxAccepted = await submitApplication(anonymous!.request, {
        cv: {
          buffer: validDocx,
          mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
          name: 'qa-cv.docx',
        },
      })
      expect(docxAccepted.status()).toBe(200)

      const failed = await submitApplication(anonymous!.request, { failDelivery: true })
      expect(failed.status()).toBe(503)
      expect((await failed.json()).message).toContain('Nothing was stored')

      let rateLimited = false
      for (let attempt = 0; attempt < 6; attempt += 1) {
        const response = await submitApplication(anonymous!.request)
        if (response.status() === 429) {
          expect(response.headers()['retry-after']).toBeTruthy()
          rateLimited = true
          break
        }
      }
      expect(rateLimited).toBe(true)
      expect((await anonymous!.request.get('/api/applications')).status()).toBe(404)
    })

    await test.step('verify Phase 05 public responsive and theme behavior', async () => {
      console.log('[phase05] responsive')
      const publicPage = await anonymous!.newPage()
      const errors: string[] = []
      publicPage.on('console', (message) => {
        if (message.type() === 'error') errors.push(message.text())
      })
      publicPage.on('pageerror', (error) => errors.push(error.message))

      for (const width of [320, 390, 768, 1440]) {
        await publicPage.setViewportSize({ height: 900, width })
        for (const path of ['/insights', `/insights/${article.slug}`, '/careers', `/careers/${job.slug}`]) {
          await publicPage.goto(path)
          await expect(publicPage.getByRole('main')).toBeVisible()
          await assertNoOverflow(publicPage)
        }
      }

      await publicPage.setViewportSize({ height: 844, width: 390 })
      await publicPage.goto(`/careers/${job.slug}`)
      await publicPage.getByLabel('Full name').focus()
      await publicPage.keyboard.press('Tab')
      await expect(publicPage.getByLabel('Email address')).toBeFocused()
      await publicPage.emulateMedia({ reducedMotion: 'reduce' })
      await publicPage.goto(`/insights/${article.slug}`)
      await expect(publicPage.getByRole('heading', { level: 1, name: article.title })).toBeVisible()

      await publicPage.setViewportSize({ height: 900, width: 1440 })
      await publicPage.goto('/')
      const theme = publicPage.locator('select[aria-label="Color theme"]:visible')
      for (const value of ['light', 'dark', 'system']) {
        await theme.selectOption(value)
        expect(await publicPage.evaluate(() => localStorage.getItem('codedway-theme'))).toBe(value)
      }
      expect(errors).toEqual([])
      await publicPage.close()
    })

    await test.step('unpublish, revalidate, and delete every QA record', async () => {
      console.log('[phase05] lifecycle cleanup')
      for (const record of [...created].reverse()) {
        await page.goto(`/admin/collections/${record.collection}/${record.id}`)
        await unpublish(page)
        const slug = record.title === job.title ? job.slug : record.title === article.title ? article.slug : relatedArticle.slug
        await expectAnonymousCount(anonymous!.request, record.collection, slug, 0)
        await deleteDocument(page)
      }
      await expectEventuallyContains(anonymous!.request, '/sitemap.xml', `/insights/${article.slug}`, false)
      await expectEventuallyContains(anonymous!.request, '/sitemap.xml', `/careers/${job.slug}`, false)
    })
  } finally {
    console.log(`[phase05] guarded cleanup (${created.length} records)`)
    for (const record of [...created].reverse()) await cleanupRecord(cleanup, record)
    await anonymous?.close()
  }
})
