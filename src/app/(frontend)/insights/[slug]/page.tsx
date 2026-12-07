import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { ArticleDetail } from '@/components/insights/ArticleDetail'
import { GuideDetail } from '@/components/insights/GuideDetail'
import { getGuide, guides } from '@/content/guides'
import { articleShareImage } from '@/lib/cms/article-media'
import { getPublishedArticleBySlug, getRelatedPublishedArticles } from '@/lib/cms/public-content'
import { getSiteUrl } from '@/lib/env'

interface ArticlePageProps { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }))
}

function guideMetadata(slug: string): Metadata {
  const guide = getGuide(slug)
  if (!guide) notFound()
  const canonical = `/insights/${guide.slug}`
  return {
    title: guide.title,
    description: guide.excerpt,
    alternates: { canonical },
    openGraph: { title: guide.title, description: guide.excerpt, type: 'article', url: canonical, publishedTime: guide.publishedAt, authors: [guide.author] },
    twitter: { card: 'summary_large_image', description: guide.excerpt, title: guide.title },
  }
}

function guideStructuredData(slug: string) {
  const guide = getGuide(slug)
  if (!guide) return ''
  const siteUrl = getSiteUrl()
  const url = `${siteUrl}/insights/${guide.slug}`
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    headline: guide.title,
    description: guide.excerpt,
    url,
    datePublished: guide.publishedAt,
    dateModified: guide.publishedAt,
    articleSection: guide.category,
    wordCount: guide.sections.flatMap((section) => [...section.paragraphs, ...(section.list ?? [])]).join(' ').split(/\s+/).length,
    author: { '@type': 'Organization', name: guide.author, url: siteUrl },
    publisher: { '@id': `${siteUrl}/#organization`, '@type': 'Organization', name: 'Codedway', url: siteUrl },
    abstract: guide.takeaways.join(' '),
  }).replaceAll('<', '\\u003c')
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const slug = (await params).slug
  const article = await getPublishedArticleBySlug(slug)
  if (!article) return guideMetadata(slug)
  const title = article.seo?.title || article.title
  const description = article.seo?.description || article.excerpt
  const canonical = `/insights/${article.slug}`
  const image = articleShareImage(article)
  return {
    title,
    description,
    alternates: { canonical },
    robots: article.seo?.noIndex ? { follow: false, index: false } : undefined,
    openGraph: {
      title, description, type: 'article', url: canonical,
      publishedTime: article.publishedAt ?? undefined,
      authors: article.author ? [article.author] : undefined,
      images: image ? [{ alt: image.alt, height: image.height ?? undefined, url: image.url, width: image.width ?? undefined }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      description,
      images: image ? [image.url] : undefined,
      title,
    },
  }
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const slug = (await params).slug
  const article = await getPublishedArticleBySlug(slug)
  if (!article) {
    const guide = getGuide(slug)
    if (!guide) notFound()
    return (
      <>
        <script dangerouslySetInnerHTML={{ __html: guideStructuredData(slug) }} type="application/ld+json" />
        <GuideDetail guide={guide} />
      </>
    )
  }
  const related = await getRelatedPublishedArticles(article)
  const image = articleShareImage(article)
  const url = `${getSiteUrl()}/insights/${article.slug}`
  const imageUrl = image?.url.startsWith('/') ? `${getSiteUrl()}${image.url}` : image?.url
  const schema = {
    '@context': 'https://schema.org', '@type': 'BlogPosting',
    '@id': `${url}#article`, headline: article.title, description: article.excerpt, url,
    datePublished: article.publishedAt, dateModified: article.updatedAt,
    author: article.author ? { '@type': 'Person', name: article.author } : undefined,
    image: image ? { '@type': 'ImageObject', contentUrl: imageUrl, width: image.width, height: image.height, caption: image.alt } : undefined,
    publisher: { '@type': 'Organization', name: 'Codedway', url: getSiteUrl() },
  }
  const structuredData = JSON.stringify(schema).replaceAll('<', '\\u003c')
  return <><script dangerouslySetInnerHTML={{ __html: structuredData }} type="application/ld+json" /><ArticleDetail article={article} related={related} /></>
}
