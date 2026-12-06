import 'server-only'

import { unstable_cache } from 'next/cache'
import { cache } from 'react'
import { getPayload } from 'payload'

import type { Article, Job, Project, Service, Testimonial } from '@/payload-types'
import { isJobAcceptingApplications } from '@/lib/cms/jobs'
import config from '@payload-config'

const getPayloadClient = cache(() => getPayload({ config }))

const publishedFilter = {
  _status: {
    equals: 'published' as const,
  },
}

export const getPublishedServices = unstable_cache(
  async (): Promise<Service[]> => {
    const payload = await getPayloadClient()
    const result = await payload.find({
      collection: 'services',
      depth: 0,
      draft: false,
      limit: 100,
      overrideAccess: false,
      pagination: false,
      sort: ['sortOrder', 'name'],
      where: publishedFilter,
    })
    return result.docs
  },
  ['published-services'],
  { tags: ['services'] },
)

export const getPublishedServiceBySlug = unstable_cache(
  async (slug: string): Promise<Service | null> => {
    const payload = await getPayloadClient()
    const result = await payload.find({
      collection: 'services',
      depth: 0,
      draft: false,
      limit: 1,
      overrideAccess: false,
      pagination: false,
      where: {
        and: [publishedFilter, { slug: { equals: slug } }],
      },
    })
    return result.docs[0] ?? null
  },
  ['published-service-by-slug'],
  { tags: ['services'] },
)

export const getPublishedProjects = unstable_cache(
  async (): Promise<Project[]> => {
    const payload = await getPayloadClient()
    const result = await payload.find({
      collection: 'projects',
      depth: 0,
      draft: false,
      limit: 100,
      overrideAccess: false,
      pagination: false,
      sort: ['sortOrder', 'title'],
      where: publishedFilter,
    })
    return result.docs
  },
  ['published-projects'],
  { tags: ['projects'] },
)

export const getPublishedProjectBySlug = unstable_cache(
  async (slug: string): Promise<Project | null> => {
    const payload = await getPayloadClient()
    const result = await payload.find({
      collection: 'projects',
      depth: 0,
      draft: false,
      limit: 1,
      overrideAccess: false,
      pagination: false,
      where: {
        and: [publishedFilter, { slug: { equals: slug } }],
      },
    })
    return result.docs[0] ?? null
  },
  ['published-project-by-slug'],
  { tags: ['projects'] },
)

export const getPublishedTestimonials = unstable_cache(
  async (): Promise<Testimonial[]> => {
    const payload = await getPayloadClient()
    const result = await payload.find({
      collection: 'testimonials',
      depth: 0,
      draft: false,
      limit: 100,
      overrideAccess: false,
      pagination: false,
      sort: ['sortOrder', 'clientName'],
      where: publishedFilter,
    })
    return result.docs
  },
  ['published-testimonials'],
  { tags: ['testimonials'] },
)

export const getPublishedArticles = unstable_cache(
  async (): Promise<Article[]> => {
    const payload = await getPayloadClient()
    const result = await payload.find({
      collection: 'articles',
      depth: 0,
      draft: false,
      limit: 100,
      overrideAccess: false,
      pagination: false,
      sort: ['-publishedAt', 'title'],
      where: publishedFilter,
    })
    return result.docs
  },
  ['published-articles'],
  { tags: ['articles'] },
)

export const getPublishedArticleBySlug = unstable_cache(
  async (slug: string): Promise<Article | null> => {
    const payload = await getPayloadClient()
    const result = await payload.find({
      collection: 'articles',
      depth: 0,
      draft: false,
      limit: 1,
      overrideAccess: false,
      pagination: false,
      where: {
        and: [publishedFilter, { slug: { equals: slug } }],
      },
    })
    return result.docs[0] ?? null
  },
  ['published-article-by-slug'],
  { tags: ['articles'] },
)

export async function getPublishedArticlesPage({
  category,
  limit = 9,
  page = 1,
}: {
  category?: string
  limit?: number
  page?: number
} = {}) {
  const payload = await getPayloadClient()
  const safeLimit = Math.min(Math.max(Math.trunc(limit), 1), 24)
  const safePage = Math.max(Math.trunc(page), 1)
  return payload.find({
    collection: 'articles',
    depth: 0,
    draft: false,
    limit: safeLimit,
    overrideAccess: false,
    page: safePage,
    sort: ['-publishedAt', 'title'],
    where: category
      ? { and: [publishedFilter, { category: { equals: category.slice(0, 80) } }] }
      : publishedFilter,
  })
}

export async function getRelatedPublishedArticles(
  article: Pick<Article, 'category' | 'id'>,
  limit = 3,
) {
  const articles = await getPublishedArticles()
  return articles
    .filter((candidate) => candidate.id !== article.id && candidate.category === article.category)
    .slice(0, Math.min(Math.max(limit, 0), 6))
}

export const getPublishedJobs = unstable_cache(
  async (): Promise<Job[]> => {
    const payload = await getPayloadClient()
    const result = await payload.find({
      collection: 'jobs',
      depth: 0,
      draft: false,
      limit: 100,
      overrideAccess: false,
      pagination: false,
      sort: ['department', 'title'],
      where: publishedFilter,
    })
    return result.docs
  },
  ['published-jobs'],
  { revalidate: 60, tags: ['jobs'] },
)

export const getPublishedJobBySlug = unstable_cache(
  async (slug: string): Promise<Job | null> => {
    const payload = await getPayloadClient()
    const result = await payload.find({
      collection: 'jobs',
      depth: 0,
      draft: false,
      limit: 1,
      overrideAccess: false,
      pagination: false,
      where: {
        and: [publishedFilter, { slug: { equals: slug } }],
      },
    })
    return result.docs[0] ?? null
  },
  ['published-job-by-slug'],
  { revalidate: 60, tags: ['jobs'] },
)

export async function getOpenJobs(now: Date = new Date()) {
  const jobs = await getPublishedJobs()
  return jobs.filter((job) => isJobAcceptingApplications(job, now))
}

export async function getPublishedServicesByIds(ids: number[]) {
  if (ids.length === 0) return []
  const payload = await getPayloadClient()
  const result = await payload.find({
    collection: 'services',
    depth: 0,
    draft: false,
    limit: ids.length,
    overrideAccess: false,
    pagination: false,
    sort: ['sortOrder', 'name'],
    where: {
      and: [publishedFilter, { id: { in: ids } }],
    },
  })
  return result.docs
}

