import type { HTMLAttributes } from 'react'

import { cx } from './class-names'

type SurfaceTone = 'default' | 'alternate' | 'accent' | 'dark'

const toneStyles: Record<SurfaceTone, string> = {
  default: 'border-ui-border bg-ui-surface text-ui-text',
  alternate: 'border-ui-border bg-ui-alternate text-ui-text',
  accent:
    'border-brand-lime bg-brand-lime text-brand-charcoal [--color-secondary:#60696c] [--color-text:#1d2226]',
  dark:
    'border-brand-white/15 bg-brand-charcoal text-brand-white [--color-focus:#c8ff57] [--color-secondary:#b3beba] [--color-text:#f5f6f4]',
}

export interface SurfaceProps extends HTMLAttributes<HTMLDivElement> {
  interactive?: boolean
  tone?: SurfaceTone
}

export function Surface({ className, interactive = false, tone = 'default', ...props }: SurfaceProps) {
  return (
    <div
      className={cx(
        'rounded-3xl border p-6 sm:p-8',
        toneStyles[tone],
        interactive &&
          'transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:border-ui-text/40 hover:shadow-[0_20px_60px_-32px_rgba(29,34,38,0.35)] focus-within:border-ui-focus focus-within:shadow-[0_20px_60px_-32px_rgba(29,34,38,0.35)] motion-reduce:transform-none motion-reduce:transition-none',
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
        'group/card rounded-3xl border border-ui-border bg-ui-surface p-6 text-ui-text transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:border-ui-text/40 hover:shadow-[0_20px_60px_-32px_rgba(29,34,38,0.35)] focus-within:border-ui-focus focus-within:shadow-[0_20px_60px_-32px_rgba(29,34,38,0.35)] sm:p-8 motion-reduce:transform-none motion-reduce:transition-none',
        className,
      )}
      {...props}
    />
  )
}
