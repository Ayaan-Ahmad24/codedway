import Link from 'next/link'

import { BrandLogo } from '@/components/brand/BrandLogo'
import { serviceOffers, siteFacts } from '@/config/site'

export function SiteFooter() {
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
          </div>

          <nav aria-label="Footer navigation" className="site-footer__nav">
            <div>
              <h2>Services</h2>
              <ul>
                {serviceOffers.slice(0, 5).map((service) => (
                  <li key={service.slug}>
                    <Link href="/services">{service.name}</Link>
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

        <p aria-hidden="true" className="site-footer__mast">
          codedway
        </p>

        <div className="site-footer__bottom">
          <p>© {new Date().getFullYear()} Codedway. All rights reserved.</p>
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
