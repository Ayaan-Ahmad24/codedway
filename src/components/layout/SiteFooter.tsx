import Link from 'next/link'

import { BrandLogo } from '@/components/brand/BrandLogo'
import { getServiceCatalog } from '@/lib/cms/services'
import { getSiteSettings } from '@/lib/cms/globals'

import { FooterMast } from './FooterMast'

export async function SiteFooter() {
  const [siteFacts, catalog] = await Promise.all([getSiteSettings(), getServiceCatalog()])
  const services = catalog.map((view) => view.offer)
  return (
    <footer className="site-footer">
      <div className="studio-container">
        <div className="site-footer__top">
          <div className="site-footer__intro">
            <Link aria-label="Codedway home" className="site-footer__logo" href="/">
              <BrandLogo imageClassName="w-11" />
            </Link>
            <p>{siteFacts.tagline}</p>
            <a className="site-footer__email" href={`mailto:${siteFacts.email}`}>
              {siteFacts.email}
            </a>
            {siteFacts.socials.length ? (
              <ul aria-label="Social profiles" className="site-footer__social">
                {siteFacts.socials.map((item) => (
                  <li key={item.url}>
                    <a href={item.url} rel="me noreferrer" target="_blank">
                      {item.platform}
                      <span className="visually-hidden"> (opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          <nav aria-label="Footer navigation" className="site-footer__nav">
            <div>
              <h2>Services</h2>
              <ul>
                {services.slice(0, 5).map((service) => (
                  <li key={service.slug}>
                    <Link href={`/services/${service.slug}`}>{service.name}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2>Studio</h2>
              <ul>
                <li>
                  <Link href="/services">Services</Link>
                </li>
                <li>
                  <Link href="/about">About</Link>
                </li>
                <li>
                  <Link href="/#process">How we work</Link>
                </li>
                <li>
                  <Link href="/#faq">FAQs</Link>
                </li>
                <li>
                  <Link href="/contact">Contact</Link>
                </li>
              </ul>
            </div>
            <div>
              <h2>Working hours</h2>
              <ul className="site-footer__facts">
                <li>{siteFacts.workingHours}</li>
                <li>{siteFacts.country}, serving clients worldwide</li>
                <li>Replies {siteFacts.responseTime}</li>
              </ul>
            </div>
          </nav>
        </div>

        <FooterMast />

        <div className="site-footer__bottom">
          <p>© {new Date().getFullYear()} {siteFacts.name}. All rights reserved.</p>
          <div>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <a href="/llms.txt">llms.txt</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
