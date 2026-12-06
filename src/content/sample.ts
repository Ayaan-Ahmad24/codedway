/**
 * SAMPLE CONTENT — placeholders so the design can be reviewed with realistic
 * material while real projects, quotes and numbers are gathered.
 *
 * Every client, quote, figure and price below is invented. None of it may be
 * shown publicly as fact. `showSampleContent` keeps it out of Production: it is
 * on in local development, and on a Vercel Preview only when
 * CODEDWAY_SAMPLE_CONTENT=on. It is never on when VERCEL_ENV is "production".
 * As soon as verified content is published in the CMS, the CMS version wins.
 */

const vercelEnv = process.env.VERCEL_ENV?.trim().toLowerCase()

export const showSampleContent =
  vercelEnv !== 'production' &&
  (process.env.NODE_ENV === 'development' || process.env.CODEDWAY_SAMPLE_CONTENT === 'on')

export interface ShowcaseProject {
  readonly slug: string
  readonly href: string
  readonly title: string
  readonly client: string
  readonly sector: string
  readonly year: string
  readonly summary: string
  readonly result: string
  readonly resultLabel: string
  readonly stack: readonly string[]
  /** Hue and pattern for the code-drawn cover art. */
  readonly art: { readonly hue: number; readonly pattern: 'orbit' | 'grid' | 'wave' | 'stack' }
}

export interface ShowcaseTestimonial {
  readonly quote: string
  readonly name: string
  readonly role: string
  readonly company: string
}

export interface PricingPlan {
  readonly name: string
  readonly price: string
  readonly cadence: string
  readonly description: string
  readonly includes: readonly string[]
  readonly featured?: boolean
}

export const sampleProjects: readonly ShowcaseProject[] = [
  {
    slug: 'routepak-fleet',
    href: '/work',
    title: 'Fleet dispatch for a Karachi logistics company',
    client: 'RoutePak',
    sector: 'Logistics',
    year: '2026',
    summary:
      'A dispatcher dashboard and a driver app that replaced WhatsApp groups and paper slips for 140 delivery vans.',
    result: '31%',
    resultLabel: 'fewer missed delivery windows in the first quarter',
    stack: ['Next.js', 'React Native', 'PostgreSQL', 'Google Maps'],
    art: { hue: 82, pattern: 'orbit' },
  },
  {
    slug: 'medinote-clinics',
    href: '/work',
    title: 'Patient booking and records for a clinic network',
    client: 'MediNote',
    sector: 'Healthcare',
    year: '2025',
    summary:
      'Online booking, SMS reminders and a doctor-facing record view for six clinics in Lahore and Islamabad.',
    result: '2.4×',
    resultLabel: 'more appointments booked online',
    stack: ['Next.js', 'Payload CMS', 'Twilio', 'PostgreSQL'],
    art: { hue: 168, pattern: 'grid' },
  },
  {
    slug: 'souq-threads',
    href: '/work',
    title: 'Headless storefront for a Dubai fashion label',
    client: 'Souq Threads',
    sector: 'E-commerce',
    year: '2025',
    summary:
      'A Shopify-backed storefront in English and Arabic with right-to-left layouts and a one-page mobile checkout.',
    result: '1.1s',
    resultLabel: 'median page load on mobile, down from 4.8s',
    stack: ['Shopify', 'Next.js', 'Stripe', 'Vercel'],
    art: { hue: 24, pattern: 'wave' },
  },
  {
    slug: 'ledgerly-ai',
    href: '/work',
    title: 'AI invoice reading for a UK bookkeeping firm',
    client: 'Ledgerly',
    sector: 'Fintech',
    year: '2026',
    summary:
      'Uploaded invoices are read, checked and posted to Xero automatically, with a human review queue for anything unsure.',
    result: '18 hrs',
    resultLabel: 'of manual entry saved each week',
    stack: ['Python', 'Anthropic API', 'pgvector', 'Xero API'],
    art: { hue: 262, pattern: 'stack' },
  },
]

export const sampleTestimonials: readonly ShowcaseTestimonial[] = [
  {
    quote:
      'They told us on the first call which half of our feature list to drop. That advice saved us two months, and the half they built is what our drivers actually use.',
    name: 'Hamza Qureshi',
    role: 'Operations Director',
    company: 'RoutePak',
  },
  {
    quote:
      'Every Friday there was a link we could click and try. Our doctors were testing the booking flow in week three, not at the end.',
    name: 'Dr. Ayesha Malik',
    role: 'Managing Partner',
    company: 'MediNote Clinics',
  },
  {
    quote:
      'Arabic layouts usually break. Theirs did not. The store launched on the date they gave us, at the price they quoted.',
    name: 'Omar Haddad',
    role: 'Founder',
    company: 'Souq Threads',
  },
]

export const sampleStats = [
  { value: '6 yrs', label: 'building software together' },
  { value: '40+', label: 'products shipped' },
  { value: '9', label: 'countries served' },
  { value: '1 day', label: 'average reply time' },
] as const

export const samplePricing: readonly PricingPlan[] = [
  {
    name: 'Design sprint',
    price: 'from $1,500',
    cadence: 'one-off, 2 weeks',
    description: 'Turn an idea into a tested, clickable prototype and a build plan.',
    includes: ['Workshops with your team', 'Clickable prototype', 'Fixed quote for the build'],
  },
  {
    name: 'Product build',
    price: 'from $8,000',
    cadence: 'fixed price per release',
    description: 'A web or mobile product designed, built and launched end to end.',
    includes: ['Design and development', 'Weekly preview links', 'Launch and 30 days of fixes'],
    featured: true,
  },
  {
    name: 'Care plan',
    price: 'from $600',
    cadence: 'per month',
    description: 'Keep a live product fast, secure and improving every month.',
    includes: ['Updates and monitoring', 'Fixes within 2 business days', 'Small features each month'],
  },
]
