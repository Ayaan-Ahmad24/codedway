import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { GuidesListing } from '@/components/insights/GuidesListing'
import { InsightsListing } from '@/components/insights/InsightsListing'
import { guides } from '@/content/guides'
import { getPublishedArticles, getPublishedArticlesPage } from '@/lib/cms/public-content'

const description = 'Codedway perspectives on product strategy, experience design, software engineering, and durable digital platforms.'

export async function generateMetadata({ searchParams }: { searchParams: Promise<{ category?: string; page?: string }> }): Promise<Metadata> {
  const query = await searchParams
  const hasPublishedArticles = (await getPublishedArticles()).length > 0
  const page = Math.max(Number.parseInt(query.page ?? '1', 10) || 1, 1)
  const filtered = Boolean(query.category?.trim())
  const canonical = filtered || page === 1 ? '/insights' : `/insights?page=${page}`
  const title = page > 1 && !filtered ? `Insights — Page ${page}` : 'Insights'

  return {
    title,
    description,
    alternates: { canonical },
    robots: filtered || (!hasPublishedArticles && guides.length === 0) ? { follow: true, index: false } : undefined,
    openGraph: { title: `${title} | Codedway`, description: 'Clear thinking for consequential digital work.', type: 'website', url: canonical },
    twitter: { card: 'summary_large_image', title: `${title} | Codedway`, description: 'Clear thinking for consequential digital work.' },
  }
}

export default async function InsightsPage({ searchParams }: { searchParams: Promise<{ category?: string; page?: string }> }) {
  const query = await searchParams
  const page = Math.max(Number.parseInt(query.page ?? '1', 10) || 1, 1)
  const category = query.category?.trim().slice(0, 80) || undefined
  // Until the team publishes CMS articles, the Insights index shows Codedway's guides.
  if ((await getPublishedArticles()).length === 0) {
    if (page > 1) notFound()
    return <GuidesListing guides={guides} />
  }
  const [result, allArticles] = await Promise.all([
    getPublishedArticlesPage({ category, page }),
    getPublishedArticles(),
  ])
  if (page > Math.max(result.totalPages, 1)) notFound()
  const categories = Array.from(new Set(allArticles.map((article) => article.category))).sort((a, b) => a.localeCompare(b))

  return <InsightsListing articles={result.docs} categories={categories} currentCategory={category} page={result.page ?? page} totalPages={result.totalPages} />
}
