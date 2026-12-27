import { defineConfig } from '@playwright/test';
import path from 'node:path';
process.env.PLAYWRIGHT_BROWSERS_PATH ??= path.resolve(__dirname, '.local-tools/playwright');
export default defineConfig({
  testDir: './tests/web',
  outputDir: 'artifacts/qa/results',
  reporter: [['list'], ['html', {outputFolder: 'artifacts/qa/report', open: 'never'}]],
  use: {
    baseURL: 'http://127.0.0.1:3000',

    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [{name: 'chromium', use: {browserName: 'chromium'}}, {name: 'webkit', use: {browserName: 'webkit'}}],
  webServer: {
    command: 'npm run start -w @atrium/web -- --hostname 127.0.0.1',
    url: 'http://127.0.0.1:3000',
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
  workers: 1,
});
