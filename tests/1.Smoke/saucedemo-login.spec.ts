import { test, expect } from '@playwright/test';
import { SauceDemoLoginPage } from '../../pages/saucedemo-login-page';
import { urls } from '../../config/urls';

test('SauceDemo - successful login @smoke', async ({ page }) => {
  // Navigate to SauceDemo
  await page.goto(urls.sauceDemo.home);

  // Initialise our login Page Object
  const loginPage = new SauceDemoLoginPage(page);

  // Log in using the public demonstration credentials
  await loginPage.login('standard_user', 'secret_sauce');

  // Verify successful navigation to the products page
  await expect(page).toHaveURL(urls.sauceDemo.inventory);

  // Verify the products heading is visible
  await expect(page.getByText('Products', { exact: true })).toBeVisible();
});