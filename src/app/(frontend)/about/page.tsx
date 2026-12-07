import type { Metadata } from 'next'

import { ContactBand } from '@/components/content/ContactBand'
import { PageHero } from '@/components/studio/PageHero'
import { TechChips } from '@/components/studio/TechLogo'
import { FeatureSection, StatementSection } from '@/components/studio/PageSections'
import { techStack } from '@/config/site'
import { getAboutContent, getHomeContent, getSiteSettings } from '@/lib/cms/globals'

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

export default async function AboutPage() {
  const [about, home, siteFacts] = await Promise.all([getAboutContent(), getHomeContent(), getSiteSettings()])
  const { commitments } = home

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
        lede={about.hero.lede}
        title={about.hero.title}
        video={{ poster: about.hero.poster, src: about.hero.video }}
        visual="video"
      />

      <FeatureSection
        id="about-principles"
        items={about.principles.items}
        lede={about.principles.lede}
        title={about.principles.title}
      />

      <StatementSection id="about-why" text={about.statement.text} title={about.statement.title} />

      <FeatureSection
        id="about-team"
        items={about.team.items}
        lede={about.team.lede}
        title={about.team.title}
      />

      <section aria-labelledby="about-how" className="page-body">
        <div className="studio-container split">
          <div className="split__sticky">
            <h2 className="studio-title" id="about-how">
              {about.how.title}
            </h2>
            <p className="studio-lede about-lede">{about.how.lede}</p>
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
              {about.stack.title}
            </h2>
            <p className="studio-lede about-lede">{about.stack.lede}</p>
          </div>
          <TechChips items={techStack} />
        </div>
      </section>

      <ContactBand />
    </main>
  )
}
