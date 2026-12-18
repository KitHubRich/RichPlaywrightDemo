import { test, expect } from '@playwright/test';
import { allure } from 'allure-playwright';
import { urls } from '../../config/urls';

const BASE_URL =
  urls.jsonPlaceholder.base;

test('@api @regression GET post returns correct data', async ({
  request,
}) => {
  await allure.epic('API Testing');
  await allure.feature('CRUD Operations');
  await allure.story('Retrieve Existing Post');

  const response = await request.get(
    `${BASE_URL}/posts/1`
  );

  expect(response.status()).toBe(200);

  const body = await response.json();

  expect(body.id).toBe(1);
  expect(body.userId).toBe(1);
});

test('@api @regression POST creates a new post', async ({
  request,
}) => {
  await allure.epic('API Testing');
  await allure.feature('CRUD Operations');
  await allure.story('Create New Post');

  const response = await request.post(
    `${BASE_URL}/posts`,
    {
      data: {
        title: 'Playwright API Test',
        body: 'Learning CRUD',
        userId: 99
      }
    }
  );

  expect(response.status()).toBe(201);

  const body = await response.json();

  expect(body.title).toBe('Playwright API Test');
  expect(body.userId).toBe(99);
});

test('@api @regression PUT updates an existing post', async ({
  request,
}) => {
  await allure.epic('API Testing');
  await allure.feature('CRUD Operations');
  await allure.story('Update Existing Post');

  const response = await request.put(
    `${BASE_URL}/posts/1`,
    {
      data: {
        id: 1,
        title: 'Updated Title',
        body: 'Updated Body',
        userId: 1
      }
    }
  );

  expect(response.status()).toBe(200);

  const body = await response.json();

  expect(body.title).toBe('Updated Title');
});

test('@api @regression DELETE removes a post', async ({
  request,
}) => {
  await allure.epic('API Testing');
  await allure.feature('CRUD Operations');
  await allure.story('Delete Existing Post');

  const response = await request.delete(
    `${BASE_URL}/posts/1`
  );

  expect(response.status()).toBe(200);
});
