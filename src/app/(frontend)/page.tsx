import type { Metadata } from 'next'

import { HeroStudio } from '@/components/studio/HeroStudio'
import {
  ClosingSection,
  FaqSection,
  PricingSection,
  ProcessSection,
  ServicesSection,
  VoicesSection,
  WorkSection,
  type WorkItem,
} from '@/components/studio/HomeSections'
import { faqs, serviceOffers, siteFacts } from '@/config/site'
import {
  samplePricing,
  sampleProjects,
  sampleStats,
  sampleTestimonials,
  showSampleContent,
  type ShowcaseTestimonial,
} from '@/content/sample'
import { getPublishedProjects, getPublishedTestimonials } from '@/lib/cms/public-content'
import { getSiteUrl } from '@/lib/env'

const title = 'Codedway — Web, mobile and AI software studio in Pakistan'
const description =
  'Codedway designs and builds web apps, mobile apps, e-commerce stores and AI features for startups and growing businesses. Fixed quotes, weekly previews, and you own the code.'

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords: [
    'software development company Pakistan',
    'web app development',
    'mobile app development',
    'Next.js agency',
    'AI integration services',
    'UI UX design studio',
    'hire developers Pakistan',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    title,
    description,
    type: 'website',
    url: '/',
    siteName: siteFacts.name,
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
}

export const revalidate = 60

const artPatterns = ['orbit', 'grid', 'wave', 'stack'] as const

function hueFor(text: string) {
  let hash = 0
  for (const char of text) hash = (hash * 31 + char.charCodeAt(0)) % 360
  return hash
}

function getStructuredData() {
  const siteUrl = getSiteUrl()
  const organizationId = `${siteUrl}/#organization`

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Organization', 'ProfessionalService'],
        '@id': organizationId,
        name: siteFacts.name,
        legalName: siteFacts.legalName,
        url: siteUrl,
        logo: `${siteUrl}/brand/codedway-mark.svg`,
        image: `${siteUrl}/opengraph-image`,
        description: siteFacts.description,
        slogan: siteFacts.tagline,
        email: siteFacts.email,
        address: { '@type': 'PostalAddress', addressCountry: siteFacts.countryCode },
        areaServed: siteFacts.areaServed.map((name) => ({ '@type': 'Place', name })),
        knowsAbout: siteFacts.knowsAbout,
        knowsLanguage: siteFacts.languages,
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'sales',
          email: siteFacts.email,
          availableLanguage: siteFacts.languages,
          hoursAvailable: {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
            opens: '10:00',
            closes: '19:00',
          },
        },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Software design and development services',
          itemListElement: serviceOffers.map((service) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: service.name,
              description: service.summary,
              provider: { '@id': organizationId },
              areaServed: siteFacts.areaServed,
            },
          })),
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        name: siteFacts.name,
        url: siteUrl,
        inLanguage: 'en',
        description,
        publisher: { '@id': organizationId },
      },
      {
        '@type': 'WebPage',
        '@id': `${siteUrl}/#webpage`,
        url: siteUrl,
        name: title,
        description,
        isPartOf: { '@id': `${siteUrl}/#website` },
        about: { '@id': organizationId },
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['#hero-title', '.hero-studio__lede', '.faq-item p'] },
      },
      {
        '@type': 'FAQPage',
        '@id': `${siteUrl}/#faq`,
        mainEntity: faqs.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
      },
    ],
  }
}

export default async function HomePage() {
  const [projects, testimonials] = await Promise.all([getPublishedProjects(), getPublishedTestimonials()])

  const cmsWork: WorkItem[] = projects
    .filter((project) => project.featured)
    .map((project, index) => ({
      slug: project.slug ?? String(project.id),
      href: `/work/${project.slug}`,
      title: project.title,
      client: project.client?.name || 'Client under NDA',
      sector: 'Case study',
      year: new Date(project.updatedAt).getFullYear().toString(),
      summary: project.summary,
      result: undefined,
      resultLabel: project.outcomes?.find((outcome) => outcome.verified)?.statement ?? undefined,
      stack: [],
      art: { hue: hueFor(project.title), pattern: artPatterns[index % artPatterns.length] ?? 'orbit' },
    }))

  const cmsVoices: ShowcaseTestimonial[] = testimonials
    .filter((testimonial) => testimonial.featured)
    .map((testimonial) => ({
      quote: testimonial.quote,
      name: testimonial.clientName,
      role: testimonial.role ?? '',
      company: testimonial.company ?? '',
    }))

  const work = cmsWork.length ? cmsWork : showSampleContent ? sampleProjects : []
  const voices = cmsVoices.length ? cmsVoices : showSampleContent ? sampleTestimonials : []
  const stats = cmsWork.length ? [] : showSampleContent ? sampleStats : []
  const plans = showSampleContent ? samplePricing : []

  const structuredData = JSON.stringify(getStructuredData()).replaceAll('<', '\\u003c')

  return (
    <main id="top">
      <script dangerouslySetInnerHTML={{ __html: structuredData }} type="application/ld+json" />
      <HeroStudio />
      <ServicesSection />
      <WorkSection projects={work} stats={stats} />
      <ProcessSection />
      <VoicesSection testimonials={voices} />
      <PricingSection plans={plans} />
      <FaqSection />
      <ClosingSection />
    </main>
  )
}
