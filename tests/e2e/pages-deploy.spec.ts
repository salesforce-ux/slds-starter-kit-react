import { test, expect } from '@playwright/test';

test('a deployed deep link loads and serves icon sprites from the Pages base', async ({ page }) => {
  const spriteResponse = page.waitForResponse((response) =>
    new URL(response.url()).pathname.endsWith('-sprite/svg/symbols.svg'),
  );
  await page.goto('./#/console/contacts/1');
  await expect(page).toHaveTitle('Contact 1');

  const sprite = await spriteResponse;
  const sitePath = new URL('.', page.url()).pathname;
  expect(new URL(sprite.url()).pathname.startsWith(sitePath + 'assets/')).toBe(true);
  expect(sprite.ok()).toBe(true);
  expect(sprite.headers()['content-type']).toContain('image/svg+xml');

  await page.goto('./#//console/contacts');
  await expect(page.getByRole('heading', { name: 'Page Not Found' })).toBeVisible();
});
