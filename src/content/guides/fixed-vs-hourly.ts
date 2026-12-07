import type { Guide } from './types'

export const fixedVsHourly: Guide = {
  slug: 'fixed-price-vs-hourly-software-projects',
  title: 'Fixed price or hourly? Choosing a contract for your software project',
  excerpt:
    'Both models work when they match the kind of uncertainty in your project. A plain guide to when each one protects you, and the clauses to look for.',
  category: 'Planning',
  readingMinutes: 5,
  publishedAt: '2026-12-07',
  author: 'Codedway team',
  hue: 168,
  image: {
    src: '/media/guides/fixed-vs-hourly.jpg',
    alt: 'A calculator, keyboard and desk calendar on a tidy white desk',
    width: 1920,
    height: 1336,
    credit: 'Photo by Jakub Zerdzicki on Pexels',
    creditUrl: 'https://www.pexels.com/photo/office-desktop-home-accounting-equipment-16213402/',
    position: '50% 78%',
  },
  takeaways: [
    'Fixed price suits work you can describe clearly up front; hourly suits work you need to explore.',
    'A fixed price is only as good as the written scope behind it.',
    'Many projects run best as a fixed-price first release followed by a monthly retainer.',
  ],
  sections: [
    {
      heading: 'What fixed price really means',
      paragraphs: [
        'With a fixed price, the studio agrees to deliver a defined scope for an agreed amount. You know the cost before work starts, and the risk of underestimating sits with the studio.',
        'The catch is the word "defined". If the scope is vague, both sides will disagree later about what was included. That is why a fixed quote should always come with a written scope listing screens, features, integrations and what is not included.',
      ],
    },
    {
      heading: 'What hourly or time-and-materials means',
      paragraphs: [
        'With hourly billing you pay for the time spent. It is flexible: priorities can change every week without renegotiating a contract.',
        'The risk of the work taking longer sits with you, so hourly works best when you have someone close to the project who reviews progress often and can say stop.',
      ],
    },
    {
      heading: 'Which to choose',
      paragraphs: ['Match the contract to the uncertainty in the work.'],
      list: [
        'Choose fixed price for a first release with a clear goal, a website, a store, or a defined feature.',
        'Choose hourly for research, prototypes, rescuing an unfamiliar codebase, or ongoing improvements where the list keeps changing.',
        'Choose a monthly retainer for maintenance and steady small improvements after launch.',
      ],
    },
    {
      heading: 'Changes during a fixed-price project',
      paragraphs: [
        'New ideas always appear once people see working software. A healthy fixed-price contract has a simple change process: each new request is written down, priced, and approved before anyone works on it.',
        'Be wary of a fixed price with no change process at all. Either the price includes a large hidden buffer, or disagreements will arrive at the end.',
      ],
    },
    {
      heading: 'Clauses worth checking',
      paragraphs: ['Whichever model you choose, look for these in the agreement.'],
      list: [
        'Payment tied to milestones you can see and test, not to dates alone',
        'A preview or staging link you can use throughout the project',
        'A warranty period for fixing bugs after launch',
        'Ownership of code, designs and accounts transferring to you',
        'A notice period and a handover if either side ends the work early',
      ],
    },
  ],
}
