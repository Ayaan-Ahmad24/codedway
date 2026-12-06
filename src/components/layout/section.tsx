import type { HTMLAttributes } from 'react'

import { cx } from '../ui/class-names'

type SectionTone = 'canvas' | 'surface' | 'alternate' | 'dark' | 'light'
type SectionSpacing = 'default' | 'roomy'

const toneStyles: Record<SectionTone, string> = {
  canvas: 'bg-ui-canvas text-ui-text',
  surface: 'bg-ui-surface text-ui-text',
  alternate: 'bg-ui-alternate text-ui-text',
  dark:
    'bg-ui-night text-ui-night-text [--color-focus:var(--color-lime)] [--color-secondary:var(--color-night-muted)] [--color-text:var(--color-night-text)] [--color-border:var(--color-night-line)]',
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
