import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
import dotenv from 'dotenv';
import path from 'path';
import { generateAllureEnvironment } from './utils/allure-environment';
// Load shared settings first, including the Wikimedia contact email.
dotenv.config({ path: path.resolve(__dirname, '.env') });

// Select an environment, defaulting to test.
const testEnvironment = process.env.TEST_ENV || 'test';

// Load environment-specific settings.
dotenv.config({
  path: path.resolve(__dirname, `.env.${testEnvironment}`),
});

// Generate Allure environment information after loading settings.
generateAllureEnvironment();

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
reporter: [
  ['html'],
  ['allure-playwright'],
],
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
use: {
  /* Base URL to use in actions like `await page.goto('')`. */
  // baseURL: 'http://localhost:3000',

  headless: true,
  actionTimeout: Number(process.env.ACTION_TIMEOUT || 20000),

  trace: 'retain-on-failure',
  video: 'retain-on-failure',
  screenshot: 'only-on-failure'
},

  /* Configure projects for major browsers */
   projects: [
  {
    name: 'saucedemo-setup',
    testMatch: /saucedemo-auth\.setup\.ts/,
    use: { ...devices['Desktop Chrome'] },
  },
    {
    name: 'saucedemo-authenticated',
    testMatch: /saucedemo-session-reuse\.spec\.ts/,
    dependencies: ['saucedemo-setup'],
    use: {
      ...devices['Desktop Chrome'],
      storageState: 'playwright/.auth/user.json',
    },
  },
  
{
  name: 'chromium',
  testIgnore: /saucedemo-session-reuse\.spec\.ts/,
  use: { ...devices['Desktop Chrome'] },
},
    {
  name: 'firefox',
  testIgnore: /saucedemo-session-reuse\.spec\.ts/,
  use: { ...devices['Desktop Firefox'] },
},

    {
  name: 'webkit',
  testIgnore: /saucedemo-session-reuse\.spec\.ts/,
  use: { ...devices['Desktop Safari'] },
},

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});