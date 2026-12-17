import { test as setup, expect } from '@playwright/test';
import path from 'path';
import { SauceDemoLoginPage } from '../pages/saucedemo-login-page';
import { urls } from '../config/urls';

const authFile = path.join(
  __dirname,
  '../playwright/.auth/user.json'
);

setup('authenticate SauceDemo user', async ({ page }) => {
  // Navigate to the login page
  await page.goto(urls.sauceDemo.home);

  // Initialise our existing Page Object
  const loginPage = new SauceDemoLoginPage(page);

  // Log in using demonstration credentials
  await loginPage.login('standard_user', 'secret_sauce');

  // Confirm authentication succeeded
  await expect(page).toHaveURL(urls.sauceDemo.inventory);

  // Save the authenticated browser state
  await page.context().storageState({ path: authFile });
});