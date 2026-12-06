import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'node:path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'node:url'

import { Users } from './collections/Users'
import { Articles } from './collections/Articles'
import { Inquiries } from './collections/Inquiries'
import { Jobs } from './collections/Jobs'
import { Projects } from './collections/Projects'
import { Services } from './collections/Services'
import { Testimonials } from './collections/Testimonials'
import { getServerEnv } from './lib/env'

const dirname = path.dirname(fileURLToPath(import.meta.url))
const env = getServerEnv()

export default buildConfig({
  admin: {
    components: {
      graphics: {
        Icon: '@/components/admin/BrandGraphics#AdminIcon',
        Logo: '@/components/admin/BrandGraphics#AdminLogo',
      },
    },
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      icons: [{ rel: 'icon', type: 'image/svg+xml', url: '/icon.svg' }],
      titleSuffix: ' — Codedway CMS',
    },
    user: Users.slug,
  },
  collections: [Users, Services, Projects, Testimonials, Articles, Jobs, Inquiries],
  db: postgresAdapter({
    migrationDir: path.resolve(dirname, 'migrations'),
    pool: {
      connectionString: env.DATABASE_URI,
    },
  }),
  secret: env.PAYLOAD_SECRET,
  serverURL: env.SITE_URL,
  editor: lexicalEditor(),
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
})
