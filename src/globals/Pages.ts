import type { GlobalConfig } from 'payload'

import {
  aboutPrinciples,
  aboutStatement,
  aboutTeam,
  careersValues,
  contactChannels,
  contactChecklist,
  contactQuestions,
  hiringSteps,
  pageDefaults,
} from '@/config/page-content'

import { cardsField, globalAccess, headingGroup, heroMediaFields, linesField, questionsField, revalidateGlobal, textField } from './shared'

const heroFields = (title: string, lede: string, withMedia: boolean) => [
  textField('heroTitle', 'Headline', title, { description: 'The last word takes the lime accent.', maxLength: 80 }),
  textField('heroLede', 'Sentence under the headline', lede, { maxLength: 300, textarea: true }),
  ...(withMedia ? heroMediaFields() : []),
]

export const AboutPage: GlobalConfig = {
  slug: 'about-page',
  label: 'About page',
  access: globalAccess,
  admin: { group: 'Pages' },
  hooks: { afterChange: [revalidateGlobal('globals')] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        { label: 'Hero', fields: heroFields(pageDefaults.about.title, pageDefaults.about.lede, true) },
        {
          label: 'Sections',
          fields: [
            headingGroup('principlesHeading', 'Beliefs heading', pageDefaults.about.principles.title, pageDefaults.about.principles.lede),
            cardsField('principles', 'Beliefs', aboutPrinciples),
            textField('statementTitle', 'Statement label', pageDefaults.about.statementTitle, { maxLength: 60 }),
            textField('statement', 'Statement', aboutStatement, { maxLength: 400, textarea: true }),
            headingGroup('teamHeading', 'Team heading', pageDefaults.about.team.title, pageDefaults.about.team.lede),
            cardsField('team', 'Roles', aboutTeam),
            headingGroup('howHeading', 'How we work heading', pageDefaults.about.how.title, pageDefaults.about.how.lede),
            headingGroup('stackHeading', 'Tools heading', pageDefaults.about.stack.title, pageDefaults.about.stack.lede),
          ],
        },
      ],
    },
  ],
}

export const ContactPage: GlobalConfig = {
  slug: 'contact-page',
  label: 'Contact page',
  access: globalAccess,
  admin: { group: 'Pages' },
  hooks: { afterChange: [revalidateGlobal('globals')] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        { label: 'Hero', fields: heroFields(pageDefaults.contact.title, pageDefaults.contact.lede, false) },
        {
          label: 'Sections',
          fields: [
            headingGroup('channelsHeading', 'Channels heading', pageDefaults.contact.channels.title, pageDefaults.contact.channels.lede),
            cardsField('channels', 'Channels', contactChannels),
            textField('checklistTitle', 'Checklist heading', pageDefaults.contact.checklistTitle, { maxLength: 120 }),
            linesField('checklist', 'Checklist', contactChecklist),
            textField('questionsTitle', 'Questions heading', pageDefaults.contact.questionsTitle, { maxLength: 120 }),
            questionsField('questions', 'Questions', contactQuestions),
          ],
        },
      ],
    },
  ],
}

export const CareersPage: GlobalConfig = {
  slug: 'careers-page',
  label: 'Careers page',
  access: globalAccess,
  admin: { group: 'Pages' },
  hooks: { afterChange: [revalidateGlobal('globals')] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        { label: 'Hero', fields: heroFields(pageDefaults.careers.title, pageDefaults.careers.lede, true) },
        {
          label: 'Sections',
          fields: [
            headingGroup('valuesHeading', 'Culture heading', pageDefaults.careers.values.title, pageDefaults.careers.values.lede),
            cardsField('values', 'Culture', careersValues),
            headingGroup('emptyState', 'When no roles are open', pageDefaults.careers.empty.title, pageDefaults.careers.empty.lede),
            headingGroup('hiringHeading', 'Hiring heading', pageDefaults.careers.hiring.title, pageDefaults.careers.hiring.lede),
            {
              name: 'hiringSteps',
              type: 'array',
              admin: { initCollapsed: true },
              defaultValue: hiringSteps.map((step) => ({ ...step })),
              fields: [
                { type: 'row', fields: [{ name: 'title', type: 'text', maxLength: 80, required: true }, { name: 'duration', type: 'text', maxLength: 60 }] },
                { name: 'text', type: 'textarea', maxLength: 400, required: true },
              ],
              label: 'Hiring steps',
              maxRows: 8,
            },
          ],
        },
      ],
    },
  ],
}
