import { PageHero } from '@/components/studio/PageHero'

export interface LegalSection {
  body: readonly string[]
  heading: string
}

function sectionId(heading: string) {
  return heading.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}

export function LegalPage({
  introduction,
  sections,
  title,
}: {
  introduction: string
  sections: readonly LegalSection[]
  title: string
}) {
  return (
    <main id="top">
      <PageHero lede={introduction} size="compact" title={title}>
        <p className="legal-note">
          <strong>Draft pending legal review</strong>
          This text documents the website’s current technical behavior but has not been approved as legal advice or a
          final company policy.
        </p>
      </PageHero>

      <div className="page-body">
        <div className="studio-container split">
          <nav aria-label="On this page" className="split__sticky">
            <ol className="legal-toc">
              {sections.map((section) => (
                <li key={section.heading}>
                  <a href={`#${sectionId(section.heading)}`}>{section.heading}</a>
                </li>
              ))}
            </ol>
          </nav>
          <div>
            {sections.map((section) => (
              <section className="legal-section" id={sectionId(section.heading)} key={section.heading}>
                <h2>{section.heading}</h2>
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </section>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}
