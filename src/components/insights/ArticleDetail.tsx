import { RichText } from '@payloadcms/richtext-lexical/react'
import Link from 'next/link'

import { Container } from '@/components/layout/container'
import { Section } from '@/components/layout/section'
import { EditorialEyebrow } from '@/components/content/EditorialEyebrow'
import { Heading, Text } from '@/components/ui/typography'
import type { Article } from '@/payload-types'

import { ArticleImage } from './ArticleImage'

export function ArticleDetail({ article, related }: { article: Article; related: Article[] }) {
  const publishedAt = article.publishedAt
    ? new Intl.DateTimeFormat('en', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(article.publishedAt))
    : null

  return (
    <main id="top">
      <Section className="border-b border-ui-border" spacing="roomy">
        <Container size="content">
          <EditorialEyebrow>{article.category}</EditorialEyebrow>
          <Heading as={1} className="mt-7 max-w-5xl" size="display">{article.title}</Heading>
          <Text className="mt-7 max-w-3xl" muted size="lead">{article.excerpt}</Text>
          <div className="mt-8 flex flex-wrap gap-5 text-sm text-ui-muted">
            {article.author ? <span>By {article.author}</span> : null}
            {publishedAt ? <time dateTime={article.publishedAt ?? undefined}>{publishedAt}</time> : null}
          </div>
        </Container>
      </Section>

      <Section tone="surface">
        <Container size="content">
          {article.featuredImage?.[0] ? <ArticleImage media={article.featuredImage[0]} priority /> : null}
          <RichText className="article-prose mx-auto mt-12 max-w-3xl" data={article.body} />
        </Container>
      </Section>

      {related.length ? (
        <Section tone="alternate">
          <Container>
            <EditorialEyebrow>Continue reading</EditorialEyebrow>
            <Heading className="mt-5" size="h2">Related insights</Heading>
            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {related.map((item) => (
                <article className="border-t border-ui-border pt-5" key={item.id}>
                  <p className="text-sm text-ui-muted">{item.category}</p>
                  <Heading as={3} className="mt-3" size="h4">
                    <Link className="animated-underline" href={`/insights/${item.slug}`}>{item.title}</Link>
                  </Heading>
                </article>
              ))}
            </div>
          </Container>
        </Section>
      ) : null}
    </main>
  )
}
