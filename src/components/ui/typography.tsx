import type { HTMLAttributes } from 'react'

import { cx } from './class-names'

type HeadingLevel = 1 | 2 | 3 | 4
type HeadingSize = 'display' | 'h1' | 'h2' | 'h3' | 'h4'

const headingStyles: Record<HeadingSize, string> = {
  display: 'text-5xl leading-[0.98] tracking-[-0.055em] sm:text-6xl lg:text-7xl',
  h1: 'text-4xl leading-[1.04] tracking-[-0.05em] sm:text-5xl lg:text-6xl',
  h2: 'text-3xl leading-[1.08] tracking-[-0.04em] sm:text-4xl lg:text-5xl',
  h3: 'text-2xl leading-[1.15] tracking-[-0.03em] sm:text-3xl',
  h4: 'text-xl leading-[1.2] tracking-[-0.025em] sm:text-2xl',
}

export interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  as?: HeadingLevel
  size?: HeadingSize
}

export function Heading({ as = 2, className, size = 'h2', ...props }: HeadingProps) {
  const Tag = `h${as}` as const

  return (
    <Tag
      className={cx('font-heading font-extrabold text-balance text-ui-text', headingStyles[size], className)}
      {...props}
    />
  )
}

type TextSize = 'sm' | 'base' | 'lg' | 'lead'

const textStyles: Record<TextSize, string> = {
  sm: 'text-sm leading-6',
  base: 'text-base leading-7',
  lg: 'text-lg leading-8',
  lead: 'text-lg leading-8 sm:text-xl sm:leading-9',
}

export interface TextProps extends HTMLAttributes<HTMLParagraphElement> {
  muted?: boolean
  size?: TextSize
}

export function Text({ className, muted = false, size = 'base', ...props }: TextProps) {
  return (
    <p
      className={cx('font-body text-pretty', textStyles[size], muted ? 'text-ui-muted' : 'text-ui-text', className)}
      {...props}
    />
  )
}
