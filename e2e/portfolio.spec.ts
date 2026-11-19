import { expect, test } from '@playwright/test';

test('no horizontal scroll at four widths', async ({ page }) => {
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    const overflows = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 1,
    );
    expect(overflows, `overflow at ${width}px`).toBe(false);
  }
});

test('keeps the reading column at the left edge on wide screens', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const left = await page
    .locator('.intro p')
    .first()
    .evaluate((element) => element.getBoundingClientRect().left);
  expect(left).toBeLessThan(60);
});

test('puts the header links on one row on wide screens', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const tops = await page
    .locator('.site-header nav a, .site-header .contact-links a')
    .evaluateAll((links) => links.map((link) => Math.round(link.getBoundingClientRect().top)));
  expect(new Set(tops).size).toBe(1);
});

test('uses the full viewport width on wide screens', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const widths = await page.evaluate(() => ({
    header: document.querySelector('.site-header')!.getBoundingClientRect().width,
    intro: document.querySelector('.intro')!.getBoundingClientRect().width,
    footer: document.querySelector('.site-footer')!.getBoundingClientRect().width,
  }));
  expect(widths.header).toBeGreaterThan(1300);
  expect(widths.intro).toBeGreaterThan(1300);
  expect(widths.footer).toBeGreaterThan(1300);
});

test('six project rows are present and closed', async ({ page }) => {
  await page.goto('/');
  const details = page.locator('details');
  await expect(details).toHaveCount(6);
  expect(await details.evaluateAll((rows) => rows.some((row) => (row as HTMLDetailsElement).open))).toBe(false);
});

test('a project row opens with the keyboard', async ({ page }) => {
  await page.goto('/');
  const summary = page.locator('summary').first();
  await summary.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('details').first()).toHaveAttribute('open', '');
});

test('the skip link moves focus into the main content', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.locator('.skip-link')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#main$/);
});

test('each page has one main heading', async ({ page }) => {
  for (const path of ['/', '/resume']) {
    await page.goto(path);
    await expect(page.locator('h1')).toHaveCount(1);
  }
});

test('the resume has no accordion', async ({ page }) => {
  await page.goto('/resume');
  await expect(page.locator('details')).toHaveCount(0);
});

test('the resume prints in two pages or fewer', async ({ page }) => {
  await page.goto('/resume');
  const pdf = await page.pdf({ format: 'A4' });
  const pages = (pdf.toString('latin1').match(/\/Type\s*\/Page\b/g) ?? []).length;
  expect(pages).toBeLessThanOrEqual(2);
});
