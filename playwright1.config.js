// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,

  /* Opt out of parallel tests on CI. */
  //workers: process.env.CI ? 1 : undefined,
  workers: 3,

  /* Retry on CI only */
  //retries: process.env.CI ? 2 : 0,
  retries: 2,


  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  /* Maximum time one test can run for */
  timeout: 30 * 1000,
  expect: { timeout: 7000    
  },
  use: {
    actionTimeout: 10 * 1000,
    navigationTimeout: 30 * 1000,
    /* Base URL to use in actions like `await page.goto('')`. */
    // baseURL: 'http://localhost:3000',
    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'retain-on-failure', //'on-first-retry' //on //off
    headless: false,
    screenshots: 'only-on-failure', //on , off
   
  },

    /* Reporter to use. See https://playwright.dev/docs/test-reporters */

  reporter: [
    ['list'], // Prints step-by-step execution and full failure stack traces in the terminal
    ['html', { outputFolder: 'playwright-report', open: 'never' }],['./my-reporter.ts',{ outputFolder: 'playwright-report', open: 'never' }] // Saves HTML report without auto-opening
  ],

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'],

        // View the browser as given dimentions
        //viewport : {width:720,height:720},

        //for ssl certifications
        ignoreHTTPSErrors : true,
        //allowing permissions ex: geo locations 
        permissions : ['geolocation'],
        //Video
        //video: 'retain-on-failure', //'on-first-retry' //on //off
       },
    },

     {
       name: 'firefox',
       use: { ...devices['Desktop Firefox']},
     },

     {
       name: 'webkit',
       use: { ...devices['Desktop Safari'],
       actionTimeout: 10 * 1000,
       navigationTimeout: 30 * 1000,
       trace: 'retain-on-failure', //'on-first-retry' //on
       headless: true,
       screenshots: 'only-on-failure', //on , off 
        },
     },

    /* Test against mobile viewports. */
     {
       name: 'Mobile Chrome',
       use: { ...devices['Pixel 5'], ...devices["Galaxy Note II landscape"], ...devices["BlackBerry Z30 landscape"]}
     },
     {
       name: 'Mobile Safari',
       use: { ...devices['iPhone 12'] },
     },

    /* Test against branded browsers. */
     {
       name: 'Microsoft Edge',
       use: { ...devices['Desktop Edge'], channel: 'msedge' },
     },
     {
       name: 'Google Chrome',
       use: { ...devices['Desktop Chrome'], channel: 'chrome' },
     },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});

