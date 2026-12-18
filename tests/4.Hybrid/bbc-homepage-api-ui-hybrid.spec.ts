import { test, expect } from '@playwright/test';
import { allure } from 'allure-playwright';
import { urls } from '../../config/urls';

test('@regression @hybrid @bbc BBC API and UI homepage validation', async ({
  page,
  request,
}) => {
  await allure.epic('Hybrid Testing');
  await allure.feature('BBC Homepage Validation');
  await allure.story('API and UI Homepage Consistency');

  const start = Date.now();

  const response = await request.get(
    urls.bbc.home

  );

  const duration = Date.now() - start;

  expect(response.status()).toBe(200);
  expect(duration).toBeLessThan(10000);

  const html = await response.text();

  expect(html).toContain('BBC');

  await page.goto(
    urls.bbc.home
  );

  await expect(page).toHaveTitle(/BBC/);

});