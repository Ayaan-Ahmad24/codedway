import type { HTMLAttributes } from 'react'

import { cx } from '@/components/ui/class-names'

export function EditorialEyebrow({ className, ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cx(
        'font-heading text-xs font-bold uppercase tracking-[0.18em] text-ui-muted',
        className,
      )}
      {...props}
    />
  )
}

