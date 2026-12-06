import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { WorkDetail } from '@/components/work/WorkDetail'
import {
  getPublishedProjectBySlug,
  getPublishedServicesByIds,
} from '@/lib/cms/public-content'
import { getSiteUrl } from '@/lib/env'

interface WorkPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: WorkPageProps): Promise<Metadata> {
  const { slug } = await params
  const project = await getPublishedProjectBySlug(slug)
  if (!project) notFound()

  const title = project.seo?.title || project.title
  const description = project.seo?.description || project.summary
  const canonical = `/work/${project.slug}`
  return {
    title,
    description,
    alternates: { canonical },
    robots: project.seo?.noIndex ? { follow: false, index: false } : undefined,
    openGraph: { title, description, type: 'article', url: canonical },
    twitter: { card: 'summary_large_image', description, title },
  }
}

export default async function WorkPage({ params }: WorkPageProps) {
  const { slug } = await params
  const project = await getPublishedProjectBySlug(slug)
  if (!project) notFound()

  const relatedServiceIds = (project.relatedServices ?? []).map((service) =>
    typeof service === 'number' ? service : service.id,
  )
  const relatedServices = await getPublishedServicesByIds(relatedServiceIds)
  const pageUrl = `${getSiteUrl()}/work/${project.slug}`
  const structuredData = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    '@id': `${pageUrl}#case-study`,
    name: project.title,
    description: project.summary,
    url: pageUrl,
    author: { '@type': 'Organization', name: 'Codedway', url: getSiteUrl() },
  }).replaceAll('<', '\\u003c')

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: structuredData }} type="application/ld+json" />
      <WorkDetail project={project} relatedServices={relatedServices} />
    </>
  )
}

