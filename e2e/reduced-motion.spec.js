const { test, expect } = require('@playwright/test');

// playwright.config.js runs every test with reducedMotion: 'reduce'.
test.beforeEach(async ({ page }) => {
  await page.goto('/#/');
  await expect(page.getByRole('heading', { level: 1, name: 'Who Am I?', exact: true })).toBeVisible();
});

test('home page content shows without scrolling to it first', async ({ page }) => {
  const sections = page.locator('[data-aos]');
  await expect(sections).not.toHaveCount(0);
  for (const section of await sections.all()) {
    await expect(section).toHaveCSS('opacity', '1');
    await expect(section).toHaveCSS('transform', 'none');
  }
});

test('hero cursors stay still', async ({ page }) => {
  for (const cursor of ['.artist-cursor', '.designer-cursor', '.developer-cursor']) {
    await expect(page.locator(cursor)).toHaveCSS('animation-name', 'none');
  }
});

test('cards and buttons stay put on hover', async ({ page }) => {
  for (const target of [
    page.locator('.design-card').first(),
    page.locator('.award-card-clickable').first(),
    page.locator('.about-card-link').first(),
    page.getByRole('link', { name: 'Resume' }),
    page.getByRole('link', { name: 'GitHub' }).first(),
  ]) {
    await target.scrollIntoViewIfNeeded();
    await target.hover();
    await expect(target).toHaveCSS('transform', 'none');
  }
});
