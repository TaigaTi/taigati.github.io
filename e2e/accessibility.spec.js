const { test, expect } = require('@playwright/test');
const { default: AxeBuilder } = require('@axe-core/playwright');
const work = require('../src/data/work').default;

const routes = [
  '/',
  '/work',
  '/work?filter=case-studies',
  '/awards',
  '/contact',
  '/no-such-page',
  ...work.map((item) => `/work/${item.id}`),
];

for (const route of routes) {
  test(`${route} has no axe violations`, async ({ page }) => {
    await page.goto(`/#${route}`);
    await page.waitForLoadState('networkidle');
    // AOS keeps below-the-fold content at opacity 0 until it's scrolled to, and axe skips invisible text.
    await page.addStyleTag({ content: '[data-aos] { opacity: 1 !important; transform: none !important; }' });

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();

    expect(results.violations).toEqual([]);
  });
}
