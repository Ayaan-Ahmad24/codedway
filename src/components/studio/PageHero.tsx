import { Fragment, type CSSProperties, type ReactNode } from 'react'

import { HeroGlobe } from './hero/HeroGlobe'
import { HeroSlides } from './hero/HeroSlides'
import { HeroVideo } from './hero/HeroVideo'
import { NeonLines } from './NeonLines'

export type HeroVisual = 'orbit' | 'slides' | 'video' | 'lines'

/**
 * The opening band of every inner page: the same night ground and word-rise
 * as the homepage hero, quieter in scale. The last word takes the accent
 * only when `accentLast` is set, so long titles stay calm.
 */
export function PageHero({
  actions,
  aside,
  accentLast = false,
  children,
  lede,
  size = 'large',
  title,
  titleId = 'page-title',
  context,
  visual = 'lines',
  video,
}: {
  actions?: ReactNode
  aside?: ReactNode
  accentLast?: boolean
  children?: ReactNode
  lede?: ReactNode
  size?: 'large' | 'compact'
  title: string
  titleId?: string
  /** A short line above the title that names where the visitor is, e.g. the parent page. */
  context?: ReactNode
  /** The moving picture behind or beside the copy. */
  visual?: HeroVisual
  /** Clip for `visual="video"`; without it the hero shows the neon lines. */
  video?: { src: string; poster?: string; deep?: boolean }
}) {
  const words = title.split(/\s+/).filter(Boolean)

  return (
    <section aria-labelledby={titleId} className={`page-hero page-hero--${size} page-hero--${visual}`}>
      <div className="page-hero__grid" aria-hidden="true" />
      {visual === 'slides' ? null : (
        <div className="hero-visual">
          {visual === 'orbit' ? <HeroGlobe /> : null}
          {visual === 'video' ? <HeroVideo deep={video?.deep} poster={video?.poster} src={video?.src} /> : null}
          {visual === 'lines' ? <NeonLines count={8} /> : null}
        </div>
      )}
      <div className="studio-container page-hero__inner">
        <div className="page-hero__copy">
          {context ? <div className="page-hero__context">{context}</div> : null}
          <h1 className="page-hero__title" id={titleId}>
            {words.map((word, index) => (
              <Fragment key={`${word}-${index}`}>
                <span
                  className={
                    accentLast && index === words.length - 1 ? 'hero-word hero-word--accent' : 'hero-word'
                  }
                  style={{ '--i': index } as CSSProperties}
                >
                  <span>{word}</span>
                </span>
                {index < words.length - 1 ? ' ' : null}
              </Fragment>
            ))}
          </h1>
          {lede ? <p className="page-hero__lede">{lede}</p> : null}
          {actions ? <div className="page-hero__actions">{actions}</div> : null}
          {children}
        </div>
        {visual === 'slides' ? (
          <div className="page-hero__aside page-hero__aside--slides">
            <HeroSlides />
            {aside}
          </div>
        ) : aside ? (
          <div className="page-hero__aside">{aside}</div>
        ) : null}
      </div>
    </section>
  )
}
