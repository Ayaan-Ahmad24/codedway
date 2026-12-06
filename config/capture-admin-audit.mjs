import { chromium } from '@playwright/test'
import { createHash, timingSafeEqual } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { parseEnv } from 'node:util'

const baseURL = 'http://localhost:3000'
const authStatePath = resolve('playwright/.auth/admin.json')
const databaseFingerprintPath = resolve('playwright/.auth/development-db.sha256')
const outputRoot = resolve('outputs/codedway-final-audit')
const desktopDir = resolve(outputRoot, 'admin/desktop')
const mobileDir = resolve(outputRoot, 'admin/mobile')
const reportsDir = resolve(outputRoot, 'reports')

const representative = {
  articles: { id: '42', title: 'What Makes a Business Website Effective?' },
  inquiries: { id: '31' },
  jobs: { id: '16', title: 'SAMPLE — Frontend Developer' },
  projects: { id: '23', title: 'DEMO / CONCEPT — Business Website Transformation' },
  services: { id: '79', title: 'Website Design & Development' },
  testimonials: { id: '22', title: 'DESIGN PLACEHOLDER — No client attribution' },
}

function assertDevelopmentOnly() {
  if (!existsSync('.env.local')) throw new Error('Missing .env.local Development configuration.')
  if (!existsSync(authStatePath)) throw new Error('Missing ignored admin auth state. Run pnpm test:e2e:auth.')
  if (!existsSync(databaseFingerprintPath)) throw new Error('Missing ignored Development database fingerprint.')
  const env = parseEnv(readFileSync('.env.local', 'utf8'))
  if (env.VERCEL_ENV === 'production' || env.VERCEL_TARGET_ENV === 'production') {
    throw new Error('Production Vercel environment rejected.')
  }
  if (env.DATABASE_ENVIRONMENT && env.DATABASE_ENVIRONMENT !== 'development') {
    throw new Error('Only DATABASE_ENVIRONMENT=development is allowed.')
  }
  if (env.SITE_URL && new URL(env.SITE_URL).origin !== baseURL) {
    throw new Error('Only http://localhost:3000 is allowed.')
  }
  if (!env.DATABASE_URI) throw new Error('Missing Development DATABASE_URI.')
  const database = new URL(env.DATABASE_URI)
  if (!['postgres:', 'postgresql:'].includes(database.protocol) || !database.hostname.toLowerCase().endsWith('.neon.tech')) {
    throw new Error('Only a pinned Neon Development database is allowed.')
  }
  if (['disable', 'allow', 'prefer'].includes(database.searchParams.get('sslmode')?.toLowerCase())) {
    throw new Error('The Development database connection must require TLS.')
  }
  const identity = [
    decodeURIComponent(database.username),
    database.hostname.toLowerCase(),
    database.port || '5432',
    decodeURIComponent(database.pathname.replace(/^\//, '')),
  ].join('|')
  if (/\bprod(?:uction)?\b/i.test(identity)) throw new Error('Production-like database identity rejected.')
  const expected = readFileSync(databaseFingerprintPath, 'utf8').trim()
  const actual = createHash('sha256').update(identity).digest('hex')
  if (!/^[a-f0-9]{64}$/i.test(expected)) throw new Error('Development database fingerprint is invalid.')
  const expectedBytes = Buffer.from(expected, 'hex')
  const actualBytes = Buffer.from(actual, 'hex')
  if (expectedBytes.length !== actualBytes.length || !timingSafeEqual(expectedBytes, actualBytes)) {
    throw new Error('DATABASE_URI does not match the pinned Development database.')
  }
}

assertDevelopmentOnly()
for (const directory of [desktopDir, mobileDir, reportsDir]) mkdirSync(directory, { recursive: true })

const inventory = []
const browser = await chromium.launch({ headless: true })

async function redactRenderedSecrets(page, privateForm = false) {
  await page.addStyleTag({
    content: `
      input[type="password"] { color: transparent !important; text-shadow: none !important; }
      [data-audit-private="true"] { filter: blur(9px) !important; }
    `,
  })
  await page.evaluate((maskPrivateForm) => {
    const email = /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      if (node.parentElement?.closest('script, style')) continue
      if (email.test(node.textContent ?? '')) node.textContent = (node.textContent ?? '').replace(email, '[redacted email]')
      email.lastIndex = 0
    }
    for (const input of document.querySelectorAll('input')) {
      const field = input
      if (field.type === 'password') field.value = ''
      if ((field.type === 'email' && field.value) || email.test(field.value)) field.value = '[redacted email]'
      email.lastIndex = 0
      if (maskPrivateForm && !['checkbox', 'radio', 'hidden'].includes(field.type)) {
        field.setAttribute('data-audit-private', 'true')
      }
    }
    if (maskPrivateForm) {
      document.querySelectorAll('textarea').forEach((field) => field.setAttribute('data-audit-private', 'true'))
      document
        .querySelectorAll('tbody td, [class*="cell-"], .doc-header__title')
        .forEach((field) => field.setAttribute('data-audit-private', 'true'))
    }
  }, privateForm)
}

async function settle(page) {
  await page.waitForLoadState('domcontentloaded')
  await page.locator('body').waitFor({ state: 'visible' })
  await page.waitForTimeout(450)
}

async function capture(page, { filename, label, privateForm = false, route, viewport }) {
  const errors = []
  const onConsole = (message) => {
    if (message.type() === 'error') errors.push(message.text())
  }
  page.on('console', onConsole)
  try {
    const response = await page.goto(route, { waitUntil: 'domcontentloaded' })
    await settle(page)
    if (new URL(page.url()).pathname.includes('/admin/login')) {
      await page.locator('input[type="email"]').fill('')
      await page.locator('input[type="password"]').fill('')
    }
    await redactRenderedSecrets(page, privateForm)
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth)
    const path = resolve(viewport === 'desktop' ? desktopDir : mobileDir, filename)
    await page.screenshot({ fullPage: true, path })
    inventory.push({
      consoleErrors: errors.length,
      file: path,
      httpStatus: response?.status() ?? null,
      label,
      overflow,
      route,
      status: errors.length || overflow ? 'captured-with-finding' : 'captured',
      viewport,
    })
  } catch (error) {
    inventory.push({ label, route, status: 'failed', viewport, reason: error instanceof Error ? error.message : 'Unknown error' })
    throw error
  } finally {
    page.off('console', onConsole)
  }
}

async function authenticatedPage(context) {
  const page = await context.newPage()
  await page.goto('/admin')
  await settle(page)
  if (new URL(page.url()).pathname.includes('/login')) throw new Error('Saved Development admin session has expired.')
  return page
}

async function authenticatedJSON(page, path) {
  return page.evaluate(async (target) => {
    const response = await fetch(target, { credentials: 'include' })
    return { body: await response.json().catch(() => null), ok: response.ok, status: response.status }
  }, path)
}

async function verifyRepresentativeRecords(page) {
  for (const [collection, record] of Object.entries(representative)) {
    const response = await authenticatedJSON(page, `/api/${collection}/${record.id}?draft=true&depth=0`)
    if (!response.ok) throw new Error(`Representative ${collection} record is unavailable (${response.status}).`)
    const body = response.body
    const actualTitle = body.name ?? body.title ?? body.clientName
    if (record.title && actualTitle !== record.title) throw new Error(`Representative ${collection} identity mismatch.`)
  }
}

const desktopContext = await browser.newContext({
  baseURL,
  storageState: authStatePath,
  viewport: { height: 1000, width: 1440 },
})
const desktop = await authenticatedPage(desktopContext)
await verifyRepresentativeRecords(desktop)

const anonymousContext = await browser.newContext({ baseURL, viewport: { height: 1000, width: 1440 } })
const anonymous = await anonymousContext.newPage()
await capture(anonymous, {
  filename: '01-login-empty.png',
  label: 'Payload login, empty credentials',
  route: '/admin/login',
  viewport: 'desktop',
})
await anonymousContext.close()

const desktopCaptures = [
  ['02-dashboard.png', 'Payload dashboard', '/admin', false],
  ['03-services-list.png', 'Services collection', '/admin/collections/services', false],
  ['04-service-edit.png', 'Service edit form', `/admin/collections/services/${representative.services.id}`, false],
  ['05-projects-list.png', 'Projects collection', '/admin/collections/projects', false],
  ['06-project-edit.png', 'Project edit form', `/admin/collections/projects/${representative.projects.id}`, false],
  ['07-testimonials-list.png', 'Testimonials collection', '/admin/collections/testimonials', false],
  ['08-testimonial-edit.png', 'Testimonial edit form', `/admin/collections/testimonials/${representative.testimonials.id}`, false],
  ['09-articles-list.png', 'Articles collection', '/admin/collections/articles', false],
  ['10-article-edit.png', 'Article edit form', `/admin/collections/articles/${representative.articles.id}`, false],
  ['11-jobs-list.png', 'Jobs collection', '/admin/collections/jobs', false],
  ['12-job-edit.png', 'Job edit form', `/admin/collections/jobs/${representative.jobs.id}`, false],
  ['13-inquiries-list-redacted.png', 'Inquiries collection, redacted', '/admin/collections/inquiries', true],
  ['14-inquiry-detail-redacted.png', 'Inquiry status interface, redacted', `/admin/collections/inquiries/${representative.inquiries.id}`, true],
  ['15-users-list-redacted.png', 'Users management, redacted', '/admin/collections/users', true],
  ['16-service-create.png', 'Service create form', '/admin/collections/services/create', false],
  ['17-account-settings-redacted.png', 'Admin account settings, redacted', '/admin/account', true],
]

for (const [filename, label, route, privateForm] of desktopCaptures) {
  await capture(desktop, { filename, label, privateForm, route, viewport: 'desktop' })
}

await desktop.goto(`/admin/collections/services/${representative.services.id}`)
await settle(desktop)
await desktop.locator('.doc-controls__popup .popup-button').click()
await redactRenderedSecrets(desktop)
await desktop.screenshot({ fullPage: true, path: resolve(desktopDir, '18-draft-publish-controls.png') })
inventory.push({ file: resolve(desktopDir, '18-draft-publish-controls.png'), label: 'Draft and publish controls', route: desktop.url(), status: 'captured', viewport: 'desktop' })

const countBefore = (await authenticatedJSON(desktop, '/api/services?limit=0&draft=true')).body.totalDocs
await desktop.goto('/admin/collections/services/create')
await settle(desktop)
const invalidRequest = desktop.waitForResponse(
  (response) => response.request().method() === 'POST' && new URL(response.url()).pathname === '/api/services',
)
await desktop.locator('#action-save').click()
const invalidResponse = await invalidRequest
if (invalidResponse.status() !== 400) throw new Error('Expected an empty Service form to fail validation without creating a record.')
await redactRenderedSecrets(desktop)
await desktop.screenshot({ fullPage: true, path: resolve(desktopDir, '19-service-validation-errors.png') })
const countAfter = (await authenticatedJSON(desktop, '/api/services?limit=0&draft=true')).body.totalDocs
if (countAfter !== countBefore) throw new Error('Validation capture changed the Services record count.')
inventory.push({ file: resolve(desktopDir, '19-service-validation-errors.png'), label: 'Required-field validation errors', route: desktop.url(), status: 'captured', viewport: 'desktop' })

inventory.push({
  label: 'Media/reference interface',
  reason: 'No Payload Media collection exists; media remains approved URL/path references by architecture.',
  status: 'not-applicable',
  viewport: 'desktop',
})

const mobileContext = await browser.newContext({
  baseURL,
  storageState: authStatePath,
  viewport: { height: 844, width: 390 },
})
const mobile = await authenticatedPage(mobileContext)
for (const [filename, label, route, privateForm] of [
  ['01-dashboard.png', 'Payload dashboard mobile', '/admin', false],
  ['02-services-list.png', 'Services collection mobile', '/admin/collections/services', false],
  ['03-service-edit.png', 'Service edit form mobile', `/admin/collections/services/${representative.services.id}`, false],
  ['04-inquiry-detail-redacted.png', 'Inquiry status mobile, redacted', `/admin/collections/inquiries/${representative.inquiries.id}`, true],
  ['05-login-empty.png', 'Payload login mobile, empty credentials', '/admin/login', false],
]) {
  if (filename === '05-login-empty.png') continue
  await capture(mobile, { filename, label, privateForm, route, viewport: 'mobile' })
}

await mobile.goto('/admin')
await settle(mobile)
const navigationToggle = mobile.getByRole('button', { name: /menu|navigation|nav/i }).first()
if (await navigationToggle.isVisible().catch(() => false)) {
  await navigationToggle.click()
  await redactRenderedSecrets(mobile)
  await mobile.screenshot({ fullPage: true, path: resolve(mobileDir, '05-navigation-open.png') })
  inventory.push({ file: resolve(mobileDir, '05-navigation-open.png'), label: 'Admin mobile navigation open', route: mobile.url(), status: 'captured', viewport: 'mobile' })
} else {
  inventory.push({ label: 'Admin mobile navigation open', reason: 'No accessible mobile navigation toggle was exposed by this Payload build.', status: 'not-captured', viewport: 'mobile' })
}

const mobileAnonymousContext = await browser.newContext({ baseURL, viewport: { height: 844, width: 390 } })
await capture(await mobileAnonymousContext.newPage(), {
  filename: '06-login-empty.png',
  label: 'Payload login mobile, empty credentials',
  route: '/admin/login',
  viewport: 'mobile',
})

await Promise.all([desktopContext.close(), mobileContext.close(), mobileAnonymousContext.close()])
await browser.close()

writeFileSync(resolve(reportsDir, 'admin-screenshot-inventory.json'), `${JSON.stringify(inventory, null, 2)}\n`, 'utf8')
const failed = inventory.filter((entry) => entry.status === 'failed')
if (failed.length) throw new Error(`${failed.length} admin captures failed.`)
console.log(`Admin audit capture complete: ${inventory.filter((entry) => entry.status === 'captured').length} screenshots.`)
