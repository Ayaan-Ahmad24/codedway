import { commitments, faqs, processSteps, siteFacts } from '@/config/site'
import { getServiceCatalog } from '@/lib/cms/services'
import { getSiteUrl } from '@/lib/env'

// Rebuilt hourly, and whenever Services change (cache tag 'services').
export const revalidate = 3600

/**
 * llms.txt: a plain-language summary for AI assistants and answer engines,
 * following the llmstxt.org convention. Built only from verified site facts.
 */
export async function GET() {
  const siteUrl = getSiteUrl()
  const services = (await getServiceCatalog()).map((view) => view.offer)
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
    ...services.map(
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
