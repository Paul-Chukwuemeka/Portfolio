import { expect, test } from '@playwright/test';

const widths = [375, 768, 1280, 1920];

test('no horizontal scroll at four widths', async ({ page }) => {
  for (const width of widths) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of ['/', '/resume']) {
      await page.goto(path);
      const overflows = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth + 1,
      );
      expect(overflows, `overflow at ${width}px on ${path}`).toBe(false);
    }
  }
});

test('centers one readable container at wide widths', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const boxes = await page.evaluate(() => {
    const box = (selector: string) => document.querySelector(selector)!.getBoundingClientRect();
    return {
      header: box('.site-header'),
      main: box('main'),
      footer: box('.site-footer'),
    };
  });
  for (const [name, rect] of Object.entries(boxes)) {
    expect(rect.width, name).toBeLessThanOrEqual(801);
    expect(rect.width, name).toBeGreaterThan(750);
    expect(rect.left, name).toBeGreaterThan(250);
  }
});

test('uses readable type sizes', async ({ page }) => {
  await page.goto('/');
  const sizes = await page.evaluate(() => {
    const size = (selector: string) =>
      parseFloat(getComputedStyle(document.querySelector(selector)!).fontSize);
    return {
      body: size('body'),
      label: size('.section-label'),
      title: size('.project-title h3'),
      description: size('.project-body > p'),
      tag: size('.project-stack'),
      dates: size('.entry-dates'),
    };
  });
  expect(sizes.body).toBeGreaterThanOrEqual(19);
  expect(sizes.label).toBeGreaterThanOrEqual(13);
  expect(sizes.title).toBeGreaterThanOrEqual(18);
  expect(sizes.description).toBeGreaterThanOrEqual(16);
  expect(sizes.tag).toBeGreaterThanOrEqual(14);
  expect(sizes.dates).toBeGreaterThanOrEqual(13);
});

test('shows the availability pill and a clear row affordance', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.status-pill')).toBeVisible();
  const row = page.locator('summary').first();
  const height = await row.evaluate((element) => element.getBoundingClientRect().height);
  expect(height).toBeGreaterThanOrEqual(56);
  expect(await page.locator('.project-marker').first().textContent()).toMatch(/[→↗]/);
});

test('keeps the header nav on one row at the right', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/');
  const tops = await page
    .locator('.site-header nav a')
    .evaluateAll((links) => links.map((link) => Math.round(link.getBoundingClientRect().top)));
  expect(new Set(tops).size).toBe(1);
  const boxes = await page.evaluate(() => ({
    header: document.querySelector('.site-header')!.getBoundingClientRect(),
    nav: document.querySelector('.site-header nav')!.getBoundingClientRect(),
  }));
  expect(boxes.nav.left).toBeGreaterThan(boxes.header.left + boxes.header.width / 2);
});

test('lays out skills in two columns on desktop', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/');
  const columns = await page.evaluate(() => {
    const label = document.querySelector('.skills dt')!.getBoundingClientRect();
    const values = document.querySelector('.skills dd')!.getBoundingClientRect();
    return { labelLeft: label.left, valuesLeft: values.left, labelTop: label.top, valuesTop: values.top };
  });
  expect(columns.valuesLeft).toBeGreaterThan(columns.labelLeft + 40);
  expect(Math.abs(columns.valuesTop - columns.labelTop)).toBeLessThan(8);
});

test('uses the dark palette when the OS asks for it', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  const background = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  expect(background).not.toBe('rgb(250, 250, 245)');
});

test('honours reduced motion settings', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const duration = await page.evaluate(
    () => getComputedStyle(document.querySelector('summary')!).transitionDuration,
  );
  expect(duration).toBe('0s');
});

test('makes email the primary contact action', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.contact-links a.primary-link')).toHaveAttribute(
    'href',
    'mailto:paulchukwuemeka22@gmail.com',
  );
});

test('six project rows are present and closed', async ({ page }) => {
  await page.goto('/');
  const details = page.locator('details');
  await expect(details).toHaveCount(6);
  expect(
    await details.evaluateAll((rows) => rows.some((row) => (row as HTMLDetailsElement).open)),
  ).toBe(false);
});

test('a project row opens with the keyboard', async ({ page }) => {
  await page.goto('/');
  await page.locator('summary').first().focus();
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

test('serves a downloadable resume PDF', async ({ page }) => {
  await page.goto('/resume');
  await expect(page.locator('a[download][href$=".pdf"]')).toHaveCount(1);
  const response = await page.request.get('/paul-chukwuemeka-resume.pdf');
  expect(response.ok()).toBe(true);
  expect(response.headers()['content-type']).toContain('application/pdf');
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
