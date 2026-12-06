import type { MetadataRoute } from 'next'

import { getSiteUrl, isIndexableProduction } from '@/lib/env'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: isIndexableProduction
      ? { userAgent: '*', allow: '/' }
      : { userAgent: '*', disallow: '/' },
    sitemap: `${getSiteUrl()}/sitemap.xml`,
  }
}
