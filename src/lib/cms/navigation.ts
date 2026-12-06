import 'server-only'

import type { NavigationIconName, ServiceCategory } from '@/config/navigation'
import {
  getOpenJobs,
  getPublishedArticles,
  getPublishedProjects,
  getPublishedServices,
} from '@/lib/cms/public-content'

const categoryPresentation: Record<
  'design' | 'engineering' | 'platforms' | 'strategy',
  { icon: NavigationIconName; title: string }
> = {
  strategy: { icon: 'compass', title: 'Shape the right product' },
  design: { icon: 'pen-tool', title: 'Create useful experiences' },
  engineering: { icon: 'code', title: 'Build for lasting value' },
  platforms: { icon: 'layers', title: 'Connect platforms and systems' },
}

export interface PublicNavigationContent {
  hasOpenJobs: boolean
  hasPublishedInsights: boolean
  hasPublishedWork: boolean
  serviceCategories: ServiceCategory[]
}

export async function getPublicNavigationContent(): Promise<PublicNavigationContent> {
  try {
    const [services, projects, articles, jobs] = await Promise.all([
      getPublishedServices(),
      getPublishedProjects(),
      getPublishedArticles(),
      getOpenJobs(),
    ])
    const groups = new Map<string, ServiceCategory>()

    for (const service of services) {
      const presentation = categoryPresentation[service.category]
      const current = groups.get(presentation.title)
      const item = {
        description: service.summary,
        href: `/services/${service.slug}`,
        icon: presentation.icon,
        label: service.name,
      }
      groups.set(
        presentation.title,
        current
          ? { ...current, items: [...current.items, item] }
          : { title: presentation.title, items: [item] },
      )
    }

    return {
      hasOpenJobs: jobs.length > 0,
      hasPublishedInsights: articles.length > 0,
      hasPublishedWork: projects.length > 0,
      serviceCategories: Array.from(groups.values()),
    }
  } catch {
    return {
      hasOpenJobs: false,
      hasPublishedInsights: false,
      hasPublishedWork: false,
      serviceCategories: [],
    }
  }
}

