import { expect, type Page } from '@playwright/test'

type ServiceInput = {
  capability: string
  category: string
  deliverable: string
  description: string
  name: string
  slug: string
  summary: string
}

type ProjectInput = {
  description: string
  scope: string
  serviceName: string
  slug: string
  summary: string
  title: string
}

type TestimonialInput = {
  clientName: string
  company: string
  projectTitle: string
  quote: string
  role: string
}

async function chooseOption(page: Page, selector: string, label: string) {
  const combobox = page.locator(selector).getByRole('combobox')
  await combobox.click()
  await combobox.fill(label)
  await page.getByRole('option', { name: label, exact: true }).click()
}

async function addArrayRow(page: Page, selector: string) {
  await page.locator(selector).getByRole('button', { name: /^Add / }).click()
}

async function check(page: Page, name: string) {
  const input = page.locator(`input[name="${name}"]`)
  if (!(await input.isChecked())) await input.check()
}

export async function fillService(page: Page, input: ServiceInput) {
  await page.locator('#field-name').fill(input.name)
  await page.locator('#field-slug').fill(input.slug)
  await page.locator('#field-summary').fill(input.summary)
  await page.locator('#field-description').fill(input.description)
  await chooseOption(page, '#field-category', input.category)
  await addArrayRow(page, '#field-capabilities')
  await page.locator('#field-capabilities__0__item').fill(input.capability)
  await addArrayRow(page, '#field-deliverables')
  await page.locator('#field-deliverables__0__item').fill(input.deliverable)
}

export async function fillProject(page: Page, input: ProjectInput) {
  await page.locator('#field-title').fill(input.title)
  await page.locator('#field-slug').fill(input.slug)
  await page.locator('#field-summary').fill(input.summary)
  await page.locator('#field-description').fill(input.description)
  await addArrayRow(page, '#field-scope')
  await page.locator('#field-scope__0__item').fill(input.scope)
  await chooseOption(page, '#field-relatedServices', input.serviceName)
}

export async function approveProject(page: Page) {
  await check(page, 'publicationApproved')
  await check(page, 'featured')
}

export async function fillTestimonial(page: Page, input: TestimonialInput) {
  await page.locator('#field-clientName').fill(input.clientName)
  await page.locator('#field-role').fill(input.role)
  await page.locator('#field-company').fill(input.company)
  await page.locator('#field-quote').fill(input.quote)
  await chooseOption(page, '#field-project', input.projectTitle)
}

export async function approveTestimonial(page: Page) {
  await check(page, 'approvalConfirmed')
  await check(page, 'featured')
}

function currentCollection(page: Page) {
  const collection = new URL(page.url()).pathname.match(/\/admin\/collections\/([^/]+)/)?.[1]
  if (!collection) throw new Error('Could not determine the active Payload collection.')
  return collection
}

function isCollectionMutation(page: Page, candidateURL: string, method: string) {
  const path = new URL(candidateURL).pathname
  const endpoint = `/api/${currentCollection(page)}`
  return (path === endpoint || path.startsWith(`${endpoint}/`)) && ['POST', 'PATCH', 'DELETE'].includes(method)
}

async function waitForMutation(page: Page, action: () => Promise<void>) {
  const response = page.waitForResponse(
    (candidate) => isCollectionMutation(page, candidate.url(), candidate.request().method()),
  )
  await action()
  const result = await response
  if (!result.ok()) {
    const payload = (await result.json().catch(() => ({}))) as {
      errors?: Array<{ data?: { errors?: Array<{ message?: string; path?: string }> }; message?: string }>
    }
    const messages = payload.errors
      ?.flatMap((error) => [error.message, ...(error.data?.errors?.map((field) => `${field.path}: ${field.message}`) ?? [])])
      .filter(Boolean)
      .join('; ')
    throw new Error(`Payload mutation failed with ${result.status()}${messages ? `: ${messages}` : ''}`)
  }
  return result
}

export async function saveDraft(page: Page) {
  const collection = currentCollection(page)
  const result = await waitForMutation(page, () => page.locator('#action-save-draft').click())
  const body = (await result.json()) as { doc?: { id?: number | string } }
  const responseID = body.doc?.id == null ? undefined : String(body.doc.id)
  if (new URL(page.url()).pathname.endsWith('/create')) {
    if (responseID) {
      await page.goto(`/admin/collections/${collection}/${responseID}`)
    }
  }
  await expect
    .poll(() => new URL(page.url()).pathname)
    .toMatch(/\/admin\/collections\/[^/]+\/(?!create$)[^/]+$/)
  const routeID = currentDocumentId(page)
  expect(routeID).toBe(responseID ?? routeID)
  return responseID ?? routeID
}

export async function expectUnpublishError(page: Page, message: string) {
  const response = page.waitForResponse(
    (candidate) => isCollectionMutation(page, candidate.url(), candidate.request().method()),
  )
  await runDocumentAction(page, '#action-unpublish')
  const result = await response
  expect(result.status()).toBe(400)
  expect(JSON.stringify(await result.json())).toContain(message)
}

export async function publish(page: Page) {
  await waitForMutation(page, () => page.locator('#action-save').click())
}

export async function expectPublishError(page: Page, message: string) {
  const response = page.waitForResponse(
    (candidate) =>
      isCollectionMutation(page, candidate.url(), candidate.request().method()) &&
      ['POST', 'PATCH'].includes(candidate.request().method()),
  )
  await page.locator('#action-save').click()
  const result = await response
  expect(result.status()).toBeGreaterThanOrEqual(400)
  expect(JSON.stringify(await result.json())).toContain(message)
}

async function runDocumentAction(page: Page, actionSelector: string) {
  await page.locator('.doc-controls__popup .popup-button').click()
  await page.locator(actionSelector).click()
  const confirmation = page.locator('#confirm-action')
  if (await confirmation.isVisible()) await confirmation.click()
}

export async function unpublish(page: Page) {
  await waitForMutation(page, () => runDocumentAction(page, '#action-unpublish'))
}

export async function deleteDocument(page: Page) {
  await waitForMutation(page, () => runDocumentAction(page, '#action-delete'))
  await expect(page).toHaveURL(/\/admin\/collections\/[^/]+$/)
}

export function currentDocumentId(page: Page) {
  const match = new URL(page.url()).pathname.match(/\/admin\/collections\/[^/]+\/([^/]+)$/)
  if (!match || match[1] === 'create') throw new Error('Could not determine the QA document id from the admin URL.')
  return match[1]
}
