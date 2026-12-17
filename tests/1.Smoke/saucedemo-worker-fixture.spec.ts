import { test, expect } from '../../fixtures/saucedemo-fixtures';

test('SauceDemo worker fixture - homepage URL @smoke', async ({
  sauceDemoConfig,
}) => {
  console.log('Test 1 using worker configuration');

  expect(sauceDemoConfig.home).toBe('https://www.saucedemo.com/');
});

test('SauceDemo worker fixture - inventory URL @smoke', async ({
  sauceDemoConfig,
}) => {
  console.log('Test 2 using worker configuration');

  expect(sauceDemoConfig.inventory).toBe(
    'https://www.saucedemo.com/inventory.html'
  );
});
