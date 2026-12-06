import type { MetadataRoute } from 'next'

import { getSiteUrl, isIndexableProduction } from '@/lib/env'

// Answer engines and AI assistants are welcome to read and cite the public site.
const answerEngineCrawlers = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Google-Extended',
  'Applebot-Extended',
  'Bingbot',
]

export default function robots(): MetadataRoute.Robots {
  if (!isIndexableProduction) {
    return {
      rules: { userAgent: '*', disallow: '/' },
      sitemap: `${getSiteUrl()}/sitemap.xml`,
    }
  }

  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: ['/admin', '/api/'] },
      { userAgent: answerEngineCrawlers, allow: '/', disallow: ['/admin', '/api/'] },
    ],
    sitemap: `${getSiteUrl()}/sitemap.xml`,
    host: getSiteUrl(),
  }
}
