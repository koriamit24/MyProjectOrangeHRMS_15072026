import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import process from 'process';

dotenv.config({
  path: process.env.ENV_NAME
    ? `./env-files/.env.${process.env.ENV_NAME}`
    : './env-files/.env.demo',
})
export default defineConfig({
  testDir: './tests',

  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 1 : 1,
  reporter: [
    ['json'], ['html', { open: 'always' }]],

  use: {

    trace: 'retain-on-failure',
    video: 'on',
    headless: false,
    baseURL:
      process.env.BASE_URL ||
      'https://opensource-demo.orangehrmlive.com',

    screenshot: 'on',

  },

  projects: [
    // 🔹 Setup Projects
    {
      name: 'setup-global',
      testMatch: 'globalsetup.ts',
    },
    {
      name: 'setup-file',
      testMatch: /.*\.setup\.ts/,
    },

    // 🔹 Main Browser Project
    {
      name: 'chromium',
      dependencies: ['setup-global'],
      use: {
        ...devices['Desktop Chrome'],
        storageState: './playwright/.auth/auth.json',
        viewport: { width: 1280, height: 720 },
        deviceScaleFactor: 1,
      },
    },

    // 🔹 Mobile Project (FIXED POSITION + SYNTAX)
    //   //   {
    //   //     name: 'Mobile Chrome',
    //   //     use: {
    //   //       ...devices['Pixel 5'],
    //   //     },
    //   //   },
  ],
})