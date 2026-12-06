import type { HTMLAttributes } from 'react'

import { cx } from './class-names'

type IconWrapperSize = 'sm' | 'md' | 'lg'
type IconWrapperTone = 'neutral' | 'accent' | 'dark'

const sizeStyles: Record<IconWrapperSize, string> = {
  sm: 'size-9 [&>svg]:size-4',
  md: 'size-11 [&>svg]:size-5',
  lg: 'size-14 [&>svg]:size-6',
}

const toneStyles: Record<IconWrapperTone, string> = {
  neutral: 'bg-ui-alternate text-ui-text',
  accent: 'bg-brand-lime text-brand-charcoal',
  dark: 'bg-brand-charcoal text-brand-white',
}

export interface IconWrapperProps extends HTMLAttributes<HTMLSpanElement> {
  size?: IconWrapperSize
  tone?: IconWrapperTone
}

export function IconWrapper({
  'aria-hidden': ariaHidden = true,
  className,
  size = 'md',
  tone = 'neutral',
  ...props
}: IconWrapperProps) {
  return (
    <span
      aria-hidden={ariaHidden}
      className={cx(
        'inline-flex shrink-0 items-center justify-center rounded-xl [&>svg]:fill-none [&>svg]:stroke-current [&>svg]:stroke-[1.75]',
        sizeStyles[size],
        toneStyles[tone],
        className,
      )}
      {...props}
    />
  )
}
