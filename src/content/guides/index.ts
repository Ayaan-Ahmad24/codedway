import { aiChecklist } from './ai-checklist'
import { choosingAStack } from './choosing-a-stack'
import { fixedVsHourly } from './fixed-vs-hourly'
import { ownYourCode } from './own-your-code'
import { reactNative } from './react-native'
import { softwareBrief } from './software-brief'
import type { Guide } from './types'

export type { Guide, GuideSection } from './types'

export const guides: readonly Guide[] = [softwareBrief, fixedVsHourly, choosingAStack, reactNative, aiChecklist, ownYourCode]

export function getGuide(slug: string) {
  return guides.find((guide) => guide.slug === slug)
}

export function relatedGuides(guide: Guide, limit = 3) {
  const same = guides.filter((item) => item.slug !== guide.slug && item.category === guide.category)
  const rest = guides.filter((item) => item.slug !== guide.slug && item.category !== guide.category)
  return [...same, ...rest].slice(0, limit)
}

/** Slug-safe id for a section heading, used for the table of contents. */
export function sectionId(heading: string) {
  return heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}
