import type { Guide } from './types'

export const aiChecklist: Guide = {
  slug: 'adding-ai-to-your-product-checklist',
  title: 'Adding AI to your product without wasting money: a practical checklist',
  excerpt:
    'AI features work best on narrow, repetitive tasks with a human check. A checklist for picking the right use case, protecting your data and keeping costs predictable.',
  category: 'AI',
  readingMinutes: 7,
  publishedAt: '2026-12-07',
  author: 'Codedway team',
  hue: 300,
  takeaways: [
    'Pick one repetitive task with clear right and wrong answers before anything ambitious.',
    'Collect real examples first; they become your test set and your measure of success.',
    'Plan for mistakes with confidence checks and a human review step.',
  ],
  sections: [
    {
      heading: 'Choose a narrow, boring task',
      paragraphs: [
        'The best first AI features are unglamorous: reading invoices, sorting support emails, drafting replies for a person to approve, or searching your own documents. They happen often, follow patterns, and are easy to check.',
        'Avoid starting with open-ended goals such as "an AI assistant for everything". They are hard to test and hard to trust.',
      ],
    },
    {
      heading: 'Gather examples before you build',
      paragraphs: [
        'Collect 50 to 200 real examples of the task with the correct answer for each. This set tells you whether a model is good enough, lets you compare options fairly, and catches regressions later.',
      ],
    },
    {
      heading: 'Protect your data',
      paragraphs: ['Ask these questions of any AI integration.'],
      list: [
        'Does the provider use API data for training? Choose options that do not.',
        'Where is data stored and for how long?',
        'Can users only search documents they are allowed to see?',
        'Is personal or sensitive information removed or masked where it is not needed?',
      ],
    },
    {
      heading: 'Design for mistakes',
      paragraphs: [
        'Models make mistakes, sometimes confidently. Good AI features show their sources, flag low-confidence results, and send uncertain cases to a person.',
        'Treat the first release as assisted work rather than full automation. Automate fully only where the measured error rate is acceptable for the job.',
      ],
    },
    {
      heading: 'Keep costs predictable',
      paragraphs: [
        'Usage-based pricing can surprise you. Log every request, set limits per user and per day, cache repeated answers, and use smaller, cheaper models wherever they pass your test set.',
      ],
    },
    {
      heading: 'Measure what matters',
      paragraphs: [
        'Decide up front how you will judge success: time saved per task, share of results accepted without edits, or fewer support tickets. Review the numbers monthly and improve prompts and data rather than guessing.',
      ],
    },
    {
      heading: 'The checklist',
      paragraphs: ['Before you commit budget, make sure you can tick each of these.'],
      list: [
        'One clear, repetitive task chosen',
        'Real examples with correct answers collected',
        'Data privacy questions answered in writing',
        'Human review path for uncertain results',
        'Usage limits and cost tracking in place',
        'A success measure agreed with the people who do the work today',
      ],
    },
  ],
}
