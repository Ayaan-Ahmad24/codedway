/**
 * Copies the code service catalogue (src/config/site.ts, service-pages.ts,
 * service-extras.ts and the menu lines in navigation.ts) into the CMS as
 * published Services, so editors can change them in the admin.
 *
 * Safe to run again: a service whose slug already exists is left untouched,
 * so editor changes are never overwritten. Related services are linked only
 * on services this run created.
 *
 *   pnpm payload run src/scripts/seed-services.ts            (dry run)
 *   pnpm payload run src/scripts/seed-services.ts -- --write
 */
import { getPayload } from 'payload'

import { codeMenuEntry } from '@/config/navigation'
import { getServiceExtras } from '@/config/service-extras'
import { getServicePage } from '@/config/service-pages'
import { serviceOffers } from '@/config/site'
import type { Service } from '@/payload-types'
import config from '@payload-config'

const categoryBySlug: Record<string, Service['category']> = {
  'ai-features': 'engineering',
  care: 'platforms',
  ecommerce: 'platforms',
  'mobile-apps': 'engineering',
  'product-design': 'design',
  'web-apps': 'engineering',
}

type ExampleIcon = NonNullable<Service['examples']>[number]['icon']

const write = process.argv.includes('--write')
const payload = await getPayload({ config })
const context = { skipRevalidation: true }
const created = new Map<string, number>()
const ids = new Map<string, number>()

for (const [index, offer] of serviceOffers.entries()) {
  const page = getServicePage(offer.slug)
  if (!page) continue
  const existing = await payload.find({
    collection: 'services',
    depth: 0,
    draft: true,
    limit: 1,
    overrideAccess: true,
    where: { slug: { equals: offer.slug } },
  })
  if (existing.docs[0]) {
    ids.set(offer.slug, existing.docs[0].id)
    payload.logger.info(`skip ${offer.slug}: already in the CMS (${existing.docs[0]._status ?? 'draft'})`)
    continue
  }
  const extras = getServiceExtras(offer.slug)
  const menu = codeMenuEntry(offer.slug)
  const data = {
    _status: 'published' as const,
    capabilities: page.idealFor.map((item) => ({ item })),
    category: categoryBySlug[offer.slug] ?? 'engineering',
    deliverables: offer.deliverables.map((item) => ({ item })),
    description: page.intro,
    examples: extras?.examples.map((item) => ({ icon: item.icon as ExampleIcon, text: item.text, title: item.title })) ?? [],
    faqs: page.faqs.map((item) => ({ answer: item.answer, question: item.question })),
    featured: false,
    handover: extras?.handover.map((item) => ({ item })) ?? [],
    headline: page.headline,
    icon: page.icon,
    menuGroup: menu?.group ?? 'build',
    menuText: menu?.text,
    name: offer.name,
    outcomes: page.outcomes.map((item) => ({ text: item.text, title: item.title })),
    phases: page.phases.map((item) => ({ duration: item.duration, text: item.text, title: item.title })),
    problems: extras?.problems.map((item) => ({ fix: item.fix, problem: item.problem })) ?? [],
    slug: offer.slug,
    sortOrder: (index + 1) * 10,
    summary: offer.summary,
    technologies: offer.stack.map((name) => ({ name })),
    timeline: offer.timeline,
    tools: extras?.tools.map((name) => ({ name })) ?? [],
  }
  if (!write) {
    payload.logger.info(`would create ${offer.slug} (${data.outcomes.length} outcomes, ${data.phases.length} phases, ${data.faqs.length} FAQs)`)
    continue
  }
  const doc = await payload.create({ collection: 'services', context, data, overrideAccess: true })
  created.set(offer.slug, doc.id)
  ids.set(offer.slug, doc.id)
  payload.logger.info(`created ${offer.slug} (#${doc.id})`)
}

for (const [slug, id] of created) {
  const related = (getServicePage(slug)?.related ?? []).map((item) => ids.get(item)).filter((value): value is number => Boolean(value))
  if (!related.length) continue
  await payload.update({ collection: 'services', context, data: { _status: 'published', related }, id, overrideAccess: true })
  payload.logger.info(`linked ${slug} to ${related.length} related services`)
}

payload.logger.info(write ? `done: ${created.size} created` : 'dry run: nothing written (add -- --write)')
process.exit(0)
