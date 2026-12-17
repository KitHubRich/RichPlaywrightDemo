import { test as base } from '@playwright/test';
import { SauceDemoLoginPage } from '../pages/saucedemo-login-page';
import { urls } from '../config/urls';

// Configuration shared by tests in the same worker
type SauceDemoConfig = {
  home: string;
  inventory: string;
};

// Test-scoped fixtures
type SauceDemoFixtures = {
  sauceDemoLoginPage: SauceDemoLoginPage;
};

// Worker-scoped fixtures
type SauceDemoWorkerFixtures = {
  sauceDemoConfig: SauceDemoConfig;
};

// Extend Playwright with both fixture scopes
export const test = base.extend<
  SauceDemoFixtures,
  SauceDemoWorkerFixtures
>({
  // Test-scoped fixture depending on our worker-scoped configuration
  sauceDemoLoginPage: async ({ page, sauceDemoConfig }, use) => {
    // Navigate using our custom configuration fixture
    await page.goto(sauceDemoConfig.home);

    // Create the Login Page Object
    const loginPage = new SauceDemoLoginPage(page);

    // Supply the prepared Page Object to the test
    await use(loginPage);
  },

  // Worker-scoped: shared configuration
  sauceDemoConfig: [
    async ({}, use) => {
      console.log('WORKER FIXTURE: Initialising SauceDemo configuration');

      const config: SauceDemoConfig = {
        home: urls.sauceDemo.home,
        inventory: urls.sauceDemo.inventory,
      };

      await use(config);

      console.log('WORKER FIXTURE: Cleaning up SauceDemo configuration');
    },
    { scope: 'worker' },
  ],
});

export { expect } from '@playwright/test';