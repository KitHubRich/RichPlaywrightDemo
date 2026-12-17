import { test, expect } from '@playwright/test';
import { urls } from '../../config/urls';

// Load the authenticated session saved by our setup test
test.use({
  storageState: 'playwright/.auth/user.json',
});

test('SauceDemo - reuse authenticated session @smoke', async ({ page }) => {
  // Navigate directly to the products page
  await page.goto(urls.sauceDemo.inventory);

  // Verify we remain on the authenticated products page
  await expect(page).toHaveURL(urls.sauceDemo.inventory);

  // Verify the products heading is visible
  await expect(page.getByText('Products', { exact: true })).toBeVisible();
});