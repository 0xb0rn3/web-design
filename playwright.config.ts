import { defineConfig, devices } from '@playwright/test';

// Design checks run at a mobile and a desktop width. Point BASE_URL at the dev server or a static
// server serving the built site (e.g. `npx serve dist`), then `npm test`.
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  reporter: [['html', { open: 'never' }], ['list']],
  use: {
    baseURL: process.env.BASE_URL || 'http://localhost:5173',
    screenshot: 'on',
    trace: 'on-first-retry',
  },
  projects: [
    { name: 'mobile',  use: { ...devices['Pixel 7'] } },     // ~412px
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
  ],
});
