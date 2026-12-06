import Link, { type LinkProps } from 'next/link'
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'

import { cx } from './class-names'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'inverse'
type ButtonSize = 'sm' | 'md' | 'lg'

const baseStyles =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-full font-body text-sm font-semibold leading-none tracking-[-0.01em] transition-[color,background-color,border-color,transform] duration-200 ease-out focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ui-focus disabled:pointer-events-none disabled:opacity-50 motion-safe:active:scale-[0.98] motion-reduce:transition-none'

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'border border-brand-lime bg-brand-lime text-brand-charcoal hover:border-brand-charcoal hover:bg-brand-charcoal hover:text-brand-white dark:hover:border-brand-white dark:hover:bg-brand-white dark:hover:text-brand-charcoal',
  secondary:
    'border border-ui-border bg-ui-surface text-ui-text hover:border-ui-text hover:bg-ui-alternate',
  ghost: 'border border-transparent bg-transparent text-ui-text hover:bg-ui-alternate',
  inverse:
    'border border-brand-white/30 bg-brand-charcoal text-brand-white hover:border-brand-lime hover:bg-brand-lime hover:text-brand-charcoal',
}

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'px-4 py-2.5',
  md: 'px-5 py-3',
  lg: 'min-h-12 px-6 py-3.5 text-base',
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  size?: ButtonSize
  variant?: ButtonVariant
}

export function Button({
  className,
  size = 'md',
  type = 'button',
  variant = 'primary',
  ...props
}: ButtonProps) {
  return (
    <button
      className={cx(baseStyles, variantStyles[variant], sizeStyles[size], className)}
      type={type}
      {...props}
    />
  )
}

export interface ButtonLinkProps
  extends LinkProps,
    Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps | 'className' | 'children'> {
  children: ReactNode
  className?: string
  size?: ButtonSize
  variant?: ButtonVariant
}

export function ButtonLink({
  children,
  className,
  size = 'md',
  variant = 'primary',
  ...props
}: ButtonLinkProps) {
  return (
    <Link className={cx(baseStyles, variantStyles[variant], sizeStyles[size], className)} {...props}>
      {children}
    </Link>
  )
}
