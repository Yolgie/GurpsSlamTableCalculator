import {defineConfig} from '@playwright/test'

const previewOrigin = 'http://127.0.0.1:4173'
const pagesPath = '/GurpsSlamTableCalculator/'

export default defineConfig({
  testDir: './e2e',
  testMatch: '**/*.e2e.ts',
  forbidOnly: Boolean(process.env.CI),
  use: {
    baseURL: new URL(pagesPath, previewOrigin).href,
    browserName: 'chromium',
    launchOptions: {executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH}
  },
  webServer: {
    command: 'npm run preview -- --host 127.0.0.1 --port 4173 --strictPort',
    url: new URL(pagesPath, previewOrigin).href
  }
})
