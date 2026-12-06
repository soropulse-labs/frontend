import { expect, test } from '@playwright/test';

const reservations = [
  { number: 1, ledger: '4,990,380', eventId: '0021433518894649344-0000000000' },
  { number: 2, ledger: '4,990,451', eventId: '0021433823837319168-0000000000' },
];

test.beforeEach(async ({ context, baseURL }) => {
  // Use a fresh browser context and serve only the frontend.
  await context.route('**/*', (route) => {
    const request = route.request();
    const isLocal = new URL(request.url()).origin === baseURL;
    return isLocal && !['fetch', 'xhr'].includes(request.resourceType())
      ? route.continue()
      : route.abort();
  });
});

test('visitors can open and reload both archived traces from navigation', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('navigation').getByRole('link', { name: 'Public testnet traces' }).click();
  await expect(page.getByRole('heading', { name: 'Public testnet traces' })).toBeVisible();
  await expect(page.getByText(/October 6, 2026/)).toBeVisible();
  await expect(page.getByText('Demo — sample data')).toHaveCount(0);

  for (const reservation of reservations) {
    const name = `Reservation ${reservation.number}`;
    const link = page.getByRole('link', { name });
    await expect(page.getByText(`Ledger ${reservation.ledger}`)).toBeVisible();
    await link.click();
    await expect(page).toHaveURL(/\/traces\/[0-9a-f]{64}$/);
    await expect(page.getByRole('heading', { name })).toBeVisible();
    const hash = new URL(page.url()).pathname.split('/').pop()!;
    await expect(page.getByText(hash, { exact: true })).toBeVisible();
    await expect(page.getByText('Contract emitted reservation')).toBeVisible();
    await expect(page.getByText('SoroPulse captured event')).toBeVisible();
    await expect(page.getByText(reservation.eventId, { exact: true })).toBeVisible();
    await expect(page.getByText('Receiver accepted delivery · HTTP 202')).toBeVisible();
    await expect(page.getByText('Processing unconfirmed', { exact: true })).toBeVisible();
    await expect(page.getByText('No processing receipt was verified', { exact: false })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Read the pinned backend report' }))
      .toHaveAttribute('href', /d913d696743c5b2663e441adfb305830c21c674c\/docs\/BUILD_STATUS\.md$/);

    expect((await page.reload())?.status()).toBe(200);
    await expect(page.getByText(reservation.eventId, { exact: true })).toBeVisible();
    await page.getByRole('link', { name: 'Back to public testnet traces' }).click();
  }
});

test('unknown transactions link back to the archive', async ({ page }) => {
  await page.goto(`/traces/${'0'.repeat(64)}`);
  await expect(page.getByRole('heading', { name: 'No published trace for this transaction' })).toBeVisible();
  await expect(page.getByText('HTTP 202', { exact: false })).toHaveCount(0);
  await page.getByRole('link', { name: 'Back to public testnet traces' }).click();
  await expect(page).toHaveURL(/\/traces$/);
});

test('mobile navigation opens traces and the full hash wraps', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto('/');
  const menu = page.getByRole('button', { name: 'Toggle navigation' });
  await page.keyboard.press('Tab');
  await expect(menu).toBeFocused();
  await expect(menu).toHaveCSS('outline-style', 'solid');
  await page.keyboard.press('Enter');
  await page.getByRole('navigation').getByRole('link', { name: 'Public testnet traces' }).click();
  await page.getByRole('link', { name: 'Reservation 1' }).click();

  const hash = new URL(page.url()).pathname.split('/').pop()!;
  const hashText = page.getByText(hash, { exact: true });
  await expect(hashText).toBeVisible();
  expect(await hashText.evaluate((element) => element.getClientRects().length)).toBeGreaterThan(1);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});
