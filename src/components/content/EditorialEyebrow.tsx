import type { HTMLAttributes } from 'react'

import { cx } from '@/components/ui/class-names'

export function EditorialEyebrow({ className, ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cx(
        'font-body text-[0.9375rem] text-ui-muted',
        className,
      )}
      {...props}
    />
  )
}

