import { test, expect } from '@playwright/test';
import { allure } from 'allure-playwright';
import { urls } from '../../config/urls';

const BASE_URL =
  urls.jsonPlaceholder.base
;

test('@api @regression Invalid post returns empty response', async ({
  request,
}) => {
  await allure.epic('API Testing');
  await allure.feature('Negative Response Validation');
  await allure.story('Invalid Post Returns Empty Response');

  const response = await request.get(
    `${BASE_URL}/posts/999999`
  );

  expect(response.status()).toBe(404);

  const body = await response.json();

  expect(body).toEqual({});

});

test('@api @regression Invalid user returns empty response', async ({
  request,
}) => {
  await allure.epic('API Testing');
  await allure.feature('Negative Response Validation');
  await allure.story('Invalid User Returns Empty Response');

  const response = await request.get(
    `${BASE_URL}/users/999999`
  );

  expect(response.status()).toBe(404);

  const body = await response.json();

  expect(body).toEqual({});

});

test('@api @regression Invalid todo returns empty response', async ({
  request,
}) => {
  await allure.epic('API Testing');
  await allure.feature('Negative Response Validation');
  await allure.story('Invalid Todo Returns Empty Response');

  const response = await request.get(
    `${BASE_URL}/todos/999999`
  );

  expect(response.status()).toBe(404);

  const body = await response.json();

  expect(body).toEqual({});

});

test('@api @regression Invalid endpoint returns 404', async ({
  request,
}) => {
  await allure.epic('API Testing');
  await allure.feature('Negative Response Validation');
  await allure.story('Invalid Endpoint Returns 404');

  const response = await request.get(
    `${BASE_URL}/not-a-real-endpoint`
  );

  expect(response.status()).toBe(404);

});

test('@api @regression Invalid post has no title', async ({
  request,
}) => {
  await allure.epic('API Testing');
  await allure.feature('Negative Response Validation');
  await allure.story('Invalid Post Has No Title');

  const response = await request.get(
    `${BASE_URL}/posts/999999`
  );

  const body = await response.json();

  expect(body.title).toBeUndefined();

});

test('@api @regression Invalid post has no user ID', async ({
  request,
}) => {
  await allure.epic('API Testing');
  await allure.feature('Negative Response Validation');
  await allure.story('Invalid Post Has No User ID');

  const response = await request.get(
    `${BASE_URL}/posts/999999`
  );

  const body = await response.json();

  expect(body.userId).toBeUndefined();

});

test('@api @regression Invalid post returns empty object', async ({
  request,
}) => {
  await allure.epic('API Testing');
  await allure.feature('Negative Response Validation');
  await allure.story('Invalid Post Returns Empty Object');

  const response = await request.get(
    `${BASE_URL}/posts/999999`
  );

  const body = await response.json();

  expect(Object.keys(body).length).toBe(0);

});