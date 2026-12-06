import { existsSync } from 'node:fs'

import { defineConfig, devices } from '@playwright/test'

import {
  AUTH_STATE_PATH,
  BASE_URL,
  loadSafeE2EEnvironment,
} from './tests/e2e/support/environment'

const environment = loadSafeE2EEnvironment()

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: false,
  forbidOnly: true,
  retries: 0,
  workers: 1,
  reporter: [['line']],
  outputDir: 'playwright/.auth/run-output',
  preserveOutput: 'never',
  expect: {
    timeout: 10_000,
  },
  use: {
    ...devices['Desktop Chrome'],
    actionTimeout: 15_000,
    baseURL: BASE_URL,
    navigationTimeout: 30_000,
    serviceWorkers: 'block',
    screenshot: 'off',
    trace: 'off',
    video: 'off',
  },
  webServer: {
    command: 'pnpm start',
    env: environment.webServerEnv,
    reuseExistingServer: false,
    timeout: 120_000,
    url: BASE_URL,
  },
  projects: [
    {
      name: 'auth',
      testMatch: /auth\.setup\.ts/,
      use: {
        headless: false,
      },
    },
    {
      name: 'cms',
      testIgnore: /auth\.setup\.ts/,
      testMatch: /(?:cms|phase05|phase06|smtp-message)\.spec\.ts/,
      use: {
        storageState: existsSync(AUTH_STATE_PATH) ? AUTH_STATE_PATH : undefined,
      },
    },
  ],
})
