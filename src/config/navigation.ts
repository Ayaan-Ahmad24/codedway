export type NavigationIconName =
  | 'arrow-up-right'
  | 'code'
  | 'compass'
  | 'layers'
  | 'pen-tool'
  | 'spark'

export interface NavigationLink {
  readonly href: string
  readonly label: string
}

export interface ServiceLink extends NavigationLink {
  readonly description: string
  readonly icon: NavigationIconName
}

export interface ServiceCategory {
  readonly title: string
  readonly items: readonly ServiceLink[]
}

export interface PrimaryNavigationItem extends NavigationLink {
  readonly availability?: 'open-jobs' | 'published-insights' | 'published-work'
  readonly disclosure?: 'services'
}

export const primaryNavigation = [
  { label: 'Services', href: '/services', disclosure: 'services' },
  { label: 'Work', href: '/work', availability: 'published-work' },
  { label: 'Insights', href: '/insights', availability: 'published-insights' },
  { label: 'About', href: '/about' },
  { label: 'Careers', href: '/careers', availability: 'open-jobs' },
  { label: 'Contact', href: '/contact' },
] as const satisfies readonly PrimaryNavigationItem[]

// The approved homepage capability summary remains static until homepage CMS wiring is scoped.
export const serviceCategories = [
  {
    title: 'Shape the right product',
    items: [
      {
        label: 'Strategy & discovery',
        description: 'Clarify the opportunity, audience, and path forward.',
        href: '/services',
        icon: 'compass',
      },
      {
        label: 'Experience design',
        description: 'Design thoughtful journeys and usable interfaces.',
        href: '/services',
        icon: 'pen-tool',
      },
    ],
  },
  {
    title: 'Build for lasting value',
    items: [
      {
        label: 'Product engineering',
        description: 'Turn clear product decisions into dependable software.',
        href: '/services',
        icon: 'code',
      },
      {
        label: 'Platforms & systems',
        description: 'Connect content, operations, and digital experiences.',
        href: '/services',
        icon: 'layers',
      },
    ],
  },
] as const satisfies readonly ServiceCategory[]

export const featuredServiceLink = {
  label: 'Explore how we work',
  description: 'A practical partnership from first questions through launch and evolution.',
  href: '/services',
  icon: 'spark',
} as const satisfies ServiceLink

export const primaryCallToAction = {
  label: "Let's Talk",
  href: '/contact',
} as const satisfies NavigationLink
