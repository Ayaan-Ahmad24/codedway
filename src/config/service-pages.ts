/**
 * Long-form content for each service page at /services/[slug]. Describes the
 * offer, how it runs and what is delivered: no client names, results or
 * numbers that Codedway cannot stand behind. A published CMS Service with the
 * same slug replaces the page.
 */

export type ServiceIcon = 'web' | 'mobile' | 'design' | 'ai' | 'commerce' | 'care'

export interface ServicePage {
  readonly slug: string
  readonly icon: ServiceIcon
  readonly headline: string
  readonly intro: string
  readonly idealFor: readonly string[]
  readonly outcomes: readonly { title: string; text: string }[]
  readonly phases: readonly { title: string; duration: string; text: string }[]
  readonly faqs: readonly { question: string; answer: string }[]
  readonly related: readonly string[]
}

export const servicePages: readonly ServicePage[] = [
  {
    slug: 'web-apps',
    icon: 'web',
    headline: 'Web apps your team and customers actually enjoy using.',
    intro:
      'Portals, dashboards, marketplaces and internal tools built on Next.js and TypeScript: fast on a cheap phone, accessible, and simple for the next developer to change.',
    idealFor: [
      'Businesses replacing spreadsheets, WhatsApp groups or paper with one tool',
      'Startups launching a first version to real users',
      'Teams whose current app is slow, fragile or hard to change',
    ],
    outcomes: [
      { title: 'Fast everywhere', text: 'Pages are rendered on the server and tuned for Core Web Vitals, so they load quickly on mobile data.' },
      { title: 'Easy to change', text: 'Typed code, tests on the important paths and a short handbook so new features stay cheap.' },
      { title: 'Content you control', text: 'An admin panel or CMS where your team edits text, prices and pages without a developer.' },
      { title: 'Ready to grow', text: 'Sensible hosting, backups and monitoring from day one, sized for what you need now.' },
    ],
    phases: [
      { title: 'Scope', duration: 'Week 1', text: 'We map users, screens and data, then send a written scope and fixed quote.' },
      { title: 'Design', duration: 'Weeks 2 to 3', text: 'Clickable screens for the key journeys, reviewed with your team.' },
      { title: 'Build', duration: 'Weeks 3 onward', text: 'Weekly releases to a preview link you can try every Friday.' },
      { title: 'Launch', duration: 'Final week', text: 'Production deploy, analytics, error tracking and a full handover.' },
    ],
    faqs: [
      { question: 'Which technology do you use?', answer: 'Usually Next.js, React and TypeScript with PostgreSQL. We pick what suits the project and explain why in the scope.' },
      { question: 'Can you work with our existing backend?', answer: 'Yes. We regularly build new front ends on top of existing APIs, ERPs and databases.' },
      { question: 'Who hosts it?', answer: 'The app is deployed to accounts in your name, commonly Vercel and a managed database, so you are never locked in.' },
    ],
    related: ['product-design', 'care'],
  },
  {
    slug: 'mobile-apps',
    icon: 'mobile',
    headline: 'One codebase, two app stores, no surprises at launch.',
    intro:
      'iOS and Android apps built with React Native and Expo, with offline states, push notifications, analytics and the store submission handled for you.',
    idealFor: [
      'Products whose customers live on their phones',
      'Field teams that need an app that works with weak signal',
      'Companies adding a mobile app next to an existing web product',
    ],
    outcomes: [
      { title: 'Both platforms', text: 'A single React Native codebase that ships to the App Store and Google Play.' },
      { title: 'Works offline', text: 'Screens that cope with no signal and sync when the connection returns.' },
      { title: 'Store-ready', text: 'Icons, screenshots, privacy labels and review notes prepared and submitted with you.' },
      { title: 'Measured', text: 'Analytics and crash reporting set up so you can see how the app is really used.' },
    ],
    phases: [
      { title: 'Scope', duration: 'Week 1', text: 'Features, devices and integrations agreed in writing with a fixed quote.' },
      { title: 'Prototype', duration: 'Weeks 2 to 3', text: 'A clickable prototype on your own phone before code starts.' },
      { title: 'Build', duration: 'Weeks 3 onward', text: 'Test builds installed on your devices every week.' },
      { title: 'Release', duration: 'Final weeks', text: 'Store submission, review fixes and a launch checklist.' },
    ],
    faqs: [
      { question: 'Native or React Native?', answer: 'React Native covers most products at lower cost. If yours needs heavy native features we will say so in the scope.' },
      { question: 'Do you handle App Store review?', answer: 'Yes. We prepare the listing, submit under your developer account and handle any review feedback.' },
      { question: 'Will it work with our website?', answer: 'Yes. The app and website can share one backend, login and content.' },
    ],
    related: ['web-apps', 'product-design'],
  },
  {
    slug: 'product-design',
    icon: 'design',
    headline: 'Design that makes the product obvious to use.',
    intro:
      'Research, user flows and interface design delivered as a clickable prototype and a working design system that developers can build from directly.',
    idealFor: [
      'Founders who need to test an idea before paying for a full build',
      'Products with drop-off, support tickets or confused users',
      'Teams without an in-house designer',
    ],
    outcomes: [
      { title: 'Clear flows', text: 'Every key task mapped step by step, with the edge cases written down.' },
      { title: 'A prototype to test', text: 'Click through it on your phone and put it in front of real users.' },
      { title: 'A design system', text: 'Colours, type, components and states in Figma, matched by code tokens.' },
      { title: 'Accessible by default', text: 'Contrast, focus states and keyboard paths checked against WCAG 2.2 AA.' },
    ],
    phases: [
      { title: 'Discover', duration: 'Week 1', text: 'Interviews, analytics and a review of what exists today.' },
      { title: 'Flows', duration: 'Week 2', text: 'Task flows and wireframes for the journeys that matter most.' },
      { title: 'Interface', duration: 'Weeks 3 to 4', text: 'High-fidelity screens and a clickable prototype.' },
      { title: 'System', duration: 'Final week', text: 'Components, tokens and handover notes for developers.' },
    ],
    faqs: [
      { question: 'Do we have to build with you afterwards?', answer: 'No. The prototype and design system are yours and any team can build from them.' },
      { question: 'Can you redesign an existing app?', answer: 'Yes. We start with a usability review and fix the parts that cost you most first.' },
      { question: 'Which tools do you use?', answer: 'Figma for design and prototypes, with tokens exported for the code.' },
    ],
    related: ['web-apps', 'mobile-apps'],
  },
  {
    slug: 'ai-features',
    icon: 'ai',
    headline: 'AI features that do a real job, with a human in the loop.',
    intro:
      'Assistants, document search, data extraction and workflow automation built into the tools your team already uses, with evaluation and guardrails from the start.',
    idealFor: [
      'Teams copying data between documents, email and systems by hand',
      'Support teams answering the same questions every day',
      'Products that want search or assistance over their own content',
    ],
    outcomes: [
      { title: 'A clear use case', text: 'We pick the task where AI saves real time and say plainly where it should not be used.' },
      { title: 'Your data, kept private', text: 'Retrieval over your documents with access rules and no training on your data.' },
      { title: 'Checked answers', text: 'An evaluation set and review queue so uncertain results go to a person.' },
      { title: 'Costs you can see', text: 'Usage tracking and limits so the monthly bill stays predictable.' },
    ],
    phases: [
      { title: 'Scope', duration: 'Week 1', text: 'Pick one workflow, collect examples and define what good looks like.' },
      { title: 'Prototype', duration: 'Week 2', text: 'A working proof on your real data, measured against the examples.' },
      { title: 'Integrate', duration: 'Weeks 3 onward', text: 'Wire it into your tools with logging, limits and a review step.' },
      { title: 'Tune', duration: 'Ongoing', text: 'Watch the results, improve prompts and data, report monthly.' },
    ],
    faqs: [
      { question: 'Which AI models do you use?', answer: 'We work with OpenAI and Anthropic APIs and open models where privacy needs it, chosen per use case.' },
      { question: 'Is our data safe?', answer: 'We use providers that do not train on API data, keep documents in your accounts and limit who can query what.' },
      { question: 'What if the AI is wrong?', answer: 'Every feature has a confidence check and a human review path for anything uncertain.' },
    ],
    related: ['web-apps', 'care'],
  },
  {
    slug: 'ecommerce',
    icon: 'commerce',
    headline: 'Online stores that load fast and check out on the first try.',
    intro:
      'Shopify or headless storefronts with local and international payments, inventory sync and a mobile checkout designed to be finished, not abandoned.',
    idealFor: [
      'Brands moving from Instagram and WhatsApp orders to a real store',
      'Stores that are slow or hard to manage today',
      'Sellers who need local payment methods alongside cards',
    ],
    outcomes: [
      { title: 'Quick on mobile', text: 'Images, fonts and scripts kept lean so product pages open fast on 4G.' },
      { title: 'Payments that fit', text: 'Cards, wallets and local gateways set up and tested end to end.' },
      { title: 'Stock in sync', text: 'Orders and inventory connected to the systems you already use.' },
      { title: 'Found on Google', text: 'Product schema, clean URLs and sitemaps from launch day.' },
    ],
    phases: [
      { title: 'Plan', duration: 'Week 1', text: 'Catalogue, payments, shipping and integrations agreed in writing.' },
      { title: 'Design', duration: 'Weeks 2 to 3', text: 'Home, product, cart and checkout screens tested on phones.' },
      { title: 'Build', duration: 'Weeks 3 onward', text: 'Store, payments and syncing built with weekly previews.' },
      { title: 'Launch', duration: 'Final week', text: 'Test orders, analytics and a short training for your team.' },
    ],
    faqs: [
      { question: 'Shopify or custom?', answer: 'Shopify suits most stores. We go headless when you need custom experiences or very high speed.' },
      { question: 'Can you add local payment methods?', answer: 'Yes, alongside international cards. We confirm what each gateway supports for your business in the scope.' },
      { question: 'Can you move our existing store?', answer: 'Yes, including products, customers and redirects so search rankings carry over.' },
    ],
    related: ['product-design', 'care'],
  },
  {
    slug: 'care',
    icon: 'care',
    headline: 'Keep a live product fast, safe and improving every month.',
    intro:
      'Monthly maintenance for products already in use: updates, security patches, monitoring, performance work and a steady stream of small improvements.',
    idealFor: [
      'Products whose original developer has moved on',
      'Teams without in-house engineers',
      'Apps that are live but slowly getting slower or riskier',
    ],
    outcomes: [
      { title: 'Patched and current', text: 'Dependencies and frameworks updated on a schedule, not in a panic.' },
      { title: 'Watched', text: 'Uptime, errors and performance monitored, with alerts going to us first.' },
      { title: 'Always improving', text: 'Hours each month for the small features and fixes on your list.' },
      { title: 'Reported', text: 'A short monthly note on what changed, what we found and what is next.' },
    ],
    phases: [
      { title: 'Audit', duration: 'Week 1', text: 'Code, hosting and security review with a prioritised list.' },
      { title: 'Stabilise', duration: 'Month 1', text: 'Fix the urgent items and set up monitoring and backups.' },
      { title: 'Improve', duration: 'Every month', text: 'Updates, fixes and small features from your backlog.' },
      { title: 'Report', duration: 'Monthly', text: 'What we did, what we saw, and what we recommend next.' },
    ],
    faqs: [
      { question: 'Can you take over an app someone else built?', answer: 'Yes. We start with an audit so you know what you have before we commit to a plan.' },
      { question: 'Is there a long contract?', answer: 'No. Care plans run monthly and can be cancelled with 30 days notice.' },
      { question: 'How fast do you respond?', answer: 'Response times are agreed in the plan, with urgent issues handled first.' },
    ],
    related: ['web-apps', 'ai-features'],
  },
] as const

export function getServicePage(slug: string) {
  return servicePages.find((page) => page.slug === slug)
}
