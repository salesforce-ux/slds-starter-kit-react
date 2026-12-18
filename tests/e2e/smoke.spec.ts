import { test, expect } from '@playwright/test';

test('the shell loads and navigates without browser errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });

  await page.goto('/app');
  await expect(page.getByPlaceholder(/search/i)).toBeVisible();
  await page.getByRole('link', { name: 'Contacts', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'All Contacts' })).toBeVisible();
  expect(errors).toEqual([]);
});
