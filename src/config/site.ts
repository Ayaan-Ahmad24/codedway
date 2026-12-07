/**
 * Company facts used across the public site, metadata and structured data.
 *
 * Only statements Codedway can stand behind belong here. Anything that is a
 * claim about clients, results or numbers lives in `src/content/sample.ts`
 * and never reaches Production until it is replaced by verified CMS content.
 */
export const siteFacts = {
  name: 'Codedway',
  legalName: 'Codedway',
  tagline: 'A senior product studio for web, mobile and AI software.',
  description:
    'Codedway is a remote-first software studio in Pakistan that designs and builds web apps, mobile apps and AI features for startups and growing businesses worldwide.',
  email: 'codedwayofficial@gmail.com',
  country: 'Pakistan',
  countryCode: 'PK',
  timezone: 'Asia/Karachi (PKT, UTC+5)',
  workingHours: 'Monday to Friday, 10:00 to 19:00 PKT',
  responseTime: 'within one business day',
  areaServed: ['Pakistan', 'United Arab Emirates', 'Saudi Arabia', 'United Kingdom', 'United States', 'Europe'],
  languages: ['English', 'Urdu'],
  knowsAbout: [
    'Web application development',
    'Mobile app development',
    'UI and UX design',
    'AI features and automation',
    'E-commerce development',
    'Next.js',
    'React',
    'React Native',
    'TypeScript',
    'Node.js',
    'PostgreSQL',
  ],
} as const

export interface ServiceOffer {
  readonly slug: string
  readonly name: string
  readonly summary: string
  readonly deliverables: readonly string[]
  readonly stack: readonly string[]
  readonly timeline: string
}

/** What Codedway sells. Descriptions of the offer, not claims about results. */
export const serviceOffers: readonly ServiceOffer[] = [
  {
    slug: 'web-apps',
    name: 'Web apps & platforms',
    summary:
      'Customer portals, dashboards, marketplaces and internal tools, built fast, accessible and easy to change.',
    deliverables: ['Product architecture', 'Next.js front end', 'APIs and integrations', 'Admin and CMS'],
    stack: ['Next.js', 'React', 'TypeScript', 'Node.js', 'PostgreSQL'],
    timeline: '6 to 14 weeks for a first release',
  },
  {
    slug: 'mobile-apps',
    name: 'Mobile apps',
    summary:
      'iOS and Android apps from one codebase, with offline states, push notifications and store release handled.',
    deliverables: ['React Native app', 'App Store and Play release', 'Analytics', 'Crash reporting'],
    stack: ['React Native', 'Expo', 'TypeScript', 'Firebase'],
    timeline: '8 to 16 weeks for a first release',
  },
  {
    slug: 'product-design',
    name: 'Product & UX design',
    summary:
      'Research, flows and interface design that make a product obvious to use, delivered as a working design system.',
    deliverables: ['User flows', 'Clickable prototype', 'Design system', 'Usability review'],
    stack: ['Figma', 'Design tokens', 'Accessibility audit'],
    timeline: '2 to 6 weeks',
  },
  {
    slug: 'ai-features',
    name: 'AI features & automation',
    summary:
      'Assistants, document search, data extraction and workflow automation wired into the tools your team already uses.',
    deliverables: ['Use-case scoping', 'LLM integration', 'Retrieval over your data', 'Evaluation and guardrails'],
    stack: ['OpenAI and Anthropic APIs', 'pgvector', 'Python', 'n8n'],
    timeline: '3 to 8 weeks',
  },
  {
    slug: 'ecommerce',
    name: 'E-commerce',
    summary:
      'Fast storefronts with local and international payments, inventory sync and checkout that converts on mobile.',
    deliverables: ['Headless storefront', 'Payment gateways', 'Order and stock sync', 'SEO setup'],
    stack: ['Shopify', 'Next.js', 'Stripe', 'Local payment gateways'],
    timeline: '4 to 10 weeks',
  },
  {
    slug: 'care',
    name: 'Care & growth',
    summary:
      'Monthly maintenance, security updates, performance work and new features for products already in use.',
    deliverables: ['Updates and monitoring', 'Bug fixes', 'Performance budget', 'Monthly report'],
    stack: ['Vercel', 'Sentry', 'GitHub Actions'],
    timeline: 'Monthly, cancel with 30 days notice',
  },
] as const

export const processSteps = [
  {
    number: '01',
    title: 'Discovery call',
    duration: '30 minutes, free',
    description:
      'We learn the problem, the users and the deadline, then tell you honestly whether we are the right team.',
  },
  {
    number: '02',
    title: 'Scope & fixed quote',
    duration: '3 to 5 days',
    description:
      'A written scope, a clickable prototype of the riskiest screen, a timeline and a fixed price you can plan around.',
  },
  {
    number: '03',
    title: 'Build in weekly releases',
    duration: 'Most of the project',
    description:
      'A working preview link every Friday. You see real progress, comment on it, and nothing waits for a big reveal.',
  },
  {
    number: '04',
    title: 'Launch & hand over',
    duration: 'Final 1 to 2 weeks',
    description:
      'Production launch, documentation, access to every account and repository, and 30 days of fixes included.',
  },
] as const

export const commitments = [
  {
    title: 'You own everything',
    description: 'Code, designs, domains and accounts are in your name from day one.',
  },
  {
    title: 'Fixed scope, fixed price',
    description: 'Changes are quoted before they are built. No surprise invoices.',
  },
  {
    title: 'Weekly working previews',
    description: 'Every Friday you get a link to the real product, not a status report.',
  },
  {
    title: 'NDA on request',
    description: 'We sign your NDA before the first call if the idea needs it.',
  },
] as const

export const techStack = [
  'Next.js',
  'React',
  'TypeScript',
  'React Native',
  'Node.js',
  'PostgreSQL',
  'Payload CMS',
  'Tailwind CSS',
  'Python',
  'OpenAI',
  'Anthropic',
  'Stripe',
  'Shopify',
  'Vercel',
  'AWS',
  'Figma',
] as const

export const faqs = [
  {
    question: 'What does Codedway do?',
    answer:
      'Codedway is a software studio based in Pakistan. We design and build web apps, mobile apps, e-commerce stores and AI features for startups and growing businesses, from the first prototype to launch and ongoing care.',
  },
  {
    question: 'How much does a project cost?',
    answer:
      'After a free discovery call we send a fixed quote based on a written scope. Small websites and design sprints are the quickest projects; full web or mobile products take longer and cost more. You approve the price before any work starts.',
  },
  {
    question: 'How long does it take to build an app?',
    answer:
      'A focused first release of a web app usually takes 6 to 14 weeks and a mobile app 8 to 16 weeks. You get a working preview link every week, so you can test it long before launch.',
  },
  {
    question: 'Do you work with clients outside Pakistan?',
    answer:
      'Yes. We work remotely with clients in Pakistan, the Gulf, the UK, Europe and the US, and overlap at least four hours with most time zones for calls.',
  },
  {
    question: 'Who owns the code and designs?',
    answer:
      'You do. Repositories, design files, domains and hosting accounts are created in your name, and full ownership transfers to you on payment.',
  },
  {
    question: 'Can you take over an existing app?',
    answer:
      'Yes. We start with a short paid code audit, explain what we found in plain language, and then either fix, extend or rebuild the parts that need it.',
  },
  {
    question: 'How do you handle my data and privacy?',
    answer:
      'We collect only what we need to reply to you, keep project data in access-controlled accounts, sign NDAs on request, and follow Pakistan’s Prevention of Electronic Crimes Act and our published privacy notice.',
  },
] as const
