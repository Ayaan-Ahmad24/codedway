import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { ServiceDetail } from '@/components/services/ServiceDetail'
import { StaticServicePage } from '@/components/services/StaticServicePage'
import { getServicePage, servicePages } from '@/config/service-pages'
import { serviceOffers } from '@/config/site'
import { getPublishedServiceBySlug } from '@/lib/cms/public-content'
import { getSiteUrl } from '@/lib/env'

interface ServicePageProps {
  params: Promise<{ slug: string }>
}

/** The code-defined page for a slug, when the CMS has no published Service for it. */
function getStaticService(slug: string) {
  const page = getServicePage(slug)
  const offer = serviceOffers.find((item) => item.slug === slug)
  return page && offer ? { offer, page } : null
}

export function generateStaticParams() {
  return servicePages.map((page) => ({ slug: page.slug }))
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params
  const service = await getPublishedServiceBySlug(slug)
  if (!service) {
    const fallback = getStaticService(slug)
    if (!fallback) notFound()
    const title = `${fallback.offer.name} | Software studio in Pakistan`
    const description = fallback.page.intro
    const canonical = `/services/${slug}`
    return {
      title: { absolute: `${title} | Codedway` },
      description,
      alternates: { canonical },
      openGraph: { title, description, type: 'website', url: canonical },
      twitter: { card: 'summary_large_image', description, title },
    }
  }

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

function staticStructuredData(slug: string, fallback: NonNullable<ReturnType<typeof getStaticService>>) {
  const siteUrl = getSiteUrl()
  const pageUrl = `${siteUrl}/services/${slug}`
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: fallback.offer.name,
        description: fallback.page.intro,
        serviceType: fallback.offer.name,
        url: pageUrl,
        areaServed: 'Worldwide',
        provider: { '@id': `${siteUrl}/#organization`, '@type': 'Organization', name: 'Codedway', url: siteUrl },
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: fallback.page.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Services', item: `${siteUrl}/services` },
          { '@type': 'ListItem', position: 2, name: fallback.offer.name, item: pageUrl },
        ],
      },
    ],
  }).replaceAll('<', '\\u003c')
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params
  const service = await getPublishedServiceBySlug(slug)
  if (!service) {
    const fallback = getStaticService(slug)
    if (!fallback) notFound()
    return (
      <>
        <script dangerouslySetInnerHTML={{ __html: staticStructuredData(slug, fallback) }} type="application/ld+json" />
        <StaticServicePage offer={fallback.offer} page={fallback.page} />
      </>
    )
  }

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

