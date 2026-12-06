import Link, { type LinkProps } from 'next/link'
import type { AnchorHTMLAttributes, ReactNode } from 'react'

import { cx } from './class-names'

export interface TextLinkProps
  extends LinkProps,
    Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps | 'className' | 'children'> {
  children: ReactNode
  className?: string
  muted?: boolean
}

export function TextLink({ children, className, muted = false, ...props }: TextLinkProps) {
  return (
    <Link
      className={cx(
        'group/link inline-flex min-h-11 items-center gap-2 font-body text-sm font-semibold underline-offset-4 transition-colors duration-200 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ui-focus motion-reduce:transition-none',
        muted ? 'text-ui-muted hover:text-ui-text' : 'text-ui-text',
        className,
      )}
      {...props}
    >
      <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0_1px] bg-bottom-left bg-no-repeat transition-[background-size] duration-300 group-hover/link:bg-[length:100%_1px] group-focus-visible/link:bg-[length:100%_1px] motion-reduce:transition-none">
        {children}
      </span>
    </Link>
  )
}
