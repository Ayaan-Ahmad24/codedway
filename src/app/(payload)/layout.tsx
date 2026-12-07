/* THIS FILE IS BASED ON PAYLOAD'S GENERATED ROOT LAYOUT. */
import config from '@payload-config'
import '@payloadcms/next/css'
import { handleServerFunctions, RootLayout } from '@payloadcms/next/layouts'
import { DM_Sans, Plus_Jakarta_Sans } from 'next/font/google'
import type { ServerFunctionClient } from 'payload'
import type { ReactNode } from 'react'

import { importMap } from './admin/importMap.js'
import './custom.css'

const bodyFont = DM_Sans({ display: 'swap', subsets: ['latin'], variable: '--font-dm-sans' })
const headingFont = Plus_Jakarta_Sans({ display: 'swap', subsets: ['latin'], variable: '--font-plus-jakarta' })

const serverFunction: ServerFunctionClient = async (args) => {
  'use server'
  return handleServerFunctions({ ...args, config, importMap })
}

export default function PayloadLayout({ children }: { children: ReactNode }) {
  return (
    <RootLayout
      config={config}
      htmlProps={{ className: `${bodyFont.variable} ${headingFont.variable}` }}
      importMap={importMap}
      serverFunction={serverFunction}
    >
      {children}
    </RootLayout>
  )
}
