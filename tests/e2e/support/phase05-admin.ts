import type { Page } from '@playwright/test'

type ArticleInput = {
  body: string
  category: string
  excerpt: string
  slug: string
  title: string
}

type JobInput = {
  deadline: string
  department: string
  description: string
  employmentType: string
  location: string
  requirement: string
  responsibility: string
  slug: string
  title: string
  workMode: string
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

async function fillRichText(page: Page, _selector: string, value: string) {
  // Each Phase 05 editor screen contains one Lexical document field. Payload's
  // Lexical wrapper does not retain the ordinary `#field-*` id on every view.
  const editor = page.locator('.ContentEditable__root[contenteditable="true"]').first()
  await editor.waitFor({ state: 'visible', timeout: 15_000 })
  await editor.fill(value)
}

export async function waitForRichTextEditor(page: Page) {
  await page.locator('.ContentEditable__root[contenteditable="true"]').first().waitFor({
    state: 'visible',
    timeout: 15_000,
  })
}

export async function fillArticle(page: Page, input: ArticleInput) {
  await page.locator('#field-title').fill(input.title)
  await page.locator('#field-slug').fill(input.slug)
  await page.locator('#field-excerpt').fill(input.excerpt)
  await fillRichText(page, '#field-body', input.body)
  await page.locator('#field-category').fill(input.category)
}

export async function fillArticleMedia(
  page: Page,
  field: 'featuredImage' | 'openGraphImage',
  input: { alt: string; height: number; url: string; width: number },
) {
  const selector = `#field-${field}`
  await addArrayRow(page, selector)
  await page.locator(`#field-${field}__0__url`).fill(input.url)
  await page.locator(`#field-${field}__0__alt`).fill(input.alt)
  await page.locator(`#field-${field}__0__width`).fill(String(input.width))
  await page.locator(`#field-${field}__0__height`).fill(String(input.height))
}

export async function confirmArticleMediaRights(
  page: Page,
  field: 'featuredImage' | 'openGraphImage',
) {
  await page.locator(`input[name="${field}.0.rightsConfirmed"]`).check()
}

export async function fillJob(page: Page, input: JobInput) {
  await page.locator('#field-title').fill(input.title)
  await page.locator('#field-slug').fill(input.slug)
  await page.locator('#field-department').fill(input.department)
  await chooseOption(page, '#field-employmentType', input.employmentType)
  await page.locator('#field-location').fill(input.location)
  await chooseOption(page, '#field-workMode', input.workMode)
  await fillRichText(page, '#field-description', input.description)
  await addArrayRow(page, '#field-responsibilities')
  await page.locator('#field-responsibilities__0__item').fill(input.responsibility)
  await addArrayRow(page, '#field-requirements')
  await page.locator('#field-requirements__0__item').fill(input.requirement)
  await page.locator('#field-applicationDeadline input').first().fill(input.deadline)
  await page.keyboard.press('Escape')
}

export async function setJobStatus(page: Page, label: 'Closed' | 'Open') {
  await chooseOption(page, '#field-jobStatus', label)
}

export async function setJobDeadline(page: Page, value: string) {
  await page.locator('#field-applicationDeadline input').first().fill(value)
  await page.keyboard.press('Escape')
}

export async function setPublishedAt(page: Page, value: string) {
  await page.locator('#field-publishedAt input').first().fill(value)
}
