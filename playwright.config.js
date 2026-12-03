const { defineConfig, devices } = require('@playwright/test');

// Checks the production build, so run `npm run build` first.
module.exports = defineConfig({
  testDir: 'e2e',
  forbidOnly: !!process.env.CI,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL: 'http://localhost:4317',
    ...devices['Desktop Chrome'],
    contextOptions: { reducedMotion: 'reduce' },
  },
  webServer: {
    command: 'python3 -m http.server 4317 --directory build',
    url: 'http://localhost:4317',
    reuseExistingServer: !process.env.CI,
    stderr: 'ignore',
  },
});
