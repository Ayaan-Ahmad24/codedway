import type { Field, GlobalConfig } from 'payload'

import { commitments, faqs, processSteps } from '@/config/site'
import { homeDefaults } from '@/config/home-content'
import { samplePricing } from '@/content/sample'

import { globalAccess, headingGroup, linesField, questionsField, revalidateGlobal, textField } from './shared'

const toggle = (name: string, label: string): Field => ({ name, type: 'checkbox', defaultValue: true, label })

/** Every word on the homepage, section by section, with switches to hide whole sections. */
export const Homepage: GlobalConfig = {
  slug: 'homepage',
  label: 'Homepage',
  access: globalAccess,
  admin: { description: 'Headline, sections, pricing, questions and the closing call to action.', group: 'Pages' },
  hooks: { afterChange: [revalidateGlobal('globals')] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Hero',
          fields: [
            textField('heroHeadline', 'Headline', homeDefaults.headline, { description: 'Seven words or fewer reads best. Each word rises in turn.', maxLength: 60 }),
            textField('heroLede', 'Sentence under the headline', homeDefaults.lede, { maxLength: 160, textarea: true }),
            {
              type: 'row',
              fields: [textField('heroPrimary', 'Main button', 'Start a project', { maxLength: 40 }), textField('heroSecondary', 'Second button', 'How we work', { maxLength: 40 })],
            },
            {
              name: 'heroFacts',
              type: 'array',
              defaultValue: homeDefaults.facts.map((item) => ({ ...item })),
              fields: [{ type: 'row', fields: [{ name: 'label', type: 'text', maxLength: 40, required: true }, { name: 'value', type: 'text', maxLength: 80, required: true }] }],
              label: 'Facts beside the headline',
              maxRows: 4,
            },
          ],
        },
        {
          label: 'Services',
          fields: [
            headingGroup('servicesHeading', 'Services heading', homeDefaults.services.title, homeDefaults.services.lede),
            linesField('kineticTop', 'Moving band, top row', homeDefaults.kinetic[0], 24),
            linesField('kineticBottom', 'Moving band, bottom row', homeDefaults.kinetic[1], 24),
          ],
        },
        {
          label: 'Story',
          fields: [
            textField('manifesto', 'Pinned statement', homeDefaults.manifesto, {
              description: 'Wrap words in [square brackets] to highlight them in lime.',
              maxLength: 400,
              textarea: true,
            }),
            headingGroup('weekHeading', 'Week heading', homeDefaults.week.title, homeDefaults.week.lede),
            {
              name: 'week',
              type: 'array',
              admin: { initCollapsed: true },
              defaultValue: homeDefaults.week.items.map((item) => ({ ...item })),
              fields: [
                { name: 'day', type: 'text', maxLength: 40, required: true },
                { name: 'title', type: 'text', maxLength: 80, required: true },
                { name: 'text', type: 'textarea', maxLength: 300, required: true },
              ],
              label: 'Week cards',
              maxRows: 8,
            },
          ],
        },
        {
          label: 'Process',
          fields: [
            headingGroup('processHeading', 'Process heading', homeDefaults.process.title, homeDefaults.process.lede),
            {
              name: 'steps',
              type: 'array',
              admin: { initCollapsed: true },
              defaultValue: processSteps.map((step) => ({ duration: step.duration, text: step.description, title: step.title })),
              fields: [
                { type: 'row', fields: [{ name: 'title', type: 'text', maxLength: 80, required: true }, { name: 'duration', type: 'text', maxLength: 60 }] },
                { name: 'text', type: 'textarea', maxLength: 400, required: true },
              ],
              label: 'Steps',
              maxRows: 8,
            },
            {
              name: 'commitments',
              type: 'array',
              admin: { initCollapsed: true },
              defaultValue: commitments.map((item) => ({ text: item.description, title: item.title })),
              fields: [
                { name: 'title', type: 'text', maxLength: 80, required: true },
                { name: 'text', type: 'textarea', maxLength: 300, required: true },
              ],
              label: 'Promises',
              maxRows: 8,
            },
          ],
        },
        {
          label: 'Proof',
          fields: [
            textField('workTitle', 'Case studies heading', homeDefaults.workTitle, { maxLength: 120 }),
            headingGroup('voicesHeading', 'Client quotes heading', homeDefaults.voices.title, homeDefaults.voices.lede),
          ],
        },
        {
          label: 'Pricing',
          fields: [
            {
              name: 'showPricing',
              type: 'checkbox',
              admin: { description: 'Only tick once every price below is one you will honour.' },
              defaultValue: false,
              label: 'Show pricing on the homepage',
            },
            headingGroup('pricingHeading', 'Pricing heading', homeDefaults.pricing.title, homeDefaults.pricing.lede),
            {
              name: 'plans',
              type: 'array',
              admin: { initCollapsed: true },
              defaultValue: samplePricing.map((plan) => ({ ...plan, featured: Boolean(plan.featured), includes: plan.includes.map((text) => ({ text })) })),
              fields: [
                { type: 'row', fields: [{ name: 'name', type: 'text', maxLength: 60, required: true }, { name: 'price', type: 'text', admin: { description: 'e.g. “from $1,500”' }, maxLength: 40, required: true }] },
                { type: 'row', fields: [{ name: 'cadence', type: 'text', maxLength: 60, required: true }, { name: 'featured', type: 'checkbox', label: 'Highlight this plan' }] },
                { name: 'description', type: 'textarea', maxLength: 240, required: true },
                linesField('includes', 'Includes', [], 100),
              ],
              label: 'Plans',
              maxRows: 4,
            },
          ],
        },
        {
          label: 'Questions',
          fields: [
            textField('faqTitle', 'Questions heading', homeDefaults.faqTitle, { maxLength: 120 }),
            questionsField('faqs', 'Questions', faqs),
          ],
        },
        {
          label: 'Closing',
          fields: [
            textField('closingTitle', 'Heading', homeDefaults.closing.title, { maxLength: 80 }),
            textField('closingLede', 'Sentence', homeDefaults.closing.lede, { description: 'The reply time from Site settings is added after this sentence.', maxLength: 160 }),
            textField('closingButton', 'Button', 'Start a project', { maxLength: 40 }),
          ],
        },
        {
          label: 'Sections',
          description: 'Switch whole sections off without losing their content.',
          fields: [
            toggle('showLayers', 'Layers scene (how a product comes together)'),
            toggle('showKinetic', 'Moving word band'),
            toggle('showManifesto', 'Pinned statement'),
            toggle('showWeek', 'Week cards'),
            toggle('showJournal', 'Latest articles'),
            toggle('showGame', 'Bug Squash game'),
          ],
        },
      ],
    },
  ],
}
