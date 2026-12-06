import { createHash, timingSafeEqual } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseEnv } from 'node:util'

import { chromium } from '@playwright/test'

const BASE_URL = 'http://localhost:3000'
const AUTH_STATE = resolve('playwright/.auth/admin.json')
const DB_FINGERPRINT = resolve('playwright/.auth/development-db.sha256')
const OUTPUT = resolve('outputs/codedway-final-audit')
const INVENTORY_PATH = join(OUTPUT, 'reports/public-screenshot-inventory.json')
const COMPONENTS_ONLY = process.env.AUDIT_COMPONENTS_ONLY === '1'
const runID = `phase066-${Date.now()}`

const records = {
  article: { collection: 'articles', id: '42', key: 'title', value: 'What Makes a Business Website Effective?' },
  job: { collection: 'jobs', id: '16', key: 'title', value: 'SAMPLE — Frontend Developer' },
  project: { collection: 'projects', id: '23', key: 'title', value: 'DEMO / CONCEPT — Business Website Transformation' },
  service: { collection: 'services', id: '79', key: 'name', value: 'Website Design & Development' },
}

const routes = [
  ['home', '/'],
  ['services', '/services'],
  ['service-detail', '/services/website-design-development'],
  ['work', '/work'],
  ['case-study-detail', '/work/demo-concept-business-website'],
  ['insights', '/insights'],
  ['article-detail', '/insights/what-makes-a-business-website-effective'],
  ['careers', '/careers'],
  ['job-detail', '/careers/sample-frontend-developer'],
  ['about', '/about'],
  ['contact', '/contact'],
  ['privacy', '/privacy'],
  ['terms', '/terms'],
  ['public-404', `/phase-066-not-found-${runID}`],
]

const variants = [
  { colorScheme: 'light', directory: 'desktop-light', height: 1000, theme: 'light', width: 1440 },
  { colorScheme: 'dark', directory: 'desktop-dark', height: 1000, theme: 'dark', width: 1440 },
  { colorScheme: 'light', directory: 'mobile-light', height: 844, theme: 'light', width: 390 },
  { colorScheme: 'dark', directory: 'mobile-dark', height: 844, theme: 'dark', width: 390 },
]

const inventory = COMPONENTS_ONLY && existsSync(INVENTORY_PATH)
  ? JSON.parse(readFileSync(INVENTORY_PATH, 'utf8')).filter((entry) => entry.surface === 'public')
  : []

function assertDevelopmentSafety() {
  const parsed = parseEnv(readFileSync(resolve('.env.local'), 'utf8'))
  const uri = process.env.DATABASE_URI || parsed.DATABASE_URI
  if (!uri || !existsSync(AUTH_STATE) || !existsSync(DB_FINGERPRINT)) throw new Error('Development auth or database pin is missing.')
  if ((process.env.VERCEL_ENV || parsed.VERCEL_ENV) === 'production') throw new Error('Production environment rejected.')
  const databaseEnvironment = process.env.DATABASE_ENVIRONMENT || parsed.DATABASE_ENVIRONMENT
  if (databaseEnvironment && databaseEnvironment !== 'development') throw new Error('DATABASE_ENVIRONMENT must be development when set.')
  const url = new URL(uri)
  if (!url.hostname.endsWith('.neon.tech') || !['postgres:', 'postgresql:'].includes(url.protocol)) throw new Error('Only Neon Development is allowed.')
  if (['disable', 'allow', 'prefer'].includes(url.searchParams.get('sslmode')?.toLowerCase())) throw new Error('TLS is required.')
  const identity = [decodeURIComponent(url.username), url.hostname.toLowerCase(), url.port || '5432', decodeURIComponent(url.pathname.slice(1))].join('|')
  if (/\bprod(?:uction)?\b/i.test(identity)) throw new Error('Production-like database identity rejected.')
  const expected = readFileSync(DB_FINGERPRINT, 'utf8').trim()
  const actual = createHash('sha256').update(identity).digest('hex')
  if (!/^[a-f0-9]{64}$/i.test(expected) || !timingSafeEqual(Buffer.from(expected, 'hex'), Buffer.from(actual, 'hex'))) {
    throw new Error('Development database fingerprint mismatch.')
  }
}

function addInventory(entry) {
  inventory.push({ capturedAt: new Date().toISOString(), ...entry })
}

function ensureOutput() {
  for (const variant of variants) mkdirSync(join(OUTPUT, 'public', variant.directory), { recursive: true })
  for (const directory of ['homepage-sections', 'mega-menu', 'navigation', 'forms', 'footer']) {
    mkdirSync(join(OUTPUT, 'components', directory), { recursive: true })
  }
  mkdirSync(join(OUTPUT, 'reports'), { recursive: true })
}

async function api(page, path, init) {
  return page.evaluate(async ({ init, path }) => {
    const response = await fetch(path, {
      ...init,
      credentials: 'include',
      headers: { 'content-type': 'application/json', ...(init?.headers ?? {}) },
    })
    return { body: await response.json().catch(() => null), status: response.status }
  }, { init, path })
}

async function assertRecord(page, record) {
  const result = await api(page, `/api/${record.collection}/${record.id}?draft=true&depth=0`)
  if (result.status !== 200 || result.body?.[record.key] !== record.value || result.body?._status !== 'draft') {
    throw new Error(`Representative ${record.collection} record identity/state mismatch.`)
  }
  return result.body
}

async function patchRecord(page, record, data) {
  const result = await api(page, `/api/${record.collection}/${record.id}?draft=true`, {
    body: JSON.stringify(data),
    method: 'PATCH',
  })
  if (result.status !== 200) throw new Error(`${record.collection} update failed with ${result.status}.`)
}

async function unpublish(page, record) {
  await page.goto(`/admin/collections/${record.collection}/${record.id}`, { waitUntil: 'domcontentloaded' })
  const mutation = page.waitForResponse((response) =>
    response.url().includes(`/api/${record.collection}/${record.id}`) && ['PATCH', 'POST'].includes(response.request().method()),
  )
  await page.locator('.doc-controls__popup .popup-button').click()
  await page.locator('#action-unpublish').click()
  const confirmation = page.locator('#confirm-action')
  if (await confirmation.isVisible()) await confirmation.click()
  const response = await mutation
  if (!response.ok()) throw new Error(`${record.collection} unpublish failed with ${response.status()}.`)
}

async function makeContext(browser, variant, authenticated = false) {
  const context = await browser.newContext({
    baseURL: BASE_URL,
    colorScheme: variant.colorScheme,
    storageState: authenticated ? AUTH_STATE : undefined,
    viewport: { height: variant.height, width: variant.width },
  })
  await context.addInitScript((theme) => localStorage.setItem('codedway-theme', theme), variant.theme)
  await context.route(/https?:\/\//, async (route) => {
    if (new URL(route.request().url()).origin === BASE_URL) await route.continue()
    else await route.abort('blockedbyclient')
  })
  return context
}

async function settle(page) {
  await page.evaluate(() => {
    document.querySelectorAll('[data-motion]').forEach((node) => {
      node.dataset.motion = 'visible'
    })
  })
  await page.waitForTimeout(80)
}

async function capturePage(page, variant, name, route) {
  const errors = []
  const listener = (message) => {
    if (message.type() !== 'error') return
    const text = message.text()
    if (name === 'public-404' && /failed to load resource.*404/i.test(text)) return
    errors.push(text)
  }
  page.on('console', listener)
  try {
    const response = await page.goto(route, { waitUntil: 'networkidle' })
    await settle(page)
    const expected = name === 'public-404' ? 404 : 200
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth)
    const h1 = await page.locator('h1').count()
    const path = join(OUTPUT, 'public', variant.directory, `${name}.png`)
    await page.screenshot({ fullPage: true, path })
    const status = response?.status() === expected && !overflow && h1 === 1 && errors.length === 0 ? 'captured' : 'captured-with-findings'
    addInventory({ consoleErrors: errors.length, h1, path, route, status, surface: 'public', theme: variant.theme, viewport: `${variant.width}x${variant.height}`, overflow })
  } catch (error) {
    addInventory({ path: '', reason: error instanceof Error ? error.message : 'Unknown capture error', route, status: 'failed', surface: 'public', theme: variant.theme, viewport: `${variant.width}x${variant.height}` })
  } finally {
    page.off('console', listener)
  }
}

async function captureLocator(page, locator, directory, name, metadata = {}) {
  const path = join(OUTPUT, 'components', directory, `${name}.png`)
  await locator.scrollIntoViewIfNeeded()
  await locator.screenshot({ path })
  addInventory({ path, route: new URL(page.url()).pathname, status: 'captured', surface: `component:${directory}`, ...metadata })
}

async function captureEmptyStates(browser) {
  const variant = variants[0]
  const context = await makeContext(browser, variant)
  const page = await context.newPage()
  for (const [name, route] of [['services-empty', '/services'], ['work-empty', '/work'], ['insights-empty', '/insights'], ['careers-empty', '/careers']]) {
    await capturePage(page, variant, name, route)
  }
  await context.close()
}

async function captureComponents(browser) {
  const desktop = await makeContext(browser, variants[0])
  const page = await desktop.newPage()
  await page.goto('/', { waitUntil: 'networkidle' })
  await settle(page)
  const sections = page.locator('main > section')
  for (let index = 0; index < await sections.count(); index += 1) {
    const section = sections.nth(index)
    const id = (await section.getAttribute('id')) || `section-${String(index + 1).padStart(2, '0')}`
    await captureLocator(page, section, 'homepage-sections', id, { theme: 'light', viewport: '1440x1000' })
  }
  await page.getByRole('button', { name: 'Services' }).click()
  await captureLocator(page, page.locator('#services-mega-menu'), 'mega-menu', 'desktop-light-open', { theme: 'light', viewport: '1440x1000' })
  await page.keyboard.press('Escape')
  await page.getByRole('banner').screenshot({ path: join(OUTPUT, 'components/navigation/desktop-light.png') })
  addInventory({ path: join(OUTPUT, 'components/navigation/desktop-light.png'), route: '/', status: 'captured', surface: 'component:navigation', theme: 'light', viewport: '1440x1000' })
  await captureLocator(page, page.locator('footer'), 'footer', 'desktop-light', { theme: 'light', viewport: '1440x1000' })
  await page.goto('/contact', { waitUntil: 'networkidle' })
  const contact = page.locator('form')
  await captureLocator(page, contact, 'forms', 'contact-idle', { theme: 'light', viewport: '1440x1000' })
  await page.getByRole('button', { name: 'Send inquiry' }).click()
  await contact.locator('[aria-invalid="true"]').first().waitFor()
  await captureLocator(page, contact, 'forms', 'contact-validation', { theme: 'light', viewport: '1440x1000' })
  await page.route('**/api/contact', (route) => route.fulfill({ contentType: 'application/json', body: JSON.stringify({ message: 'Inquiry received for visual verification.', ok: true }), status: 200 }))
  await page.getByLabel('Name').fill('Synthetic Visual QA')
  await page.getByLabel('Email address').fill('visual-qa@codedway.example')
  await page.getByLabel('What would you like to discuss?').selectOption('other')
  await page.getByLabel('How can we help?').fill('Synthetic Development-only visual state.')
  await page.getByLabel(/I agree that Codedway/).check()
  await page.getByRole('button', { name: 'Send inquiry' }).click()
  await page.getByText('Inquiry received for visual verification.').waitFor()
  await captureLocator(page, contact, 'forms', 'contact-success-mocked', { theme: 'light', viewport: '1440x1000' })
  await desktop.close()

  const mobile = await makeContext(browser, variants[2])
  const mobilePage = await mobile.newPage()
  await mobilePage.goto('/', { waitUntil: 'networkidle' })
  await mobilePage.getByRole('button', { name: 'Open navigation' }).click()
  await captureLocator(mobilePage, mobilePage.locator('#mobile-navigation > div').last(), 'navigation', 'mobile-light-open', { theme: 'light', viewport: '390x844' })
  await mobilePage.getByRole('button', { name: 'Services' }).click()
  await captureLocator(mobilePage, mobilePage.locator('#mobile-navigation > div').last(), 'navigation', 'mobile-light-services-expanded', { theme: 'light', viewport: '390x844' })
  await mobilePage.locator('#mobile-navigation').getByLabel('Color theme').focus()
  await captureLocator(mobilePage, mobilePage.locator('#mobile-navigation > div').last(), 'navigation', 'mobile-light-theme-selector-focus', { theme: 'light', viewport: '390x844' })
  await mobilePage.getByRole('button', { name: 'Close navigation' }).click()
  await captureLocator(mobilePage, mobilePage.locator('footer'), 'footer', 'mobile-light', { theme: 'light', viewport: '390x844' })
  await mobile.close()
}

async function captureApplicationForm(browser) {
  const context = await makeContext(browser, variants[0])
  const page = await context.newPage()
  await page.goto('/careers/sample-frontend-developer', { waitUntil: 'networkidle' })
  const form = page.locator('form')
  await captureLocator(page, form, 'forms', 'job-application-idle', { theme: 'light', viewport: '1440x1000' })
  await page.getByRole('button', { name: 'Send application' }).click()
  await form.locator('[aria-invalid="true"]').first().waitFor()
  await captureLocator(page, form, 'forms', 'job-application-validation', { theme: 'light', viewport: '1440x1000' })
  await page.route('**/api/careers/apply', (route) => route.fulfill({ contentType: 'application/json', body: JSON.stringify({ message: 'Application accepted for visual verification.', ok: true }), status: 200 }))
  await page.getByLabel('Full name').fill('Synthetic Visual QA')
  await page.getByLabel('Email address').fill('visual-qa@codedway.example')
  await page.getByLabel('CV attachment').setInputFiles({ buffer: Buffer.from('%PDF-1.4\n%%EOF'), mimeType: 'application/pdf', name: 'synthetic-visual-qa.pdf' })
  await page.getByLabel(/I consent to Codedway emailing/).check()
  await page.getByRole('button', { name: 'Send application' }).click()
  await page.getByText('Application accepted for visual verification.').waitFor()
  await captureLocator(page, form, 'forms', 'job-application-success-mocked', { theme: 'light', viewport: '1440x1000' })
  await context.close()
}

function writeInventory() {
  const jsonPath = INVENTORY_PATH
  const csvPath = join(OUTPUT, 'reports/public-screenshot-inventory.csv')
  writeFileSync(jsonPath, `${JSON.stringify(inventory, null, 2)}\n`)
  const columns = ['surface', 'route', 'viewport', 'theme', 'status', 'path', 'h1', 'overflow', 'consoleErrors', 'reason']
  const escape = (value) => `"${String(value ?? '').replaceAll('"', '""')}"`
  writeFileSync(csvPath, `${columns.join(',')}\n${inventory.map((row) => columns.map((key) => escape(row[key])).join(',')).join('\n')}\n`)
}

assertDevelopmentSafety()
ensureOutput()
const browser = await chromium.launch({ headless: true })
let adminContext
let originals
const published = []

try {
  if (!COMPONENTS_ONLY) await captureEmptyStates(browser)
  adminContext = await makeContext(browser, variants[0], true)
  const admin = await adminContext.newPage()
  await admin.goto('/admin', { waitUntil: 'domcontentloaded' })
  if (new URL(admin.url()).pathname.includes('/login')) throw new Error('Authenticated Development session expired.')
  originals = Object.fromEntries(await Promise.all(Object.entries(records).map(async ([key, record]) => [key, await assertRecord(admin, record)])))

  await patchRecord(admin, records.service, { _status: 'published' })
  published.push(records.service)
  await patchRecord(admin, records.article, { _status: 'published' })
  published.push(records.article)
  await patchRecord(admin, records.project, { _status: 'published', featured: true, publicationApproved: true })
  published.push(records.project)
  await patchRecord(admin, records.job, { _status: 'published', jobStatus: 'open' })
  published.push(records.job)

  if (!COMPONENTS_ONLY) {
    for (const variant of variants) {
      const context = await makeContext(browser, variant)
      const page = await context.newPage()
      for (const [name, route] of routes) await capturePage(page, variant, name, route)
      await context.close()
    }
  }
  await captureComponents(browser)
  await captureApplicationForm(browser)
} finally {
  try {
    if (adminContext && originals) {
      const admin = adminContext.pages()[0] ?? await adminContext.newPage()
      for (const record of [records.project, records.article, records.job, records.service]) {
        if (published.includes(record)) await unpublish(admin, record)
      }
      await patchRecord(admin, records.project, { featured: originals.project.featured, publicationApproved: originals.project.publicationApproved })
      await patchRecord(admin, records.job, { jobStatus: originals.job.jobStatus })
      for (const record of Object.values(records)) {
        const response = await fetch(`${BASE_URL}/api/${record.collection}/${record.id}?depth=0`)
        if (response.status !== 404) throw new Error(`${record.collection} remained publicly readable after rollback.`)
      }
      for (const route of ['/services/website-design-development', '/work/demo-concept-business-website', '/insights/what-makes-a-business-website-effective', '/careers/sample-frontend-developer']) {
        const response = await fetch(`${BASE_URL}${route}`)
        if (response.status !== 404) throw new Error(`${route} remained publicly rendered after rollback.`)
      }
    }
  } finally {
    await adminContext?.close()
    await browser.close()
    addInventory({ path: '', reason: 'No dedicated loading UI is implemented; no artificial loading screenshot was created.', route: '', status: 'not-applicable', surface: 'public-loading-state' })
    writeInventory()
  }
}

const failed = inventory.filter((entry) => entry.status === 'failed' || entry.status === 'captured-with-findings')
console.log(`Public visual audit captured ${inventory.filter((entry) => entry.status === 'captured').length} items; findings: ${failed.length}.`)
if (failed.length) process.exitCode = 1
