import Link from 'next/link'

import { BrandLogo } from '@/components/brand/BrandLogo'
import { DesktopNavigation } from './DesktopNavigation'
import { MobileNavigation } from './MobileNavigation'
import { getPublicNavigationContent } from '@/lib/cms/navigation'

export async function SiteHeader() {
  const navigation = await getPublicNavigationContent()

  return (
    <header className="sticky top-0 z-40 border-b border-ui-border/80 bg-ui-canvas">
      <div className="mx-auto flex min-h-18 w-full max-w-7xl items-center justify-between gap-5 px-5 sm:px-8 lg:min-h-20 xl:px-10">
        <Link
          aria-label="Codedway home"
          className="inline-flex min-h-11 items-center rounded-lg text-xl focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ui-focus"
          href="/"
        >
          <BrandLogo />
        </Link>

        <DesktopNavigation {...navigation} />
        <MobileNavigation {...navigation} />
      </div>
    </header>
  )
}
