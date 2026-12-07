import 'server-only'

import { type ServiceCategory, serviceCategories as fallbackCategories } from '@/config/navigation'
import { guides } from '@/content/guides'
import { getOpenJobs, getPublishedArticles, getPublishedProjects } from '@/lib/cms/public-content'
import { getServiceCatalog } from '@/lib/cms/services'

const groupTitles = { build: 'Build your product', grow: 'Shape and grow it' } as const

export interface PublicNavigationContent {
  hasOpenJobs: boolean
  hasPublishedInsights: boolean
  hasPublishedWork: boolean
  serviceCategories: ServiceCategory[]
}

/** Copies the read-only config into the mutable shape the menus take. */
function cloneCategory(category: (typeof fallbackCategories)[number]): ServiceCategory {
  return { title: category.title, items: category.items.map((item) => ({ ...item })) }
}

export async function getPublicNavigationContent(): Promise<PublicNavigationContent> {
  try {
    const [services, projects, articles, jobs] = await Promise.all([
      getServiceCatalog(),
      getPublishedProjects(),
      getPublishedArticles(),
      getOpenJobs(),
    ])
    const groups: ServiceCategory[] = (['build', 'grow'] as const)
      .map((group) => ({
        title: groupTitles[group],
        items: services
          .filter((view) => view.menu.group === group)
          .map((view) => ({
            description: view.menu.text,
            href: `/services/${view.offer.slug}`,
            icon: view.menu.icon,
            label: view.offer.name,
          })),
      }))
      .filter((group) => group.items.length > 0)

    return {
      hasOpenJobs: jobs.length > 0,
      hasPublishedInsights: articles.length > 0 || guides.length > 0,
      hasPublishedWork: projects.length > 0,
      serviceCategories: groups.length ? groups : fallbackCategories.map(cloneCategory),
    }
  } catch {
    return {
      hasOpenJobs: false,
      hasPublishedInsights: guides.length > 0,
      hasPublishedWork: false,
      serviceCategories: fallbackCategories.map(cloneCategory),
    }
  }
}

