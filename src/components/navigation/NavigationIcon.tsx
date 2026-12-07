import { Glyph } from '@/components/studio/Glyph'
import type { NavigationIconName } from '@/config/navigation'

interface NavigationIconProps {
  className?: string
  name: NavigationIconName
}

const commonProps = {
  fill: 'none',
  stroke: 'currentColor',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  strokeWidth: 1.7,
  viewBox: '0 0 24 24',
} as const

export function NavigationIcon({ className = 'size-5', name }: NavigationIconProps) {
  if (name === 'arrow-up-right') {
    return (
      <svg aria-hidden="true" className={className} {...commonProps}>
        <path d="M7 17 17 7M8 7h9v9" />
      </svg>
    )
  }

  const paths: Partial<Record<NavigationIconName, React.ReactNode>> = {
    code: <><path d="m8 9-4 3 4 3M16 9l4 3-4 3M14 5l-4 14" /></>,
    compass: <><circle cx="12" cy="12" r="8" /><path d="m15.5 8.5-2.1 4.9-4.9 2.1 2.1-4.9 4.9-2.1Z" /></>,
    layers: <><path d="m12 3-9 5 9 5 9-5-9-5Z" /><path d="m3 12 9 5 9-5M3 16l9 5 9-5" /></>,
    'pen-tool': <><path d="m12 19 7-7-7-7-7 7 7 7Z" /><path d="m12 5-2 7 2 7 2-7-2-7ZM5 12H3m18 0h-2" /></>,
    spark: <><path d="M12 3c.5 4.7 2.3 6.5 7 7-4.7.5-6.5 2.3-7 7-.5-4.7-2.3-6.5-7-7 4.7-.5 6.5-2.3 7-7Z" /><path d="M18 17c.2 1.9.9 2.6 2.8 2.8-1.9.2-2.6.9-2.8 2.8-.2-1.9-.9-2.6-2.8-2.8 1.9-.2 2.6-.9 2.8-2.8Z" /></>,
  }

  const path = paths[name]
  if (!path) return <Glyph className={className} name={name} />
  return <svg aria-hidden="true" className={className} {...commonProps}>{path}</svg>
}

export function ChevronIcon({ className = 'size-4' }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} {...commonProps}>
      <path d="m8 10 4 4 4-4" />
    </svg>
  )
}

export function CloseIcon({ className = 'size-5' }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} {...commonProps}>
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  )
}

export function MenuIcon({ className = 'size-5' }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} {...commonProps}>
      <path d="M4 8h16M4 16h16" />
    </svg>
  )
}
