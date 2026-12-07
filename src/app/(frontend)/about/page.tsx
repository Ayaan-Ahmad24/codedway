import type { Metadata } from 'next'

import { ContactBand } from '@/components/content/ContactBand'
import { PageHero } from '@/components/studio/PageHero'
import { FeatureSection, StatementSection } from '@/components/studio/PageSections'
import { aboutPrinciples, aboutStatement, aboutTeam } from '@/config/page-content'
import { commitments, siteFacts, techStack } from '@/config/site'

export const metadata: Metadata = {
  title: 'About',
  description: 'Codedway is a remote-first software studio in Pakistan building web, mobile and AI products with fixed quotes, weekly previews and full code ownership.',
  alternates: { canonical: '/about' },
  openGraph: {
    title: 'About | Codedway',
    description: 'A clear, connected approach to product strategy, experience design, and software engineering.',
    type: 'website',
    url: '/about',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About | Codedway',
    description: 'A clear, connected approach to product strategy, experience design, and software engineering.',
  },
}

export default function AboutPage() {
  return (
    <main id="top">
      <PageHero
        accentLast
        aside={
          <dl className="hero-facts">
            <div>
              <dt>Based in</dt>
              <dd>{siteFacts.country}, working worldwide</dd>
            </div>
            <div>
              <dt>Working hours</dt>
              <dd>{siteFacts.workingHours}</dd>
            </div>
            <div>
              <dt>Languages</dt>
              <dd>{siteFacts.languages.join(' and ')}</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${siteFacts.email}`}>{siteFacts.email}</a>
              </dd>
            </div>
          </dl>
        }
        lede={siteFacts.description}
        title="A small studio that ships."
        video={{ poster: '/media/hero/about-coding-poster.jpg', src: '/media/hero/about-coding.mp4' }}
        visual="video"
      />

      <FeatureSection
        id="about-principles"
        items={aboutPrinciples}
        lede="Four habits that shape every project, whatever its size."
        title="What we believe."
      />

      <StatementSection id="about-why" text={aboutStatement} title="Why we exist" />

      <FeatureSection
        id="about-team"
        items={aboutTeam}
        lede="Every project is staffed by the same four roles, sized to the work."
        title="Who you work with."
      />

      <section aria-labelledby="about-how" className="page-body">
        <div className="studio-container split">
          <div className="split__sticky">
            <h2 className="studio-title" id="about-how">
              How we work with you.
            </h2>
            <p className="studio-lede about-lede">
              Senior people on every project, written scope before any code, and a working preview every week.
            </p>
          </div>
          <ol className="value-grid">
            {commitments.map((item, index) => (
              <li key={item.title}>
                <span className="value-grid__index">{String(index + 1).padStart(2, '0')}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>


      <section aria-labelledby="about-stack" className="studio-section studio-section--raised tone-light">
        <div className="studio-container split">
          <div>
            <h2 className="studio-title" id="about-stack">
              Tools we know well.
            </h2>
            <p className="studio-lede about-lede">
              We pick boring, well-supported technology so your product is easy to hire for and maintain.
            </p>
          </div>
          <ul className="chip-row chip-row--large">
            {techStack.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <ContactBand />
    </main>
  )
}
