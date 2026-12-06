import type { ReactNode } from 'react'

import { cx } from './class-names'
import { Heading, Text } from './typography'

export interface SectionHeaderProps {
  actions?: ReactNode
  align?: 'left' | 'center'
  className?: string
  description?: ReactNode
  heading: ReactNode
  headingAs?: 1 | 2 | 3
}

export function SectionHeader({
  actions,
  align = 'left',
  className,
  description,
  heading,
  headingAs = 2,
}: SectionHeaderProps) {
  return (
    <header
      className={cx(
        'flex flex-col gap-6',
        align === 'center' ? 'mx-auto max-w-3xl items-center text-center' : 'max-w-4xl',
        className,
      )}
    >
      <div className="space-y-4">
        <Heading as={headingAs}>{heading}</Heading>
        {description ? (
          <Text className={align === 'center' ? 'mx-auto max-w-2xl' : 'max-w-2xl'} muted size="lead">
            {description}
          </Text>
        ) : null}
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-3">{actions}</div> : null}
    </header>
  )
}
