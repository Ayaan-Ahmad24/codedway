import type { FeatureItem, QuestionItem, StepItem } from '@/components/studio/PageSections'

/** Copy for the About, Contact and Careers pages. Principles and process only: no invented figures. */

export const aboutStatement =
  'Too many software projects end with a missed deadline, a surprise invoice and code the client cannot get back. Codedway is set up so none of those can happen to you.'

export const aboutPrinciples: readonly FeatureItem[] = [
  {
    icon: 'users',
    title: 'Senior hands on the work',
    text: 'The people on your first call are the people who design and build your product. Nothing is passed down a chain.',
  },
  {
    icon: 'rocket',
    title: 'Small, finished batches',
    text: 'We ship in weekly slices you can click, so problems surface on a Friday instead of at launch.',
  },
  {
    icon: 'chat',
    title: 'Plain language',
    text: 'Quotes, updates and trade-offs are written so a non-technical founder can make the call with confidence.',
  },
  {
    icon: 'code',
    title: 'Boring, proven technology',
    text: 'We choose well-supported tools so your product is easy to hire for, host and maintain after we hand it over.',
  },
]

export const aboutTeam: readonly FeatureItem[] = [
  {
    icon: 'compass',
    title: 'Product lead',
    text: 'Owns scope, the weekly plan and your inbox. One person who always knows where the project stands.',
  },
  {
    icon: 'design',
    title: 'Designer',
    text: 'Turns the brief into flows and screens you can test, then keeps the build faithful to them.',
  },
  {
    icon: 'git',
    title: 'Engineers',
    text: 'Build the product in small reviewed pull requests, with tests on the parts that handle money and data.',
  },
  {
    icon: 'care',
    title: 'Quality and handover',
    text: 'Checks every release on real devices and prepares the documentation, accounts and access you keep.',
  },
]

export const contactChannels: readonly FeatureItem[] = [
  {
    icon: 'mail',
    title: 'Email',
    text: 'Write to codedwayofficial@gmail.com with a few lines about the idea. Attach anything you already have.',
  },
  {
    icon: 'file',
    title: 'Send a brief',
    text: 'If you have a written brief or a list of features, send it along. A rough one is fine; we will ask the rest.',
  },
  {
    icon: 'clock',
    title: 'Book a call',
    text: 'Ask for a call in your message and we will reply with times that suit your time zone.',
  },
]

export const contactChecklist: readonly string[] = [
  'What the product should do, in a sentence or two',
  'Who will use it and how they do the job today',
  'Any deadline that matters, and why',
  'A budget range, even a rough one',
  'Links to anything that exists already: designs, a site, an app',
]

export const contactQuestions: readonly QuestionItem[] = [
  {
    question: 'Is the first call really free?',
    answer: 'Yes. The scoping call is free and comes with no obligation. You leave with a clear idea of what to build first.',
  },
  {
    question: 'Will you sign an NDA?',
    answer: 'Yes. Send yours or ask for ours before you share details, and we will sign it before the call.',
  },
  {
    question: 'How soon can you start?',
    answer: 'It depends on what is already in progress. We tell you the earliest start date in the written quote.',
  },
]

export const careersValues: readonly FeatureItem[] = [
  {
    icon: 'globe',
    title: 'Remote-first',
    text: 'Work from where you do your best work, overlapping with the team during Pakistan working hours.',
  },
  {
    icon: 'git',
    title: 'Reviewed work',
    text: 'Every pull request is reviewed by a senior engineer, so you learn on real products with real feedback.',
  },
  {
    icon: 'users',
    title: 'Close to clients',
    text: 'You show your own work in the Friday demo and hear directly from the people who use it.',
  },
  {
    icon: 'handshake',
    title: 'Clear expectations',
    text: 'Each role is written down with its scope, hours and how it is reviewed, before you apply.',
  },
]

export const hiringSteps: readonly StepItem[] = [
  {
    title: 'Apply',
    text: 'Send your CV through the role page, with a line on why the role suits you.',
  },
  {
    title: 'Intro call',
    duration: 'About 30 minutes',
    text: 'A conversation about the role, how we work and what you are looking for next.',
  },
  {
    title: 'Practical task',
    text: 'A short, time-boxed task close to the real work, reviewed with you afterwards.',
  },
  {
    title: 'Offer',
    text: 'A written offer with the role, hours and terms, and a first week planned with your lead.',
  },
]

/** Headings and hero copy for the About, Contact and Careers pages; the page globals override them. */
export const pageDefaults = {
  about: {
    title: 'A small studio that ships.',
    lede: 'Codedway is a remote-first software studio in Pakistan that designs and builds web apps, mobile apps and AI features for startups and growing businesses worldwide.',
    principles: { title: 'What we believe.', lede: 'Four habits that shape every project, whatever its size.' },
    statementTitle: 'Why we exist',
    team: { title: 'Who you work with.', lede: 'Every project is staffed by the same four roles, sized to the work.' },
    how: { title: 'How we work with you.', lede: 'Senior people on every project, written scope before any code, and a working preview every week.' },
    stack: { title: 'Tools we know well.', lede: 'We pick boring, well-supported technology so your product is easy to hire for and maintain.' },
  },
  contact: {
    title: 'Let’s talk about your project.',
    lede: 'Tell us what you are building. A real person replies within one business day, usually with a time for a free 30‑minute call.',
    channels: { title: 'Other ways to reach us.', lede: 'The form is quickest, but any of these reaches the same people.' },
    checklistTitle: 'What helps us quote fast.',
    questionsTitle: 'Before you write.',
  },
  careers: {
    title: 'Build useful software with us.',
    lede: 'Real openings only, each with the role, location and application deadline written down.',
    values: { title: 'How we work together.', lede: 'What working at Codedway looks like day to day.' },
    empty: {
      title: 'No open roles right now.',
      lede: 'When a role opens it appears here with the full description and how to apply. Until then you are welcome to introduce yourself by email.',
    },
    hiring: { title: 'How hiring works.', lede: 'Four steps, each with a clear next date, so you are never left guessing.' },
  },
} as const
