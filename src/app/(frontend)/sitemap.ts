import type { MetadataRoute } from 'next'

import { getPublishedArticles, getPublishedJobs, getPublishedProjects } from '@/lib/cms/public-content'
import { getServiceCatalog } from '@/lib/cms/services'
import { guides } from '@/content/guides'
import { getSiteUrl } from '@/lib/env'

export const revalidate = 60

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl()
  const [services, projects, articles, jobs] = await Promise.all([
    getServiceCatalog(),
    getPublishedProjects(),
    getPublishedArticles(),
    getPublishedJobs(),
  ])
  const entries: MetadataRoute.Sitemap = [
    {
      url: siteUrl,
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `${siteUrl}/services`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${siteUrl}/about`,
      changeFrequency: 'yearly',
      priority: 0.6,
    },
    {
      url: `${siteUrl}/contact`,
      changeFrequency: 'yearly',
      priority: 0.7,
    },
  ]

  // Codedway's guides, shown at /insights until CMS articles exist.
  if (articles.length === 0) {
    entries.push({ url: `${siteUrl}/insights`, changeFrequency: 'weekly', priority: 0.7 })
    entries.push(
      ...guides.map((guide) => ({
        url: `${siteUrl}/insights/${guide.slug}`,
        lastModified: new Date(guide.publishedAt),
        changeFrequency: 'monthly' as const,
        priority: 0.6,
      })),
    )
  }

  entries.push(
    ...services
      .filter((view) => !view.seo?.noIndex)
      .map((view) => ({
        url: `${siteUrl}/services/${view.offer.slug}`,
        ...(view.updatedAt ? { lastModified: new Date(view.updatedAt) } : {}),
        changeFrequency: 'monthly' as const,
        priority: 0.8,
      })),
  )

  if (projects.length > 0) {
    entries.push({
      url: `${siteUrl}/work`,
      changeFrequency: 'monthly',
      priority: 0.8,
    })
    entries.push(
      ...projects
        .filter((project) => !project.seo?.noIndex)
        .map((project) => ({
          url: `${siteUrl}/work/${project.slug}`,
          lastModified: new Date(project.updatedAt),
          changeFrequency: 'monthly' as const,
          priority: project.featured ? 0.8 : 0.7,
        })),
    )
  }

  if (articles.length > 0) {
    entries.push({
      url: `${siteUrl}/insights`,
      changeFrequency: 'weekly',
      priority: 0.8,
    })
    entries.push(
      ...articles
        .filter((article) => !article.seo?.noIndex)
        .map((article) => ({
          url: `${siteUrl}/insights/${article.slug}`,
          lastModified: new Date(article.updatedAt),
          changeFrequency: 'monthly' as const,
          priority: article.featured ? 0.8 : 0.7,
        })),
    )
  }

  if (jobs.length > 0) {
    entries.push({
      url: `${siteUrl}/careers`,
      changeFrequency: 'weekly',
      priority: 0.7,
    })
    entries.push(
      ...jobs
        .filter((job) => !job.seo?.noIndex)
        .map((job) => ({
          url: `${siteUrl}/careers/${job.slug}`,
          lastModified: new Date(job.updatedAt),
          changeFrequency: 'weekly' as const,
          priority: 0.7,
        })),
    )
  }

  return entries
}
