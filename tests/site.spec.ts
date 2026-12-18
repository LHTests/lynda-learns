import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('navigation, post pages and internal links work', async ({ page, request }) => {
  await page.goto('./');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Writing' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Writing' })).toBeVisible();
  const posts = page.locator('.card-title a');
  expect(await posts.count()).toBeGreaterThan(0);
  const hrefs = await posts.evaluateAll(links => links.map(link => link.getAttribute('href')!));
  for (const href of hrefs) {
    const response = await request.get(href);
    expect(response.ok(), href).toBeTruthy();
  }
  await posts.first().click();
  await expect(page.locator('article.prose')).toBeVisible();
  await page.getByRole('link', { name: 'About', exact: true }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'About Lynda Learns' })).toBeVisible();
  await page.getByRole('link', { name: 'Lynda Learns – home' }).click();
  await expect(page).toHaveURL(/\/lynda-learns\/$/);
});

test('theme toggle exposes state and persists across navigation', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('./');
  const toggle = page.getByRole('button', { name: 'Dark mode' });
  await expect(toggle).toHaveAttribute('aria-pressed', 'false');
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Writing' }).click();
  await expect(page.getByRole('button', { name: 'Dark mode' })).toHaveAttribute('aria-pressed', 'true');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

test('mobile home link, skip link and reflow', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto('./');
  await expect(page.getByRole('link', { name: 'Lynda Learns – home' })).toBeVisible();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});

test('writing page has level-two article headings', async ({ page }) => {
  await page.goto('writing/');
  await expect(page.locator('.card-title').first()).toHaveJSProperty('tagName', 'H2');
});

test('RSS and sitemap use the project site URL', async ({ request }) => {
  const rss = await request.get('rss.xml');
  expect(rss.ok()).toBeTruthy();
  expect(await rss.text()).toContain('<link>https://lhtests.github.io/lynda-learns/</link>');
  const sitemap = await request.get('sitemap-0.xml');
  expect(sitemap.ok()).toBeTruthy();
  expect(await sitemap.text()).toContain('<loc>https://lhtests.github.io/lynda-learns/</loc>');
});

test('public pages pass automated WCAG A/AA checks in both themes', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('writing/');
  const posts = await page.locator('.card-title a').evaluateAll(
    links => links.map(link => link.getAttribute('href')!)
  );
  for (const path of ['./', 'writing/', 'about/', ...posts]) {
    await page.goto(path);
    for (const mode of ['light', 'dark']) {
      const toggle = page.getByRole('button', { name: 'Dark mode' });
      if ((await toggle.getAttribute('aria-pressed') === 'true') !== (mode === 'dark')) {
        await toggle.click();
      }
      const result = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      expect(result.violations, `${path} ${mode}`).toEqual([]);
    }
  }
});

test('reduced-motion users receive a static homepage', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./');
  expect(await page.locator('.hero').evaluate(el => getComputedStyle(el, '::before').animationName)).toBe('none');
  expect(await page.locator('.now-dot').evaluate(el => getComputedStyle(el).animationName)).toBe('none');
  expect(await page.locator('.float-a').first().evaluate(el => getComputedStyle(el).animationName)).toBe('none');
});

test.describe('JavaScript disabled', () => {
  test.use({ javaScriptEnabled: false });
  test('content and navigation are available without a nonfunctional theme button', async ({ page }) => {
    await page.goto('./');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Dark mode' })).toHaveCount(0);
    await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Writing' }).click();
    await expect(page.getByRole('heading', { level: 1, name: 'Writing' })).toBeVisible();
  });
});
