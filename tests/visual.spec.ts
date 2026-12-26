import { expect, test } from '@playwright/test';
import { createSnap, snap } from '@get-snappy/playwright';

test('overview dashboard across desktop and mobile viewports', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Overview Dashboard' })).toBeVisible();

  await snap(page, 'Dashboard - Responsive', {
    full_page: true,
    mask: ['[data-testid="live-clock"]'],
    dimensions: [
      { width: 1280, height: 720 },
      { width: 375, height: 812 },
    ],
  });
});

test('overview dashboard in dark mode', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Overview Dashboard' })).toBeVisible();

  await snap(page, 'Dashboard - Dark Mode', {
    full_page: true,
    dark_mode: true,
    dimensions: [{ width: 1280, height: 720 }],
    mask: ['[data-testid="live-clock"]'],
  });
});

test('pricing route via Next.js App Router', async ({ page }) => {
  await page.goto('/pricing');
  await expect(page.getByRole('heading', { name: 'Simple, Predictable Pricing' })).toBeVisible();

  await snap(page, 'Pricing Page', {
    full_page: true,
    dimensions: [{ width: 1280, height: 720 }],
  });
});

test('interactive settings form preserves live input values', async ({ page }, testInfo) => {
  const takeSnap = createSnap(testInfo, {
    full_page: true,
    dimensions: [{ width: 1280, height: 720 }],
    mask: ['[data-testid="live-clock"]'],
  });

  await page.goto('/');
  await page.getByLabel('Workspace name').fill('Next.js Storefront');
  await page.getByLabel('Auto-approve branch').fill('release');
  await page.getByRole('button', { name: 'Save settings' }).click();

  await expect(page.getByRole('status')).toContainText('Settings saved for Next.js Storefront (release)');
  await takeSnap(page, 'saved');
});
