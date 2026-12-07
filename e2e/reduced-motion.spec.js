const { test, expect } = require('@playwright/test');

// playwright.config.js runs every test with reducedMotion: 'reduce'.
test.beforeEach(async ({ page }) => {
  await page.goto('/#/');
  await expect(page.getByRole('heading', { level: 1, name: 'Tarika Birch', exact: true })).toBeVisible();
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
    expect(await target.evaluate((element) => element.matches(':hover'))).toBe(true);
    await expect(target).toHaveCSS('transform', 'none');
  }
});

test('experience cards open and close without sliding', async ({ page }) => {
  await expect(page.locator('.experience-chevron').first()).toHaveCSS('transition-duration', '0s');
  await expect(page.locator('.experience-details').first()).toHaveCSS('transition-duration', '0s');
});

test('the mobile menu opens without sliding in', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole('button', { name: 'Open menu' }).click();
  await expect(page.locator('.MuiDrawer-paper')).toHaveCSS('transition-duration', '0s');
});
