import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { ArticleDetail } from '@/components/insights/ArticleDetail'
import { getPublishedArticleBySlug, getRelatedPublishedArticles } from '@/lib/cms/public-content'
import { getSiteUrl } from '@/lib/env'

interface ArticlePageProps { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const article = await getPublishedArticleBySlug((await params).slug)
  if (!article) notFound()
  const title = article.seo?.title || article.title
  const description = article.seo?.description || article.excerpt
  const canonical = `/insights/${article.slug}`
  const image = article.openGraphImage?.[0] ?? article.featuredImage?.[0]
  return {
    title,
    description,
    alternates: { canonical },
    robots: article.seo?.noIndex ? { follow: false, index: false } : undefined,
    openGraph: {
      title, description, type: 'article', url: canonical,
      publishedTime: article.publishedAt ?? undefined,
      authors: article.author ? [article.author] : undefined,
      images: image ? [{ alt: image.alt, height: image.height, url: image.url, width: image.width }] : undefined,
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
  const article = await getPublishedArticleBySlug((await params).slug)
  if (!article) notFound()
  const related = await getRelatedPublishedArticles(article)
  const image = article.openGraphImage?.[0] ?? article.featuredImage?.[0]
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
