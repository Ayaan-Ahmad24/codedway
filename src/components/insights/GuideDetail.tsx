import Image from 'next/image'
import Link from 'next/link'

import { Reveal } from '@/components/motion/Reveal'
import { Glyph } from '@/components/studio/Glyph'
import { CheckIcon } from '@/components/studio/icons'
import { PageHero } from '@/components/studio/PageHero'
import { type Guide, relatedGuides, sectionId } from '@/content/guides'

import { ContactBand } from '../content/ContactBand'
import { formatGuideDate, GuideCard } from './GuideCard'
import { ReadingProgress } from './ReadingProgress'

/** A full guide: key takeaways, a sticky contents list, sections and related reads. */
export function GuideDetail({ guide }: { guide: Guide }) {
  const related = relatedGuides(guide)

  return (
    <main id="top">
      <ReadingProgress />
      <PageHero
        context={
          <span className="svc-context">
            <span className="svc-context__icon">
              <Glyph name="spark" />
            </span>
            <Link href="/insights">All guides</Link>
          </span>
        }
        lede={guide.excerpt}
        size="compact"
        title={guide.title}
        visual="lines"
      >
        <p className="guide-byline">
          <span>{guide.author}</span>
          <time dateTime={guide.publishedAt}>{formatGuideDate(guide.publishedAt)}</time>
          <span>{guide.readingMinutes} min read</span>
        </p>
      </PageHero>

      <article className="studio-section tone-light guide-article">
        {guide.image ? (
          <figure className="studio-container guide-cover">
            <div className="guide-cover__frame">
              <Image
                alt={guide.image.alt}
                className="guide-cover__img"
                height={guide.image.height}
                priority
                sizes="(min-width: 80rem) 76rem, 100vw"
                src={guide.image.src}
                style={{ objectPosition: guide.image.position }}
                width={guide.image.width}
              />
            </div>
            <figcaption className="guide-cover__credit">
              <a href={guide.image.creditUrl} rel="noreferrer" target="_blank">
                {guide.image.credit}
              </a>
            </figcaption>
          </figure>
        ) : null}
        <div className="studio-container guide-layout">
          <nav aria-label="Contents" className="guide-toc">
            <p className="guide-toc__title">Contents</p>
            <ol>
              {guide.sections.map((section) => (
                <li key={section.heading}>
                  <a href={`#${sectionId(section.heading)}`}>{section.heading}</a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="guide-body">
            <aside aria-labelledby="takeaways-title" className="guide-takeaways">
              <h2 id="takeaways-title">The short version</h2>
              <ul>
                {guide.takeaways.map((item) => (
                  <li key={item}>
                    <CheckIcon />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </aside>

            {guide.sections.map((section) => (
              <Reveal key={section.heading}>
                <section aria-labelledby={sectionId(section.heading)} className="guide-section">
                  <h2 id={sectionId(section.heading)}>{section.heading}</h2>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                  ))}
                  {section.list ? (
                    <ul>
                      {section.list.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : null}
                </section>
              </Reveal>
            ))}
          </div>
        </div>
      </article>

      {related.length ? (
        <section aria-labelledby="related-title" className="studio-section studio-section--raised tone-light">
          <div className="studio-container">
            <h2 className="studio-title" id="related-title">
              Keep reading.
            </h2>
            <ul className="guide-grid guide-grid--related">
              {related.map((item, index) => (
                <li key={item.slug}>
                  <GuideCard guide={item} index={index + 1} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <ContactBand heading="Planning something like this?" label="Talk it through" />
    </main>
  )
}
