import 'server-only'

import { unstable_cache } from 'next/cache'
import { cache } from 'react'
import { getPayload, type GlobalSlug } from 'payload'

import type { GlyphName } from '@/components/studio/Glyph'
import type { FeatureItem, QuestionItem, StepItem } from '@/components/studio/PageSections'
import { homeDefaults } from '@/config/home-content'
import {
  aboutPrinciples,
  aboutStatement,
  aboutTeam,
  careersValues,
  contactChannels,
  contactChecklist,
  contactQuestions,
  hiringSteps,
  pageDefaults,
} from '@/config/page-content'
import { commitments, faqs, processSteps, siteFacts } from '@/config/site'
import { samplePricing, showSampleContent, type PricingPlan } from '@/content/sample'
import type { AboutPage, CareersPage, ContactPage, Homepage, Media, SiteSetting } from '@/payload-types'
import config from '@payload-config'

/*
 * Site copy edited in the CMS globals, merged over the code defaults. Every
 * field falls back on its own, so a half-filled global or an unreachable
 * database still renders the full site.
 */

const getPayloadClient = cache(() => getPayload({ config }))

function loadGlobal<T>(slug: GlobalSlug) {
  return unstable_cache(
    async (): Promise<Partial<T> | null> => {
      try {
        const payload = await getPayloadClient()
        return (await payload.findGlobal({ slug, depth: 1, draft: false, overrideAccess: false })) as unknown as Partial<T>
      } catch {
        return null
      }
    },
    [`global-${slug}`],
    { tags: ['globals'] },
  )
}

const loadSettings = loadGlobal<SiteSetting>('site-settings')
const loadHome = loadGlobal<Homepage>('homepage')
const loadAbout = loadGlobal<AboutPage>('about-page')
const loadContact = loadGlobal<ContactPage>('contact-page')
const loadCareers = loadGlobal<CareersPage>('careers-page')

const text = (value: string | null | undefined, fallback: string) => (value && value.trim() ? value.trim() : fallback)

function list<T, R>(value: readonly T[] | null | undefined, map: (item: T) => R, fallback: readonly R[]): readonly R[] {
  return value && value.length ? value.map(map) : fallback
}

const lines = (value: readonly { text: string }[] | null | undefined, fallback: readonly string[]) =>
  list(value, (item) => item.text, fallback)

const heading = (value: { title?: string | null; lede?: string | null } | null | undefined, fallback: { title: string; lede: string }) => ({
  lede: text(value?.lede, fallback.lede),
  title: text(value?.title, fallback.title),
})

const cards = (
  value: readonly { icon: string; title: string; text: string }[] | null | undefined,
  fallback: readonly FeatureItem[],
): readonly FeatureItem[] => list(value, (item) => ({ icon: item.icon as GlyphName, text: item.text, title: item.title }), fallback)

const questions = (value: readonly { question: string; answer: string }[] | null | undefined, fallback: readonly QuestionItem[]) =>
  list(value, (item) => ({ answer: item.answer, question: item.question }), fallback)

/** A media upload as a usable URL, or undefined when empty or unpopulated. */
function mediaUrl(value: number | Media | null | undefined) {
  return value && typeof value === 'object' && value.url ? value.url : undefined
}

export const getSiteSettings = cache(async () => {
  const doc = await loadSettings()
  return {
    announcement: doc?.announcementEnabled ? text(doc.announcement, '') : '',
    country: text(doc?.country, siteFacts.country),
    description: text(doc?.description, siteFacts.description),
    email: text(doc?.email, siteFacts.email),
    languages: lines(doc?.languages, siteFacts.languages),
    name: text(doc?.name, siteFacts.name),
    ogImage: mediaUrl(doc?.ogImage),
    responseTime: text(doc?.responseTime, siteFacts.responseTime),
    seoDescription: doc?.seoDescription?.trim() || undefined,
    seoTitle: doc?.seoTitle?.trim() || undefined,
    socials: (doc?.socials ?? []).map((item) => ({ platform: item.platform, url: item.url })),
    tagline: text(doc?.tagline, siteFacts.tagline),
    workingHours: text(doc?.workingHours, siteFacts.workingHours),
  }
})

export type SiteSettings = Awaited<ReturnType<typeof getSiteSettings>>

export const getHomeContent = cache(async () => {
  const doc = await loadHome()
  const on = (value: boolean | null | undefined) => value !== false
  const plans: readonly PricingPlan[] = list(
    doc?.plans,
    (plan) => ({
      cadence: plan.cadence,
      description: plan.description,
      featured: Boolean(plan.featured),
      includes: (plan.includes ?? []).map((item) => item.text),
      name: plan.name,
      price: plan.price,
    }),
    samplePricing,
  )
  // Pricing shows once an editor switches it on; sample mode previews it outside Production.
  const showPricing = Boolean(doc?.showPricing) || showSampleContent

  return {
    closing: {
      button: text(doc?.closingButton, 'Start a project'),
      lede: text(doc?.closingLede, homeDefaults.closing.lede),
      title: text(doc?.closingTitle, homeDefaults.closing.title),
    },
    commitments: list(doc?.commitments, (item) => ({ description: item.text, title: item.title }), commitments),
    faqTitle: text(doc?.faqTitle, homeDefaults.faqTitle),
    faqs: questions(doc?.faqs, faqs),
    hero: {
      facts: list(doc?.heroFacts, (item) => ({ label: item.label, value: item.value }), homeDefaults.facts),
      headline: text(doc?.heroHeadline, homeDefaults.headline),
      lede: text(doc?.heroLede, homeDefaults.lede),
      primary: text(doc?.heroPrimary, 'Start a project'),
      secondary: text(doc?.heroSecondary, 'How we work'),
    },
    kinetic: [lines(doc?.kineticTop, homeDefaults.kinetic[0]), lines(doc?.kineticBottom, homeDefaults.kinetic[1])] as const,
    manifesto: text(doc?.manifesto, homeDefaults.manifesto),
    plans: showPricing ? plans : [],
    pricing: heading(doc?.pricingHeading, homeDefaults.pricing),
    process: heading(doc?.processHeading, homeDefaults.process),
    sections: {
      game: on(doc?.showGame),
      journal: on(doc?.showJournal),
      kinetic: on(doc?.showKinetic),
      layers: on(doc?.showLayers),
      manifesto: on(doc?.showManifesto),
      week: on(doc?.showWeek),
    },
    services: heading(doc?.servicesHeading, homeDefaults.services),
    steps: list(
      doc?.steps,
      (step) => ({ duration: step.duration ?? '', text: step.text, title: step.title }),
      processSteps.map((step) => ({ duration: step.duration, text: step.description, title: step.title })),
    ),
    voices: heading(doc?.voicesHeading, homeDefaults.voices),
    week: {
      ...heading(doc?.weekHeading, homeDefaults.week),
      items: list(doc?.week, (item) => ({ day: item.day, text: item.text, title: item.title }), homeDefaults.week.items),
    },
    workTitle: text(doc?.workTitle, homeDefaults.workTitle),
  }
})

export type HomeContent = Awaited<ReturnType<typeof getHomeContent>>

const steps = (value: readonly { title: string; duration?: string | null; text: string }[] | null | undefined, fallback: readonly StepItem[]) =>
  list(value, (item) => ({ duration: item.duration ?? undefined, text: item.text, title: item.title }), fallback)

export const getAboutContent = cache(async () => {
  const doc = await loadAbout()
  const d = pageDefaults.about
  return {
    hero: {
      lede: text(doc?.heroLede, d.lede),
      poster: mediaUrl(doc?.heroPoster) ?? '/media/hero/about-coding-poster.jpg',
      title: text(doc?.heroTitle, d.title),
      video: mediaUrl(doc?.heroVideo) ?? '/media/hero/about-coding.mp4',
    },
    how: heading(doc?.howHeading, d.how),
    principles: { ...heading(doc?.principlesHeading, d.principles), items: cards(doc?.principles, aboutPrinciples) },
    stack: heading(doc?.stackHeading, d.stack),
    statement: { text: text(doc?.statement, aboutStatement), title: text(doc?.statementTitle, d.statementTitle) },
    team: { ...heading(doc?.teamHeading, d.team), items: cards(doc?.team, aboutTeam) },
  }
})

export const getContactContent = cache(async () => {
  const doc = await loadContact()
  const d = pageDefaults.contact
  return {
    channels: { ...heading(doc?.channelsHeading, d.channels), items: cards(doc?.channels, contactChannels) },
    checklist: { items: lines(doc?.checklist, contactChecklist), title: text(doc?.checklistTitle, d.checklistTitle) },
    hero: { lede: text(doc?.heroLede, d.lede), title: text(doc?.heroTitle, d.title) },
    questions: { items: questions(doc?.questions, contactQuestions), title: text(doc?.questionsTitle, d.questionsTitle) },
  }
})

export const getCareersContent = cache(async () => {
  const doc = await loadCareers()
  const d = pageDefaults.careers
  return {
    empty: heading(doc?.emptyState, d.empty),
    hero: {
      lede: text(doc?.heroLede, d.lede),
      poster: mediaUrl(doc?.heroPoster) ?? '/media/hero/careers-team-poster.jpg',
      title: text(doc?.heroTitle, d.title),
      video: mediaUrl(doc?.heroVideo) ?? '/media/hero/careers-team.mp4',
    },
    hiring: { ...heading(doc?.hiringHeading, d.hiring), steps: steps(doc?.hiringSteps, hiringSteps) },
    values: { ...heading(doc?.valuesHeading, d.values), items: cards(doc?.values, careersValues) },
  }
})

export type CareersContent = Awaited<ReturnType<typeof getCareersContent>>
