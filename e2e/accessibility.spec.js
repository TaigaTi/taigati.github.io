const { test, expect } = require('@playwright/test');
const { default: AxeBuilder } = require('@axe-core/playwright');
const work = require('../src/data/work').default;

// Each route with a heading that only shows once that page has rendered, so a blank or wrong page can't pass.
const routes = [
  ['/', 'Who Am I?'],
  ['/work', 'My Work'],
  ['/work?filter=case-studies', 'My Work'],
  ['/awards', 'Awards & Certificates'],
  ['/contact', "Let's Build Together!"],
  ['/no-such-page', '404'],
  ...work.map((item) => [`/work/${item.id}`, item.title]),
];

for (const [route, heading] of routes) {
  test(`${route} has no axe violations`, async ({ page }) => {
    await page.goto(`/#${route}`);
    await expect(page.getByRole('heading', { level: 1, name: heading, exact: true })).toBeVisible();
    await page.waitForLoadState('networkidle');
    // AOS content is only visible without scrolling because playwright.config.js sets reducedMotion: 'reduce'.

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();

    const violations = results.violations.map(({ id, help, nodes }) => ({ id, help, targets: nodes.map((node) => node.target.join(' ')) }));
    expect(violations).toEqual([]);
  });
}
