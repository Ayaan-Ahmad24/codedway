import type { Guide } from './types'

export const ownYourCode: Guide = {
  slug: 'own-your-code-accounts-checklist',
  title: 'Owning your software: the accounts and files you should hold from day one',
  excerpt:
    'If a developer disappears tomorrow, could you keep your product running? The accounts, access and documents every business should own outright.',
  category: 'Ownership',
  readingMinutes: 5,
  publishedAt: '2026-12-07',
  author: 'Codedway team',
  hue: 132,
  takeaways: [
    'Every account (domain, hosting, code, stores) should be registered to your business.',
    'Give developers access as members, never let them own the account.',
    'Ask for a short handover document and test that you can log in to everything.',
  ],
  sections: [
    {
      heading: 'Why ownership matters',
      paragraphs: [
        'Many businesses only discover they do not control their own product when a freelancer becomes unreachable or a relationship ends badly. Getting access back can take weeks, and sometimes it is not possible at all.',
        'The fix is simple and costs nothing: set accounts up in your name at the start and invite developers in.',
      ],
    },
    {
      heading: 'Accounts to own',
      paragraphs: ['Register each of these with a business email address you control.'],
      list: [
        'Domain name registrar and DNS',
        'Code repository organisation (for example GitHub)',
        'Hosting and database accounts',
        'Apple App Store and Google Play developer accounts',
        'Payment gateway, email, SMS and analytics services',
        'Design files workspace',
      ],
    },
    {
      heading: 'Give access, not ownership',
      paragraphs: [
        'Invite developers and agencies as members with the permissions they need. When work ends you remove them in a click, without moving anything.',
        'Avoid shared passwords. Use each service’s team features and turn on two-factor authentication for owners.',
      ],
    },
    {
      heading: 'Get it in writing',
      paragraphs: [
        'Your agreement should say that code, designs and content created for you belong to you once paid for, and that the developer will hand over everything if the work ends.',
      ],
    },
    {
      heading: 'Ask for a handover document',
      paragraphs: ['A one or two page note is enough. It should cover:'],
      list: [
        'Where the code lives and how to run it',
        'Where it is hosted and how it is deployed',
        'Which outside services it uses and what each costs',
        'How backups work and how to restore one',
        'Known issues and the next recommended improvements',
      ],
    },
    {
      heading: 'Test it',
      paragraphs: [
        'Once a quarter, log in to each account yourself and check you still have owner access. It takes ten minutes and could save your product.',
      ],
    },
  ],
}
