import type { HTMLAttributes } from 'react'

import { cx } from './class-names'

type BadgeTone = 'neutral' | 'accent' | 'outline'

const toneStyles: Record<BadgeTone, string> = {
  neutral: 'border-transparent bg-ui-alternate text-ui-text',
  accent: 'border-brand-lime bg-brand-lime text-brand-charcoal',
  outline: 'border-ui-border bg-transparent text-ui-muted',
}

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone
}

export function Badge({ className, tone = 'neutral', ...props }: BadgeProps) {
  return (
    <span
      className={cx(
        'inline-flex min-h-7 items-center rounded-full border px-3 py-1 font-body text-xs font-semibold leading-none tracking-[0.02em]',
        toneStyles[tone],
        className,
      )}
      {...props}
    />
  )
}
