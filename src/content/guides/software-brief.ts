import type { Guide } from './types'

export const softwareBrief: Guide = {
  slug: 'how-to-write-a-software-brief',
  title: 'How to write a software brief that gets you an accurate quote',
  excerpt:
    'Vague briefs get vague prices. Here is what to put in a one-page brief so any studio can quote your project properly, and what you can safely leave out.',
  category: 'Planning',
  readingMinutes: 6,
  publishedAt: '2026-12-07',
  author: 'Codedway team',
  hue: 82,
  image: {
    src: '/media/guides/software-brief.jpg',
    alt: 'Hands holding a pen over a grid notebook beside an open laptop on a white desk',
    width: 1920,
    height: 2880,
    credit: 'Photo by cottonbro studio on Pexels',
    creditUrl: 'https://www.pexels.com/photo/person-holding-a-pen-7428865/',
    position: '50% 30%',
  },
  takeaways: [
    'Describe the problem and the people who have it before you list features.',
    'Separate what must exist at launch from what would be nice later.',
    'Name every system the product has to talk to; integrations drive cost more than screens do.',
  ],
  sections: [
    {
      heading: 'Start with the problem, not the feature list',
      paragraphs: [
        'The most useful first paragraph of a brief explains what is going wrong today and who it is going wrong for. "Our dispatchers track 60 deliveries a day on WhatsApp and lose orders" tells a team far more than "we need a logistics app".',
        'When the problem is clear, a good studio can suggest a smaller, cheaper way to solve it. When only features are listed, every feature gets priced, including the ones nobody will use.',
      ],
    },
    {
      heading: 'Who uses it, and on what',
      paragraphs: [
        'List each type of user and what they need to get done. Customers, staff, managers and admins usually need different screens and permissions.',
        'Say which devices they use. A field team on mid-range Android phones with weak signal needs a different product from office staff on laptops.',
      ],
      list: [
        'Who are the users and roughly how many of each?',
        'What does each one need to do in a typical day?',
        'Which devices, browsers and languages must work?',
      ],
    },
    {
      heading: 'Must-have at launch versus later',
      paragraphs: [
        'Split your ideas into two lists. The first is the smallest version that solves the problem for real users. The second is everything else.',
        'This one step usually changes a quote more than any negotiation, because it lets the team price a first release you can ship quickly and then grow.',
      ],
    },
    {
      heading: 'Integrations, data and content',
      paragraphs: [
        'Payments, SMS, maps, accounting software, an existing database or ERP: every connection to another system adds work and risk. Name each one, and say whether it has documentation or an API.',
        'Mention any data you need to move from an old system and who will write the content. Migrating messy spreadsheets is real work and should be in the quote, not discovered later.',
      ],
    },
    {
      heading: 'Constraints worth stating early',
      paragraphs: ['A few lines on these saves weeks of back and forth.'],
      list: [
        'A launch date and why it matters (an event, a season, a funding round)',
        'A budget range, even a rough one, so the team can propose the right scope',
        'Legal or privacy needs, such as health or financial data',
        'Who on your side makes decisions and can review work each week',
      ],
    },
    {
      heading: 'What you can leave out',
      paragraphs: [
        'You do not need to choose a programming language, design the database or draw every screen. A good studio should recommend those and explain the trade-offs in plain language.',
        'Examples help more than specifications: links to products you like, screenshots of tools you use today, and a short note on what you like or dislike about each.',
      ],
    },
    {
      heading: 'A simple template',
      paragraphs: [
        'One page is enough: the problem, the users, the launch list, the later list, integrations, constraints and three examples you like. Send that, ask for a written scope back, and compare quotes on the same scope rather than on headline price.',
      ],
    },
  ],
}
