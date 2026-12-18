import { test, expect } from '@playwright/test';
import { allure } from 'allure-playwright';
import { urls } from '../../config/urls';

// BBC multisearch
const searchTerms = [
  'Alcaraz',
  'Djokovic',
  'Sinner',
  'Raducanu',
];

test.beforeEach(async ({ page }) => {
  // Navigate directly to BBC Search
  await page.goto(urls.bbc.search, {
    waitUntil: 'domcontentloaded',
  });

  // Handle the BBC cookie banner if displayed
  const rejectCookies = page.getByRole('button', {
    name: 'Reject additional cookies',
  });

  if (await rejectCookies.isVisible().catch(() => false)) {
    await rejectCookies.click();
  }

  // Locate the actual BBC search input
  const searchBox = page.locator('#searchInput');

  await expect(searchBox).toBeVisible();
  await expect(searchBox).toBeEnabled();
});

searchTerms.forEach((searchTerm) => {
  test(
    `@ui @regression @bbc BBC search returns ${searchTerm} results`,
    async ({ page }) => {
      await allure.epic('UI Testing');
      await allure.feature('BBC Search');
      await allure.story(`Search ${searchTerm}`);

      const searchBox = page.locator('#searchInput');

      // Enter the search term
      await searchBox.fill(searchTerm);

      // Submit the search
      await page.getByRole('button', {
        name: 'Search',
        exact: true,
      }).click();

      // Validate the search results
      await expect(page).toHaveURL(/search\?q=/i);

      await expect(page.locator('body')).toContainText(
        searchTerm
      );

      console.log(`BBC search successful: ${searchTerm}`);
    }
  );
});
