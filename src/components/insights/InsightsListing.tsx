import Link from 'next/link'

import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { EditorialEyebrow } from '@/components/content/EditorialEyebrow'
import { Heading, Text } from '@/components/ui/typography'
import type { Article } from '@/payload-types'

import { ArticleImage } from './ArticleImage'

function articleDate(value?: string | null) {
  return value
    ? new Intl.DateTimeFormat('en', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(value))
    : null
}

export function InsightsListing({
  articles,
  categories,
  currentCategory,
  page,
  totalPages,
}: {
  articles: Article[]
  categories: string[]
  currentCategory?: string
  page: number
  totalPages: number
}) {
  const pageHref = (next: number) => {
    const params = new URLSearchParams()
    if (currentCategory) params.set('category', currentCategory)
    if (next > 1) params.set('page', String(next))
    const query = params.toString()
    return query ? `/insights?${query}` : '/insights'
  }

  return (
    <main id="top">
      <Section className="border-b border-ui-border" spacing="roomy">
        <Container>
          <EditorialEyebrow>Insights</EditorialEyebrow>
          <Heading as={1} className="mt-7 max-w-4xl" size="display">
            Clear thinking for consequential digital work.
          </Heading>
          <Text className="mt-7 max-w-2xl" muted size="lead">
            Articles on product decisions, engineering practice, experience design, and durable platforms.
          </Text>
        </Container>
      </Section>

      <Section tone="surface">
        <Container>
          {categories.length > 1 ? (
            <nav aria-label="Insight categories" className="mb-10 flex flex-wrap gap-2">
              <Link className="rounded-full border border-ui-border px-4 py-2 text-sm font-semibold" href="/insights">
                All
              </Link>
              {categories.map((category) => (
                <Link
                  aria-current={currentCategory === category ? 'page' : undefined}
                  className="rounded-full border border-ui-border px-4 py-2 text-sm font-semibold aria-[current=page]:border-brand-lime aria-[current=page]:bg-brand-lime aria-[current=page]:text-brand-charcoal"
                  href={`/insights?category=${encodeURIComponent(category)}`}
                  key={category}
                >
                  {category}
                </Link>
              ))}
            </nav>
          ) : null}

          {articles.length ? (
            <div className="grid gap-x-8 gap-y-14 md:grid-cols-2">
              {articles.map((article, index) => (
                <article className="group/card border-t border-ui-border pt-6" key={article.id}>
                  {article.featuredImage?.[0] ? <ArticleImage media={article.featuredImage[0]} priority={index < 2} /> : null}
                  <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-sm text-ui-muted">
                    <span>{article.category}</span>
                    {article.publishedAt ? <time dateTime={article.publishedAt}>{articleDate(article.publishedAt)}</time> : null}
                  </div>
                  <Heading as={2} className="mt-4" size="h3">
                    <Link className="animated-underline" href={`/insights/${article.slug}`}>{article.title}</Link>
                  </Heading>
                  <Text className="mt-4" muted>{article.excerpt}</Text>
                </article>
              ))}
            </div>
          ) : (
            <div className="border-y border-ui-border py-12">
              <Heading as={2} size="h3">No published articles yet.</Heading>
              <Text className="mt-4" muted>Approved insights will appear here when they are ready.</Text>
            </div>
          )}

          {totalPages > 1 ? (
            <nav aria-label="Insights pagination" className="mt-14 flex items-center justify-between border-t border-ui-border pt-6">
              {page > 1 ? <Link className="animated-underline font-semibold" href={pageHref(page - 1)}>Previous</Link> : <span />}
              <span className="text-sm text-ui-muted">Page {page} of {totalPages}</span>
              {page < totalPages ? <Link className="animated-underline font-semibold" href={pageHref(page + 1)}>Next</Link> : <span />}
            </nav>
          ) : null}
        </Container>
      </Section>
    </main>
  )
}
