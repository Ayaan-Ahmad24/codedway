/** Code defaults for homepage copy. The Homepage global overrides any of these once saved. */
export const homeDefaults = {
  headline: 'Software that earns its keep.',
  lede: 'Senior designers and engineers building web, mobile and AI products.',
  facts: [
    { label: 'Based in', value: 'Pakistan, working worldwide' },
    { label: 'Replies', value: 'within one business day' },
    { label: 'You own', value: 'All code, designs and accounts' },
  ],
  services: {
    title: 'Six ways we help you ship.',
    lede: 'Pick one, or let us combine them. Every engagement starts with a free call and a fixed quote.',
  },
  kinetic: [
    ['Design', 'Build', 'Launch', 'Care'],
    ['Web', 'Mobile', 'AI', 'Commerce'],
  ],
  manifesto:
    'We take on a few projects at a time. Every one gets a [written quote,] a [working link every Friday,] and a [clean handover] of code, designs and accounts when it ships.',
  week: {
    title: 'A week on a Codedway project.',
    lede: 'The same rhythm from the first week to launch.',
    items: [
      { day: 'Monday', title: 'Agree the week', text: 'We write down what will ship by Friday and send it to you before work starts.' },
      { day: 'Tuesday to Thursday', title: 'Build in the open', text: 'You see the task board and can message the designers and engineers doing the work.' },
      { day: 'Friday', title: 'A link to try', text: 'A working preview you can click through on your own phone, not a slide deck.' },
      { day: 'Any day', title: 'Scope stays honest', text: 'New ideas are welcome. Each one is quoted in writing before anyone starts on it.' },
      { day: 'Launch day', title: 'Everything is yours', text: 'Code, designs, domains and accounts are handed over in your name, with notes.' },
    ],
  },
  process: {
    title: 'How a project runs.',
    lede: 'Four stages, the same every time, so you always know what happens next and what it costs.',
  },
  workTitle: 'Work that is out in the world.',
  voices: { title: 'In their words.', lede: 'Founders and teams on what it was like to build with us.' },
  pricing: {
    title: 'Clear prices, agreed up front.',
    lede: 'Starting points for planning. Your fixed quote follows a free scoping call.',
  },
  faqTitle: 'Questions clients ask first.',
  closing: { title: 'Have something to build?', lede: 'Tell us about it.' },
} as const
