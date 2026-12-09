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

async function goTo(page, route, heading) {
  await page.goto(`/#${route}`);
  await expect(page.getByRole('heading', { level: 1, name: heading, exact: true })).toBeVisible();
  await page.waitForLoadState('networkidle');
}

async function expectNoAxeViolations(page) {
  // Axe can't measure contrast on a gradient and reports it as incomplete, so swap each gradient
  // (App.css, Error.css, ImageLightbox.css) for its lightest stop: the worst case for the site's light text.
  await page.addStyleTag({
    content: 'html, body { background: #240234 !important } .error { background: #5a0975 !important } .lightbox-toolbar { background: transparent !important }',
  });

  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();

  const onGradient = results.incomplete
    .filter(({ id }) => id === 'color-contrast')
    .flatMap(({ nodes }) => nodes.filter((node) => node.any.some(({ data }) => data?.messageKey === 'bgGradient')))
    .map((node) => node.target.join(' '));
  expect(onGradient, 'text on a gradient the style above does not flatten').toEqual([]);

  const violations = results.violations.map(({ id, help, nodes }) => ({ id, help, targets: nodes.map((node) => node.target.join(' ')) }));
  expect(violations).toEqual([]);
}

for (const [route, heading] of routes) {
  test(`${route} has no axe violations`, async ({ page }) => {
    await goTo(page, route, heading);

    await expect(page.getByRole('main')).toHaveCount(1);
    const levels = await page.locator('h1, h2, h3, h4, h5, h6').evaluateAll((headings) => headings.map((h) => Number(h.tagName[1])));
    expect(levels.filter((level) => level === 1)).toHaveLength(1);
    const skipped = levels.filter((level, i) => i > 0 && level > levels[i - 1] + 1);
    expect(skipped, `heading levels in order: ${levels.join(', ')}`).toEqual([]);

    // AOS content is only visible without scrolling because playwright.config.js sets reducedMotion: 'reduce'.

    await expectNoAxeViolations(page);
  });
}

test('the open mobile menu has no axe violations', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'the menu button only shows on small screens');
  await goTo(page, '/', 'Tarika Birch');

  await page.getByRole('button', { name: 'Open menu' }).click();
  await expect(page.locator('#drawer').getByRole('link', { name: 'Contact' })).toBeVisible();

  await expectNoAxeViolations(page);
});

test('the image lightbox has no axe violations', async ({ page }) => {
  const item = work.find(({ images }) => images?.length > 1);
  await goTo(page, `/work/${item.id}`, item.title);

  await page.getByRole('button', { name: `View larger: ${item.title} (1 of ${item.images.length})`, exact: true }).click();
  await expect(page.getByRole('dialog', { name: `${item.title} (1 of ${item.images.length})` })).toBeVisible();

  await expectNoAxeViolations(page);
});

test('the certificate dialog has no axe violations', async ({ page }) => {
  await goTo(page, '/awards', 'Awards & Certificates');

  await page.getByRole('button', { name: /View certificate/ }).first().click();
  await expect(page.getByRole('dialog')).toBeVisible();
  // MUI fades the dialog in even with reduced motion, and axe would measure contrast mid-fade.
  await expect(page.locator('.MuiDialog-container')).toHaveCSS('opacity', '1');

  await expectNoAxeViolations(page);
});

test('the Awards empty state has no axe violations', async ({ page }) => {
  await goTo(page, '/awards', 'Awards & Certificates');

  await page.getByRole('searchbox', { name: 'Search awards and certificates' }).fill('no award has this title');
  await expect(page.getByText('No awards or certificates match your search.')).toBeVisible();

  await expectNoAxeViolations(page);
});
