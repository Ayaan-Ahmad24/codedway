import { commitments, faqs, processSteps, serviceOffers, siteFacts } from '@/config/site'
import { getSiteUrl } from '@/lib/env'

export const dynamic = 'force-static'

/**
 * llms.txt: a plain-language summary for AI assistants and answer engines,
 * following the llmstxt.org convention. Built only from verified site facts.
 */
export function GET() {
  const siteUrl = getSiteUrl()
  const lines = [
    `# ${siteFacts.name}`,
    '',
    `> ${siteFacts.description}`,
    '',
    `- Website: ${siteUrl}`,
    `- Email: ${siteFacts.email}`,
    `- Based in: ${siteFacts.country} (${siteFacts.timezone}), working remotely with clients worldwide`,
    `- Working hours: ${siteFacts.workingHours}`,
    `- Replies to new inquiries ${siteFacts.responseTime}`,
    `- Languages: ${siteFacts.languages.join(', ')}`,
    '',
    '## Services',
    '',
    ...serviceOffers.map(
      (service) => `- ${service.name}: ${service.summary} Typical timeline: ${service.timeline}. Stack: ${service.stack.join(', ')}.`,
    ),
    '',
    '## How a project works',
    '',
    ...processSteps.map((step) => `${step.number}. ${step.title} (${step.duration}): ${step.description}`),
    '',
    '## Commitments',
    '',
    ...commitments.map((item) => `- ${item.title}: ${item.description}`),
    '',
    '## Frequently asked questions',
    '',
    ...faqs.flatMap((item) => [`### ${item.question}`, '', item.answer, '']),
    '## Pages',
    '',
    `- [Services](${siteUrl}/services)`,
    `- [About](${siteUrl}/about)`,
    `- [Contact](${siteUrl}/contact)`,
    `- [Privacy notice](${siteUrl}/privacy)`,
    `- [Terms](${siteUrl}/terms)`,
    '',
  ]

  return new Response(lines.join('\n'), {
    headers: {
      'Cache-Control': 'public, max-age=3600',
      'Content-Type': 'text/plain; charset=utf-8',
    },
  })
}
