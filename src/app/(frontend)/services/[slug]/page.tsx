import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { StaticServicePage } from '@/components/services/StaticServicePage'
import { getServiceCatalog, getServiceView, staticServiceSlugs, type ServiceView } from '@/lib/cms/services'
import { getSiteUrl } from '@/lib/env'

interface ServicePageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return staticServiceSlugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params
  const view = await getServiceView(slug)
  if (!view) notFound()

  const fallbackTitle = `${view.offer.name} | Software studio in Pakistan`
  const title = view.seo?.title || fallbackTitle
  const description = view.seo?.description || view.page.intro
  const canonical = `/services/${slug}`
  return {
    title: { absolute: `${title} | Codedway` },
    description,
    alternates: { canonical },
    robots: view.seo?.noIndex ? { follow: false, index: false } : undefined,
    openGraph: { title, description, type: 'website', url: canonical },
    twitter: { card: 'summary_large_image', description, title },
  }
}

function structuredData(view: ServiceView) {
  const siteUrl = getSiteUrl()
  const pageUrl = `${siteUrl}/services/${view.offer.slug}`
  const graph: Array<Record<string, unknown>> = [
    {
      '@type': 'Service',
      '@id': `${pageUrl}#service`,
      name: view.offer.name,
      description: view.page.intro,
      serviceType: view.offer.name,
      url: pageUrl,
      areaServed: 'Worldwide',
      provider: { '@id': `${siteUrl}/#organization`, '@type': 'Organization', name: 'Codedway', url: siteUrl },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Services', item: `${siteUrl}/services` },
        { '@type': 'ListItem', position: 2, name: view.offer.name, item: pageUrl },
      ],
    },
  ]
  if (view.page.faqs.length) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      mainEntity: view.page.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    })
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('<', '\\u003c')
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params
  const catalog = await getServiceCatalog()
  const view = catalog.find((item) => item.offer.slug === slug)
  if (!view) notFound()

  const related = view.page.related
    .map((relatedSlug) => catalog.find((item) => item.offer.slug === relatedSlug))
    .filter((item): item is ServiceView => Boolean(item))

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: structuredData(view) }} type="application/ld+json" />
      <StaticServicePage related={related} view={view} />
    </>
  )
}
