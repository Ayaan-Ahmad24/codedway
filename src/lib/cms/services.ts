import 'server-only'

import { cache } from 'react'

import type { GlyphName } from '@/components/studio/Glyph'
import { codeMenuEntry, type NavigationIconName } from '@/config/navigation'
import { getServiceExtras, type ServiceExtras } from '@/config/service-extras'
import { getServicePage, servicePages, type ServiceIcon, type ServicePage } from '@/config/service-pages'
import { serviceOffers, type ServiceOffer } from '@/config/site'
import { getPublishedServices } from '@/lib/cms/public-content'
import type { Service } from '@/payload-types'

/**
 * One service as every public surface renders it: the offer (list, homepage,
 * footer), the long page, the optional extra sections and its menu entry.
 *
 * Published CMS Services replace the code catalogue as a whole, so editors can
 * add, reorder or withdraw services. Inside a CMS Service, an empty field falls
 * back to the code text for the same slug, so a half-filled entry still renders
 * a complete page.
 */
export interface ServiceView {
  readonly offer: ServiceOffer
  readonly page: ServicePage
  readonly extras?: ServiceExtras
  readonly menu: { readonly group: 'build' | 'grow'; readonly text: string; readonly icon: NavigationIconName }
  readonly seo?: { readonly title?: string; readonly description?: string; readonly noIndex: boolean }
  readonly updatedAt?: string
}

function staticView(offer: ServiceOffer): ServiceView | null {
  const page = getServicePage(offer.slug)
  if (!page) return null
  return {
    extras: getServiceExtras(offer.slug),
    menu: { group: codeMenuEntry(offer.slug)?.group ?? 'build', icon: page.icon, text: codeMenuEntry(offer.slug)?.text ?? offer.summary },
    offer,
    page,
  }
}

export const staticServiceViews: readonly ServiceView[] = serviceOffers
  .map(staticView)
  .filter((view): view is ServiceView => view !== null)

const items = <T, R>(value: readonly T[] | null | undefined, map: (item: T) => R, fallback: readonly R[] | undefined) =>
  value && value.length ? value.map(map) : (fallback ?? [])

const text = (value: string | null | undefined, fallback: string | undefined) => value?.trim() || fallback || ''

function cmsView(service: Service, slugById: ReadonlyMap<number, string>): ServiceView {
  const slug = service.slug ?? String(service.id)
  const base = staticServiceViews.find((view) => view.offer.slug === slug)
  const icon = (service.icon ?? base?.page.icon ?? 'web') as ServiceIcon
  const stack = items(service.technologies, (item) => item.name, base?.offer.stack)

  const offer: ServiceOffer = {
    deliverables: items(service.deliverables, (item) => item.item, base?.offer.deliverables),
    name: service.name,
    slug,
    stack,
    summary: service.summary,
    timeline: text(service.timeline, base?.offer.timeline),
  }

  const related = (service.related ?? [])
    .map((item) => (typeof item === 'object' ? item.slug : slugById.get(item)))
    .filter((value): value is string => Boolean(value))

  const page: ServicePage = {
    faqs: items(service.faqs, (item) => ({ answer: item.answer, question: item.question }), base?.page.faqs),
    headline: text(service.headline, base?.page.headline) || service.name,
    icon,
    idealFor: items(service.capabilities, (item) => item.item, base?.page.idealFor),
    intro: text(service.description, base?.page.intro),
    outcomes: items(service.outcomes, (item) => ({ text: item.text, title: item.title }), base?.page.outcomes),
    phases: items(service.phases, (item) => ({ duration: item.duration, text: item.text, title: item.title }), base?.page.phases),
    related: related.length ? related : (base?.page.related ?? []),
    slug,
  }

  const problems = items(service.problems, (item) => ({ fix: item.fix, problem: item.problem }), base?.extras?.problems)
  const examples = items(
    service.examples,
    (item) => ({ icon: item.icon as GlyphName, text: item.text, title: item.title }),
    base?.extras?.examples,
  )
  const handover = items(service.handover, (item) => item.item, base?.extras?.handover)
  const tools = items(service.tools, (item) => item.name, base?.extras?.tools ?? stack)
  const extras = problems.length || examples.length || handover.length ? { examples, handover, problems, tools } : undefined

  return {
    extras,
    menu: {
      group: service.menuGroup ?? base?.menu.group ?? 'build',
      icon,
      text: text(service.menuText, base?.menu.text) || service.summary,
    },
    offer,
    page,
    seo: {
      description: service.seo?.description ?? undefined,
      noIndex: Boolean(service.seo?.noIndex),
      title: service.seo?.title ?? undefined,
    },
    updatedAt: service.updatedAt,
  }
}

/** Every service in display order: published CMS Services, or the code catalogue when none are published. */
export const getServiceCatalog = cache(async (): Promise<readonly ServiceView[]> => {
  try {
    const services = await getPublishedServices()
    if (!services.length) return staticServiceViews
    const slugById = new Map(services.map((service) => [service.id, service.slug ?? String(service.id)]))
    return services.map((service) => cmsView(service, slugById))
  } catch {
    return staticServiceViews
  }
})

export async function getServiceView(slug: string) {
  const catalog = await getServiceCatalog()
  return catalog.find((view) => view.offer.slug === slug) ?? null
}

/** Code slugs, for static generation; CMS-only slugs render on demand. */
export const staticServiceSlugs = servicePages.map((page) => page.slug)
