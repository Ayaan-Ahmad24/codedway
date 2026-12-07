export type NavigationIconName =
  | 'arrow-up-right'
  | 'code'
  | 'compass'
  | 'layers'
  | 'pen-tool'
  | 'spark'
  | 'web'
  | 'mobile'
  | 'design'
  | 'ai'
  | 'commerce'
  | 'care'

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

// Mirrors the service offers in src/config/site.ts; each links to its page under /services.
// Used by the menus whenever no CMS Services are published.
export const serviceCategories = [
  {
    title: 'Build your product',
    items: [
      {
        label: 'Web apps & platforms',
        description: 'Portals, dashboards and internal tools that are fast and easy to change.',
        href: '/services/web-apps',
        icon: 'web',
      },
      {
        label: 'Mobile apps',
        description: 'iOS and Android from one codebase, released to both stores.',
        href: '/services/mobile-apps',
        icon: 'mobile',
      },
      {
        label: 'E-commerce',
        description: 'Storefronts with local and international payments.',
        href: '/services/ecommerce',
        icon: 'commerce',
      },
    ],
  },
  {
    title: 'Shape and grow it',
    items: [
      {
        label: 'Product & UX design',
        description: 'Research, flows and a working design system.',
        href: '/services/product-design',
        icon: 'design',
      },
      {
        label: 'AI features & automation',
        description: 'Assistants, document search and workflow automation.',
        href: '/services/ai-features',
        icon: 'ai',
      },
      {
        label: 'Care & growth',
        description: 'Monthly maintenance, security and new features.',
        href: '/services/care',
        icon: 'care',
      },
    ],
  },
] as const satisfies readonly ServiceCategory[]

/** Menu group and short line for a code-defined service, by slug. */
export function codeMenuEntry(slug: string): { group: 'build' | 'grow'; text: string } | null {
  for (const [index, category] of serviceCategories.entries()) {
    const item = category.items.find((link) => link.href === `/services/${slug}`)
    if (item) return { group: index === 0 ? 'build' : 'grow', text: item.description }
  }
  return null
}

/** Secondary links shown along the bottom of the Services mega menu. */
export const megaMenuQuickLinks = [
  { label: 'How a project runs', href: '/#process' },
  { label: 'Pricing', href: '/#pricing' },
  { label: 'Questions', href: '/#faq' },
  { label: 'All services', href: '/services' },
] as const satisfies readonly NavigationLink[]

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
