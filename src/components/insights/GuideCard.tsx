import Image from 'next/image'
import Link from 'next/link'

import { ProjectArt } from '@/components/studio/ProjectArt'
import { TiltCard } from '@/components/studio/TiltCard'
import type { Guide } from '@/content/guides'

const patterns = ['orbit', 'grid', 'wave', 'stack'] as const

export function formatGuideDate(date: string) {
  return new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(date))
}

/** A guide teaser: code-drawn cover, category, title, excerpt and reading time. */
export function GuideCard({
  featured = false,
  guide,
  headingLevel = 3,
  index,
}: {
  featured?: boolean
  guide: Guide
  headingLevel?: 2 | 3
  index: number
}) {
  const Title = headingLevel === 2 ? 'h2' : 'h3'

  return (
    <TiltCard className={featured ? 'guide-card guide-card--featured' : 'guide-card'}>
      <Link className="guide-card__link" href={`/insights/${guide.slug}`}>
        <span className="guide-card__media">
          {guide.image ? (
            <Image
              alt=""
              className="guide-card__photo"
              fill
              sizes={featured ? '(min-width: 64rem) 60vw, 100vw' : '(min-width: 64rem) 33vw, (min-width: 40rem) 50vw, 100vw'}
              src={guide.image.src}
              style={{ objectPosition: guide.image.position }}
            />
          ) : (
            <ProjectArt art={{ hue: guide.hue, pattern: patterns[index % patterns.length] ?? 'orbit' }} label="" />
          )}
          <span className="guide-card__badge">{guide.category}</span>
        </span>
        <span className="guide-card__body">
          <Title className="guide-card__title">{guide.title}</Title>
          <span className="guide-card__excerpt">{guide.excerpt}</span>
          <span className="guide-card__meta">
            <time dateTime={guide.publishedAt}>{formatGuideDate(guide.publishedAt)}</time>
            <span>{guide.readingMinutes} min read</span>
          </span>
        </span>
      </Link>
    </TiltCard>
  )
}
