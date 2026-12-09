const fs = require('fs');
const path = require('path');
const { defineConfig, devices } = require('@playwright/test');

// The server would start anyway and answer 404 until the webServer timeout, with its logs hidden.
if (!fs.existsSync(path.join(__dirname, 'build', 'index.html'))) {
  throw new Error('No production build found. Run `npm run build` first.');
}

module.exports = defineConfig({
  testDir: 'e2e',
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL: 'http://localhost:4317',
    contextOptions: { reducedMotion: 'reduce' },
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] }, testMatch: 'accessibility.spec.js' },
  ],
  webServer: {
    command: 'python3 -m http.server 4317 --directory build',
    url: 'http://localhost:4317',
    reuseExistingServer: !process.env.CI,
    stderr: 'ignore',
  },
});
