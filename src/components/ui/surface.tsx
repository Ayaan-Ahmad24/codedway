import type { HTMLAttributes } from 'react'

import { cx } from './class-names'

type SurfaceTone = 'default' | 'alternate' | 'accent' | 'dark'

const toneStyles: Record<SurfaceTone, string> = {
  default: 'border-ui-border bg-ui-surface text-ui-text',
  alternate: 'border-ui-border bg-ui-alternate text-ui-text',
  accent:
    'border-brand-lime bg-brand-lime text-brand-charcoal [--color-secondary:var(--color-slate)] [--color-text:var(--color-charcoal)]',
  dark:
    'border-ui-night-line bg-ui-night-raised text-ui-night-text [--color-focus:var(--color-lime)] [--color-secondary:var(--color-night-muted)] [--color-text:var(--color-night-text)]',
}

export interface SurfaceProps extends HTMLAttributes<HTMLDivElement> {
  interactive?: boolean
  tone?: SurfaceTone
}

export function Surface({ className, interactive = false, tone = 'default', ...props }: SurfaceProps) {
  return (
    <div
      className={cx(
        'rounded-[2rem] border p-6 sm:p-8',
        toneStyles[tone],
        interactive &&
          'transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:border-ui-text/40 hover:shadow-[var(--shadow-soft)] focus-within:border-ui-focus focus-within:shadow-[var(--shadow-soft)] motion-reduce:transform-none motion-reduce:transition-none',
        className,
      )}
      {...props}
    />
  )
}

export function Card({ className, ...props }: HTMLAttributes<HTMLElement>) {
  return (
    <article
      className={cx(
        'group/card rounded-[2rem] border border-ui-border bg-ui-surface p-6 text-ui-text transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:border-ui-text/40 hover:shadow-[var(--shadow-soft)] focus-within:border-ui-focus focus-within:shadow-[var(--shadow-soft)] sm:p-8 motion-reduce:transform-none motion-reduce:transition-none',
        className,
      )}
      {...props}
    />
  )
}
