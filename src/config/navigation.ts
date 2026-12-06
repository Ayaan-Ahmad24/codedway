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

// Mirrors the service offers in src/config/site.ts; each links to its section on /services.
export const serviceCategories = [
  {
    title: 'Build your product',
    items: [
      {
        label: 'Web apps & platforms',
        description: 'Portals, dashboards and internal tools that are fast and easy to change.',
        href: '/services#web-apps',
        icon: 'code',
      },
      {
        label: 'Mobile apps',
        description: 'iOS and Android from one codebase, released to both stores.',
        href: '/services#mobile-apps',
        icon: 'layers',
      },
      {
        label: 'E-commerce',
        description: 'Storefronts with local and international payments.',
        href: '/services#ecommerce',
        icon: 'compass',
      },
    ],
  },
  {
    title: 'Shape and grow it',
    items: [
      {
        label: 'Product & UX design',
        description: 'Research, flows and a working design system.',
        href: '/services#product-design',
        icon: 'pen-tool',
      },
      {
        label: 'AI features & automation',
        description: 'Assistants, document search and workflow automation.',
        href: '/services#ai-features',
        icon: 'spark',
      },
      {
        label: 'Care & growth',
        description: 'Monthly maintenance, security and new features.',
        href: '/services#care',
        icon: 'layers',
      },
    ],
  },
] as const satisfies readonly ServiceCategory[]

export const featuredServiceLink = {
  label: 'How a project runs',
  description: 'Free call, fixed quote, weekly previews, then launch and hand-over.',
  href: '/#process',
  icon: 'spark',
} as const satisfies ServiceLink

export const primaryCallToAction = {
  label: "Let's Talk",
  href: '/contact',
} as const satisfies NavigationLink
