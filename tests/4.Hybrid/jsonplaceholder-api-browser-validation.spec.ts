import { test, expect } from '@playwright/test';
import { allure } from 'allure-playwright';
import { urls } from '../../config/urls';

test(
  '@hybrid @regression Get user via API then display in browser',
  async ({
    page,
    request,
  }) => {
  await allure.epic('Hybrid Testing');
  await allure.feature('API and Browser Data Validation');
  await allure.story('User Data Consistency');

  const response = await request.get(
    `${urls.jsonPlaceholder.users}/1`
  );

  const user = await response.json();

  console.log(user.name);

  await page.goto(
    `${urls.jsonPlaceholder.users}/1`
  );

  await expect(page.locator('body'))
    .toContainText(user.name);

});