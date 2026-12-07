import Link from 'next/link'

import { BrandLogo } from '@/components/brand/BrandLogo'
import { DesktopNavigation } from './DesktopNavigation'
import { MobileNavigation } from './MobileNavigation'
import { getPublicNavigationContent } from '@/lib/cms/navigation'

export async function SiteHeader() {
  const navigation = await getPublicNavigationContent()

  return (
    <header className="site-header">
      <div className="site-header__bar">
        <Link aria-label="Codedway home" className="site-header__brand" href="/">
          <BrandLogo />
        </Link>

        <DesktopNavigation {...navigation} />
        <MobileNavigation {...navigation} />
      </div>
    </header>
  )
}
