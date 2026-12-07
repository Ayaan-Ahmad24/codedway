import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import path from 'node:path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'node:url'

import { Users } from './collections/Users'
import { Articles } from './collections/Articles'
import { Inquiries } from './collections/Inquiries'
import { Jobs } from './collections/Jobs'
import { Projects } from './collections/Projects'
import { Services } from './collections/Services'
import { Testimonials } from './collections/Testimonials'
import { Media } from './collections/Media'
import { Homepage } from './globals/Homepage'
import { AboutPage, CareersPage, ContactPage } from './globals/Pages'
import { SiteSettings } from './globals/SiteSettings'
import { payloadEmail } from './lib/email/payload-email'
import { getServerEnv } from './lib/env'

const dirname = path.dirname(fileURLToPath(import.meta.url))
const env = getServerEnv()

export default buildConfig({
  admin: {
    components: {
      afterNavLinks: ['@/components/admin/NavExtras#NavExtras'],
      beforeDashboard: ['@/components/admin/Dashboard#AdminDashboard'],
      beforeLogin: ['@/components/admin/LoginIntro#LoginIntro'],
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
    // Browser extensions (e.g. screen recorders) add attributes to <html> before hydration.
    suppressHydrationWarning: true,
    theme: 'all',
    user: Users.slug,
  },
  // Cookie-authenticated requests are accepted only from the site's own origin.
  cors: [env.SITE_URL],
  csrf: [env.SITE_URL],
  email: payloadEmail,
  graphQL: { disable: true },
  // Largest single upload (short hero clips included).
  upload: { limits: { fileSize: 40 * 1024 * 1024 } },
  collections: [Inquiries, Services, Projects, Testimonials, Articles, Jobs, Media, Users],
  globals: [Homepage, AboutPage, ContactPage, CareersPage, SiteSettings],
  db: postgresAdapter({
    migrationDir: path.resolve(dirname, 'migrations'),
    pool: {
      connectionString: env.DATABASE_URI,
    },
    // Schema changes go through version-controlled migrations only, in every environment.
    push: false,
  }),
  plugins: [
    // Media lives in Vercel Blob wherever a store token exists (Production);
    // without one (local development) it falls back to the /media folder.
    // The prefix column is always in the schema so every environment migrates alike.
    vercelBlobStorage({
      alwaysInsertFields: true,
      // Browser uploads go straight to Blob, past Vercel's 4.5 MB request limit.
      clientUploads: true,
      collections: { media: { disablePayloadAccessControl: true } },
      token: process.env.BLOB_READ_WRITE_TOKEN,
    }),
  ],
  secret: env.PAYLOAD_SECRET,
  sharp,
  serverURL: env.SITE_URL,
  editor: lexicalEditor(),
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
})
