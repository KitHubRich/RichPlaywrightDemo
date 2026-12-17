import { test, expect } from '../../fixtures/saucedemo-fixtures';

test('SauceDemo - successful login @smoke', async ({
  page,
  sauceDemoLoginPage,
  sauceDemoConfig,
}) => {
  // Navigate using our worker-scoped configuration
  await page.goto(sauceDemoConfig.home);

  // Log in using our test-scoped Page Object
  await sauceDemoLoginPage.login('standard_user', 'secret_sauce');

  // Verify successful navigation
  await expect(page).toHaveURL(sauceDemoConfig.inventory);

  // Verify the products heading is visible
  await expect(
    page.getByText('Products', { exact: true })
  ).toBeVisible();
});