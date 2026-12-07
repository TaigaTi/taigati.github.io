const { test, expect } = require('@playwright/test');
const { default: AxeBuilder } = require('@axe-core/playwright');
const work = require('../src/data/work').default;

// Each route with a heading that only shows once that page has rendered, so a blank or wrong page can't pass.
const routes = [
  ['/', 'Tarika Birch'],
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

    await expect(page.getByRole('main')).toHaveCount(1);
    const levels = await page.locator('h1, h2, h3, h4, h5, h6').evaluateAll((headings) => headings.map((h) => Number(h.tagName[1])));
    expect(levels.filter((level) => level === 1)).toHaveLength(1);
    const skipped = levels.filter((level, i) => i > 0 && level > levels[i - 1] + 1);
    expect(skipped, `heading levels in order: ${levels.join(', ')}`).toEqual([]);

    // AOS keeps below-the-fold content at opacity 0 until it's scrolled to, and axe skips invisible text.
    await page.addStyleTag({ content: '[data-aos] { opacity: 1 !important; transform: none !important; transition: none !important; }' });

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();

    const violations = results.violations.map(({ id, help, nodes }) => ({ id, help, targets: nodes.map((node) => node.target.join(' ')) }));
    expect(violations).toEqual([]);
  });
}
