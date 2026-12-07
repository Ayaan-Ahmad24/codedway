import type { GlyphName } from '@/components/studio/Glyph'

/**
 * Extra sections for each code-defined service page: the problems it fixes,
 * kinds of product it covers, the tools used and what the client keeps.
 * Describes the offer only: no client names, results or figures.
 */
export interface ServiceExtras {
  readonly problems: readonly { problem: string; fix: string }[]
  readonly examples: readonly { icon: GlyphName; title: string; text: string }[]
  readonly tools: readonly string[]
  readonly handover: readonly string[]
}

export const serviceExtras: Readonly<Record<string, ServiceExtras>> = {
  'web-apps': {
    problems: [
      { problem: 'Work lives in spreadsheets and chat threads', fix: 'One web app where every order, request and record has a single home and a clear owner.' },
      { problem: 'The current app is slow and nobody wants to touch it', fix: 'A typed, tested rebuild in small steps, so the old system keeps running until the new one is ready.' },
      { problem: 'Every text change needs a developer', fix: 'An admin panel or CMS your team uses to edit content, prices and pages on its own.' },
    ],
    examples: [
      { icon: 'users', title: 'Customer portals', text: 'Accounts, orders, invoices and support in one signed-in place.' },
      { icon: 'web', title: 'Dashboards', text: 'Live numbers from your systems, filtered for each role.' },
      { icon: 'layers', title: 'Internal tools', text: 'Approvals, inventory and scheduling that replace manual steps.' },
      { icon: 'globe', title: 'Marketplaces', text: 'Listings, search, messaging and payouts between two sides.' },
      { icon: 'clock', title: 'Booking systems', text: 'Calendars, reminders and payments for appointments or rentals.' },
      { icon: 'file', title: 'Content platforms', text: 'Fast, search-friendly sites with an editor your team controls.' },
    ],
    tools: ['Next.js', 'React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Payload CMS', 'Tailwind CSS', 'Vercel'],
    handover: [
      'Source code in a repository you own',
      'Hosting, database and domain accounts in your name',
      'An admin login for your team',
      'A short handbook for the next developer',
      'Error tracking and analytics already set up',
    ],
  },
  'mobile-apps': {
    problems: [
      { problem: 'Two native apps would double the budget', fix: 'One React Native codebase for iOS and Android, with native modules only where they earn it.' },
      { problem: 'Store review rejections delay the launch', fix: 'We prepare listings, privacy details and review notes, and handle the back-and-forth with the stores.' },
      { problem: 'The app breaks when the signal drops', fix: 'Offline states, retries and cached data designed in from the first screen.' },
    ],
    examples: [
      { icon: 'commerce', title: 'Ordering apps', text: 'Menus, carts, payments and order tracking on the phone.' },
      { icon: 'users', title: 'Membership apps', text: 'Profiles, bookings and member-only content.' },
      { icon: 'globe', title: 'Field apps', text: 'Checklists, photos and sync for teams working on site.' },
      { icon: 'chat', title: 'Community apps', text: 'Feeds, messaging and notifications that bring people back.' },
      { icon: 'care', title: 'Health and wellness', text: 'Plans, reminders and progress, with privacy handled carefully.' },
      { icon: 'mobile', title: 'Companion apps', text: 'A mobile front end for a web product you already run.' },
    ],
    tools: ['React Native', 'Expo', 'TypeScript', 'Node.js', 'Supabase', 'Firebase', 'Sentry'],
    handover: [
      'App Store and Google Play listings under your developer accounts',
      'Source code and build configuration you own',
      'Push notification and analytics accounts in your name',
      'Crash reporting connected to your team',
      'A release checklist for future updates',
    ],
  },
  'product-design': {
    problems: [
      { problem: 'The idea is clear in your head but not on paper', fix: 'A short discovery that turns it into user journeys, screens and a prioritised first release.' },
      { problem: 'Developers keep asking what a screen should do', fix: 'Clickable prototypes and a component library with every state written down.' },
      { problem: 'Users get lost in the current product', fix: 'Testing with real people, then redesigning the journeys where they stumble.' },
    ],
    examples: [
      { icon: 'compass', title: 'Discovery sprints', text: 'Goals, users and scope agreed in a few focused days.' },
      { icon: 'design', title: 'UX flows', text: 'Journeys mapped screen by screen before anything is built.' },
      { icon: 'layers', title: 'Design systems', text: 'Components, colours and type rules shared by design and code.' },
      { icon: 'pen-tool', title: 'Prototypes', text: 'Clickable screens to test with users or show investors.' },
      { icon: 'users', title: 'Usability tests', text: 'Sessions with real users and a short list of what to fix.' },
      { icon: 'web', title: 'Redesigns', text: 'A fresh interface for a product that already works.' },
    ],
    tools: ['Figma', 'Framer', 'React', 'Tailwind CSS', 'Google Analytics'],
    handover: [
      'Figma files with every screen and state',
      'A component library your developers can follow',
      'Prototype links for testing and pitching',
      'Notes from user testing',
      'Design tokens ready to drop into code',
    ],
  },
  'ai-features': {
    problems: [
      { problem: 'Staff answer the same questions all day', fix: 'An assistant grounded in your own documents that hands hard questions to a person.' },
      { problem: 'Data entry from PDFs and emails eats hours', fix: 'Extraction that fills your systems and flags anything it is unsure about for review.' },
      { problem: 'AI demos look good but nobody trusts them', fix: 'Evaluation sets, guardrails and logging so you can see when answers are right before launch.' },
    ],
    examples: [
      { icon: 'chat', title: 'Support assistants', text: 'Answers from your help centre, with handoff to your team.' },
      { icon: 'file', title: 'Document extraction', text: 'Invoices, forms and contracts turned into structured data.' },
      { icon: 'ai', title: 'Smart search', text: 'Search that understands meaning, not only keywords.' },
      { icon: 'layers', title: 'Workflow automation', text: 'Routine steps triggered and checked automatically.' },
      { icon: 'pen-tool', title: 'Writing helpers', text: 'Drafts for listings, replies or reports, reviewed by people.' },
      { icon: 'web', title: 'Internal copilots', text: 'Ask questions of your own data in plain language.' },
    ],
    tools: ['OpenAI', 'Anthropic', 'LangChain', 'Python', 'PostgreSQL', 'Next.js', 'Vercel'],
    handover: [
      'Prompts and evaluation sets in your repository',
      'Model provider accounts and API keys in your name',
      'Usage and cost monitoring',
      'Logs for reviewing answers',
      'A guide for updating the knowledge the AI uses',
    ],
  },
  ecommerce: {
    problems: [
      { problem: 'Customers drop off at checkout', fix: 'A shorter checkout with local payment options and clear delivery costs up front.' },
      { problem: 'Stock and orders are tracked by hand', fix: 'Inventory, orders and fulfilment connected so numbers stay in sync.' },
      { problem: 'The store is slow on mobile', fix: 'A lighter theme or headless front end tuned for phones and search.' },
    ],
    examples: [
      { icon: 'commerce', title: 'Shopify stores', text: 'Custom themes and apps on a platform your team already knows.' },
      { icon: 'web', title: 'Headless storefronts', text: 'A fast custom front end over Shopify or your own catalogue.' },
      { icon: 'globe', title: 'Local payments', text: 'Cards, wallets and cash on delivery, set up for your market.' },
      { icon: 'layers', title: 'Inventory sync', text: 'Stock and orders linked to your warehouse or POS.' },
      { icon: 'users', title: 'Subscriptions', text: 'Recurring boxes, memberships and repeat orders.' },
      { icon: 'clock', title: 'Store migrations', text: 'Products, customers and orders moved without losing search rankings.' },
    ],
    tools: ['Shopify', 'WooCommerce', 'Stripe', 'Next.js', 'Payload CMS', 'Google Analytics'],
    handover: [
      'Store and payment accounts in your name',
      'Theme or storefront code you own',
      'Analytics and conversion tracking set up',
      'A guide for adding products and running offers',
      'Redirects that protect your search rankings',
    ],
  },
  care: {
    problems: [
      { problem: 'Nobody notices errors until customers complain', fix: 'Monitoring and alerts that reach us first, with fixes inside the agreed response time.' },
      { problem: 'Updates are postponed because they feel risky', fix: 'Regular dependency and security updates, tested on a preview before they go live.' },
      { problem: 'Small improvements never get scheduled', fix: 'A monthly allowance for changes, planned with you at the start of each month.' },
    ],
    examples: [
      { icon: 'care', title: 'Security updates', text: 'Dependencies and platforms kept current and patched.' },
      { icon: 'clock', title: 'Uptime monitoring', text: 'Alerts when something slows down or stops.' },
      { icon: 'git', title: 'Small features', text: 'Improvements shipped through the same reviewed process.' },
      { icon: 'web', title: 'Performance tuning', text: 'Pages kept fast as content and traffic grow.' },
      { icon: 'file', title: 'Monthly reports', text: 'What changed, what we watched and what comes next.' },
      { icon: 'users', title: 'Team support', text: 'Answers for your staff when something is unclear.' },
    ],
    tools: ['Sentry', 'GitHub', 'Vercel', 'Google Analytics', 'PostgreSQL', 'Node.js'],
    handover: [
      'Access stays with you; we work inside your accounts',
      'A log of every change we make',
      'Backups you can restore without us',
      'Monthly notes on health and next steps',
      'Cancel any month with a clean handover',
    ],
  },
}

export function getServiceExtras(slug: string): ServiceExtras | undefined {
  return serviceExtras[slug]
}
