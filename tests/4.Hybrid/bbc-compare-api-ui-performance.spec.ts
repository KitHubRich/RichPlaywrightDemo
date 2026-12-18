import { test, expect } from '@playwright/test';
import { allure } from 'allure-playwright';
import { urls } from '../../config/urls';

test('@regression @hybrid @bbc BBC homepage responds and loads', async ({
  page,
  request,
}) => {
  await allure.epic('Hybrid Testing');
  await allure.feature('BBC API and UI Performance');
  await allure.story('Homepage Response Time and UI Validation');

  const start = Date.now();

  const response = await request.get(
    urls.bbc.home

  );

  const duration =
    Date.now() - start;

  expect(response.status()).toBe(200);

  expect(duration)
    .toBeLessThan(3000);

  await page.goto(
    urls.bbc.home
  );

  await expect(page)
    .toHaveTitle(/BBC/);

});