import type { Guide } from './types'

export const choosingAStack: Guide = {
  slug: 'nextjs-wordpress-or-shopify',
  title: 'Next.js, WordPress or Shopify: which one should your website use?',
  excerpt:
    'Three popular ways to build a business website, each excellent at different jobs. How to choose based on what your site needs to do, not on trends.',
  category: 'Technology',
  readingMinutes: 6,
  publishedAt: '2026-12-07',
  author: 'Codedway team',
  hue: 24,
  image: {
    src: '/media/guides/choosing-a-stack.jpg',
    alt: 'Close-up of a code editor on a laptop screen, lit in warm red and violet',
    width: 1920,
    height: 1280,
    credit: 'Photo by Daniil Komov on Pexels',
    creditUrl: 'https://www.pexels.com/photo/close-up-of-computer-screen-with-code-and-reflection-34803998/',
    position: '50% 45%',
  },
  takeaways: [
    'Shopify is usually the right start for a store that mainly sells products.',
    'WordPress suits content-heavy sites run by non-technical teams on a modest budget.',
    'Next.js fits when the site is part of a product, needs custom features, or must be very fast.',
  ],
  sections: [
    {
      heading: 'Start from the job the site has to do',
      paragraphs: [
        'A brochure site, an online store and a customer portal are different products. The right platform is the one that makes your main job simple and keeps running costs and upkeep reasonable for your team.',
      ],
    },
    {
      heading: 'Shopify: when selling is the point',
      paragraphs: [
        'Shopify handles products, inventory, checkout, payments, taxes and order management out of the box, and is maintained for you. For most stores that is a large amount of work you never have to build or secure.',
        'Its limits show when you need unusual checkout flows, complex pricing, or deep integration with other systems. Then a headless setup, with Shopify behind a custom Next.js storefront, can give you both.',
      ],
    },
    {
      heading: 'WordPress: when content is the point',
      paragraphs: [
        'WordPress is widely known, so editors and freelancers are easy to find, and publishing pages and posts is familiar to most teams.',
        'It needs care: plugins and themes must be kept updated, and a site built from many plugins can become slow and fragile. Choose a lean theme, few plugins and a maintenance plan.',
      ],
    },
    {
      heading: 'Next.js: when the site is part of a product',
      paragraphs: [
        'Next.js is a React framework for building fast, custom web applications. It suits sites with logins, dashboards, bookings, search, personalised content or anything beyond pages and posts.',
        'Paired with a headless CMS, your team can still edit content without a developer. The trade-off is that changes to features need a developer, so it fits teams planning ongoing product work.',
      ],
    },
    {
      heading: 'Questions that settle it',
      paragraphs: ['Answer these honestly and the choice usually becomes clear.'],
      list: [
        'Is selling products the main purpose? Lean towards Shopify.',
        'Will non-technical staff publish lots of content weekly? Consider WordPress or a headless CMS.',
        'Do users log in, book, pay in custom ways or use tools on the site? Lean towards Next.js.',
        'Who will maintain it in a year, and what will that cost each month?',
      ],
    },
    {
      heading: 'Whatever you pick',
      paragraphs: [
        'Make sure the domain, hosting, platform account and code repository are in your name, and that you have a way to export your content. That keeps every future option open.',
      ],
    },
  ],
}
