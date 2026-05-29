// @ts-check
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  // Where our test files live
  testDir: './tests',

  // Run tests in parallel
  fullyParallel: true,

  // Fail the build if test.only is left in code
  forbidOnly: !!process.env.CI,

  // Retry once on CI
  retries: process.env.CI ? 1 : 0,

  // Reporter
  reporter: [['list'], ['html', { open: 'never' }]],

  use: {
    // Base URL of the API we're testing
    baseURL: 'https://jsonplaceholder.typicode.com',

    // Extra HTTP headers sent with every request
    extraHTTPHeaders: {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
    },
  },

  // No browser projects needed — API tests run without a browser
  projects: [
    {
      name: 'api',
    },
  ],
});