import type { Metadata } from 'next'

import { GameSection } from '@/components/game/GameSection'
import { HeroStudio } from '@/components/studio/HeroStudio'
import { JournalSection } from '@/components/studio/JournalSection'
import { KineticBand } from '@/components/studio/KineticBand'
import { LayersSection } from '@/components/studio/LayersSection'
import { ManifestoSection, WeekSection } from '@/components/studio/PinnedSections'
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
import { siteFacts, type ServiceOffer } from '@/config/site'
import { getServiceCatalog } from '@/lib/cms/services'
import {
  sampleProjects,
  sampleStats,
  sampleTestimonials,
  showSampleContent,
  type ShowcaseTestimonial,
} from '@/content/sample'
import { getHomeContent, getSiteSettings, type HomeContent, type SiteSettings } from '@/lib/cms/globals'
import { getPublishedProjects, getPublishedTestimonials } from '@/lib/cms/public-content'
import { getSiteUrl } from '@/lib/env'
import { projectToWorkItem } from '@/lib/showcase'

const defaultTitle = 'Codedway — Web, mobile and AI software studio in Pakistan'
const defaultDescription =
  'Codedway designs and builds web apps, mobile apps, e-commerce stores and AI features for startups and growing businesses. Fixed quotes, weekly previews, and you own the code.'

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings()
  const title = settings.seoTitle ?? defaultTitle
  const description = settings.seoDescription ?? defaultDescription
  const images = settings.ogImage ? [{ url: settings.ogImage }] : undefined
  return {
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
    siteName: settings.name,
    locale: 'en_US',
    images,
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images,
  },
  }
}

export const revalidate = 60

function getStructuredData(
  settings: SiteSettings,
  home: HomeContent,
  services: readonly ServiceOffer[],
  title: string,
  description: string,
) {
  const siteUrl = getSiteUrl()
  const organizationId = `${siteUrl}/#organization`

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Organization', 'ProfessionalService'],
        '@id': organizationId,
        name: settings.name,
        legalName: siteFacts.legalName,
        url: siteUrl,
        logo: `${siteUrl}/brand/codedway-mark.svg`,
        image: `${siteUrl}/opengraph-image`,
        description: settings.description,
        slogan: settings.tagline,
        email: settings.email,
        address: { '@type': 'PostalAddress', addressCountry: siteFacts.countryCode },
        areaServed: siteFacts.areaServed.map((name) => ({ '@type': 'Place', name })),
        knowsAbout: siteFacts.knowsAbout,
        knowsLanguage: settings.languages,
        sameAs: settings.socials.length ? settings.socials.map((item) => item.url) : undefined,
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'sales',
          email: settings.email,
          availableLanguage: settings.languages,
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
          itemListElement: services.map((service) => ({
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
        name: settings.name,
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
        mainEntity: home.faqs.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
      },
    ],
  }
}

export default async function HomePage() {
  const [projects, testimonials, home, settings, catalog] = await Promise.all([
    getPublishedProjects(),
    getPublishedTestimonials(),
    getHomeContent(),
    getSiteSettings(),
    getServiceCatalog(),
  ])
  const services = catalog.map((view) => view.offer)

  const cmsWork: WorkItem[] = projects.filter((project) => project.featured).map(projectToWorkItem)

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
  const structuredData = JSON.stringify(
    getStructuredData(settings, home, services, settings.seoTitle ?? defaultTitle, settings.seoDescription ?? defaultDescription),
  ).replaceAll('<', '\\u003c')

  return (
    <main id="top">
      <script dangerouslySetInnerHTML={{ __html: structuredData }} type="application/ld+json" />
      <HeroStudio {...home.hero} announcement={settings.announcement} />
      {home.sections.layers ? <LayersSection /> : null}
      <ServicesSection {...home.services} services={services} />
      {home.sections.kinetic ? <KineticBand rows={home.kinetic} /> : null}
      <WorkSection projects={work} stats={stats} title={home.workTitle} />
      {home.sections.manifesto ? <ManifestoSection text={home.manifesto} /> : null}
      {home.sections.week ? <WeekSection {...home.week} /> : null}
      <ProcessSection {...home.process} commitments={home.commitments} steps={home.steps} />
      <VoicesSection {...home.voices} testimonials={voices} />
      <PricingSection {...home.pricing} commitments={home.commitments} plans={home.plans} />
      {home.sections.journal ? <JournalSection /> : null}
      <FaqSection email={settings.email} items={home.faqs} title={home.faqTitle} />
      {home.sections.game ? <GameSection /> : null}
      <ClosingSection {...home.closing} email={settings.email} responseTime={settings.responseTime} />
    </main>
  )
}
