import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { ServiceDetail } from '@/components/services/ServiceDetail'
import { getPublishedServiceBySlug } from '@/lib/cms/public-content'
import { getSiteUrl } from '@/lib/env'

interface ServicePageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params
  const service = await getPublishedServiceBySlug(slug)
  if (!service) notFound()

  const title = service.seo?.title || service.name
  const description = service.seo?.description || service.summary
  const canonical = `/services/${service.slug}`
  return {
    title,
    description,
    alternates: { canonical },
    robots: service.seo?.noIndex ? { follow: false, index: false } : undefined,
    openGraph: { title, description, type: 'website', url: canonical },
    twitter: { card: 'summary_large_image', description, title },
  }
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params
  const service = await getPublishedServiceBySlug(slug)
  if (!service) notFound()

  const pageUrl = `${getSiteUrl()}/services/${service.slug}`
  const graph: Array<Record<string, unknown>> = [
    {
      '@type': 'Service',
      '@id': `${pageUrl}#service`,
      name: service.name,
      description: service.summary,
      url: pageUrl,
      provider: { '@type': 'Organization', name: 'Codedway', url: getSiteUrl() },
    },
  ]
  if (service.faqs?.length) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      mainEntity: service.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    })
  }
  const structuredData = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('<', '\\u003c')

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: structuredData }} type="application/ld+json" />
      <ServiceDetail service={service} />
    </>
  )
}

