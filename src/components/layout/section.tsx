import type { HTMLAttributes } from 'react'

import { cx } from '../ui/class-names'

type SectionTone = 'canvas' | 'surface' | 'alternate' | 'dark' | 'light'
type SectionSpacing = 'default' | 'roomy'

const toneStyles: Record<SectionTone, string> = {
  canvas: 'bg-ui-canvas text-ui-text',
  surface: 'bg-ui-surface text-ui-text',
  alternate: 'bg-ui-alternate text-ui-text',
  dark:
    'bg-brand-charcoal text-brand-white [--color-focus:#c8ff57] [--color-secondary:#b3beba] [--color-text:#f5f6f4]',
  light: 'intentional-light bg-ui-canvas text-ui-text',
}

const spacingStyles: Record<SectionSpacing, string> = {
  default: 'py-14 sm:py-16 md:py-20 lg:py-28 xl:py-32',
  roomy: 'py-16 md:py-24 lg:py-32 xl:py-36',
}

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  spacing?: SectionSpacing
  tone?: SectionTone
}

export function Section({ className, spacing = 'default', tone = 'canvas', ...props }: SectionProps) {
  return <section className={cx(toneStyles[tone], spacingStyles[spacing], className)} {...props} />
}
