import Link from 'next/link'

import { GameSection } from '@/components/game/GameSection'
import { ArrowIcon } from '@/components/studio/icons'
import { PageHero } from '@/components/studio/PageHero'

export default function NotFound() {
  return (
    <main id="top">
      <PageHero
        accentLast
        actions={
          <>
            <Link className="studio-button studio-button--primary" href="/">
              <span>Return home</span>
              <ArrowIcon />
            </Link>
            <Link className="studio-button studio-button--ghost" href="/contact">
              Contact us
            </Link>
          </>
        }
        context="Error 404"
        lede="The page may have moved or is no longer published."
        title="This page took a wrong turn."
      />
      <GameSection id="lost-game" title="While you are here, squash a few bugs." />
    </main>
  )
}
