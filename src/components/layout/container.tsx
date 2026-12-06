import type { HTMLAttributes } from 'react'

import { cx } from '../ui/class-names'

type ContainerSize = 'narrow' | 'content' | 'wide'

const sizeStyles: Record<ContainerSize, string> = {
  narrow: 'max-w-3xl',
  content: 'max-w-6xl',
  wide: 'max-w-7xl',
}

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  size?: ContainerSize
}

export function Container({ className, size = 'wide', ...props }: ContainerProps) {
  return (
    <div
      className={cx('mx-auto w-full px-5 sm:px-8 lg:px-10', sizeStyles[size], className)}
      {...props}
    />
  )
}

export interface ResponsiveGridProps extends HTMLAttributes<HTMLDivElement> {
  columns?: 2 | 3 | 4 | 12
}

const columnStyles: Record<NonNullable<ResponsiveGridProps['columns']>, string> = {
  2: 'md:grid-cols-2',
  3: 'md:grid-cols-2 lg:grid-cols-3',
  4: 'sm:grid-cols-2 lg:grid-cols-4',
  12: 'md:grid-cols-12',
}

export function ResponsiveGrid({ className, columns = 3, ...props }: ResponsiveGridProps) {
  return <div className={cx('grid grid-cols-1 gap-5 md:gap-6', columnStyles[columns], className)} {...props} />
}
