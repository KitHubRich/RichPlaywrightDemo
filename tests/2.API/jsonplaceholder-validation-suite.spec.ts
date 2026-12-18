import { test, expect } from '@playwright/test';
import { allure } from 'allure-playwright';
import { urls } from '../../config/urls';

const BASE_URL =
  urls.jsonPlaceholder.base;

test.describe('@api @regression GET Post Validation', () => {

  let body: any;

  test.beforeEach(async ({ request }) => {
    await allure.epic('API Testing');
    await allure.feature('GET Post Validation');

    const response = await request.get(
      `${BASE_URL}/posts/1`
    );

    expect(response.status()).toBe(200);

    body = await response.json();

    console.log(response.status());
    console.log(body);

  });

  test('Post has an ID', async () => {
    await allure.story('Post ID');
    expect(body.id).toBe(1);
  });

  test('Post has correct user ID', async () => {
    await allure.story('Post User ID');
    expect(body.userId).toBe(1);
  });

  test('Post contains expected title text', async () => {
    await allure.story('Post Title');
    expect(body.title).toContain('facere');
  });

  test('Post contains expected properties', async () => {
    await allure.story('Post Properties');
    expect(body).toHaveProperty('id');
    expect(body).toHaveProperty('userId');
    expect(body).toHaveProperty('title');
    expect(body).toHaveProperty('body');
  });

  test('Post has populated title and body', async () => {
    await allure.story('Populated Post Content');
    expect(body.title.length).toBeGreaterThan(0);
    expect(body.body.length).toBeGreaterThan(0);
    expect(typeof body.title).toBe('string');
    expect(typeof body.body).toBe('string');
  });

});

test.describe('@api @regression POST Validation', () => {

  let postBody: any;

  test.beforeEach(async ({ request }) => {
    await allure.epic('API Testing');
    await allure.feature('POST Validation');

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

    postBody = await response.json();

  });

  test('Post returns a new ID', async () => {
    await allure.story('New Post ID');
    expect(postBody.id).toBeGreaterThan(0);
  });

  test('Post contains expected title', async () => {
    await allure.story('Created Post Title');
    expect(postBody.title).toBe('Playwright API Test');
  });

  test('Post contains expected body text', async () => {
    await allure.story('Created Post Body');
    expect(postBody.body).toBe('Learning CRUD');
  });

  test('Post contains expected user ID', async () => {
    await allure.story('Created Post User ID');
    expect(postBody.userId).toBe(99);
  });

  test('Post response contains expected properties', async () => {
    await allure.story('Created Post Properties');
    expect(postBody).toHaveProperty('id');
    expect(postBody).toHaveProperty('title');
    expect(postBody).toHaveProperty('body');
    expect(postBody).toHaveProperty('userId');
  });

});

test.describe('@api @regression PUT Validation', () => {

  let putBody: any;

  test.beforeEach(async ({ request }) => {
    await allure.epic('API Testing');
    await allure.feature('PUT Validation');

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

    putBody = await response.json();

  });

  test('Put returns correct ID', async () => {
    await allure.story('Updated Post ID');
    expect(putBody.id).toBe(1);
  });

  test('Put contains expected title', async () => {
    await allure.story('Updated Post Title');
    expect(putBody.title).toBe('Updated Title');
  });

  test('Put contains expected body text', async () => {
    await allure.story('Updated Post Body');
    expect(putBody.body).toBe('Updated Body');
  });

  test('Put contains expected user ID', async () => {
    await allure.story('Updated Post User ID');
    expect(putBody.userId).toBe(1);
  });

  test('Put response contains expected properties', async () => {
    await allure.story('Updated Post Properties');
    expect(putBody).toHaveProperty('id');
    expect(putBody).toHaveProperty('title');
    expect(putBody).toHaveProperty('body');
    expect(putBody).toHaveProperty('userId');
  });

});

test.describe('@api @regression DELETE Validation', () => {

  let response: any;

  test.beforeEach(async ({ request }) => {
    await allure.epic('API Testing');
    await allure.feature('DELETE Validation');

    response = await request.delete(
      `${BASE_URL}/posts/1`
    );

  });

  test('Delete returns status 200', async () => {
    await allure.story('Delete Status Code');
    expect(response.status()).toBe(200);
  });

  test('Delete response is successful', async () => {
    await allure.story('Successful Delete Response');
    expect(response.ok()).toBeTruthy();
  });

  test('Delete response status text is OK', async () => {
    await allure.story('Delete Status Text');
    expect(response.statusText()).toBe('OK');
  });

  test('Delete response has headers', async () => {
    await allure.story('Delete Response Headers');
    expect(Object.keys(response.headers()).length).toBeGreaterThan(0);
  });

  test('Delete response contains content-type header', async () => {
    await allure.story('Delete Content Type');
    expect(response.headers()).toHaveProperty('content-type');
  });

});

test.describe('@api @regression GET Negative Validation', () => {

  test.beforeEach(async () => {
    await allure.epic('API Testing');
    await allure.feature('Negative GET Validation');
  });

  test('Invalid post ID returns empty object', async ({
    request,
  }) => {
    await allure.story('Invalid Post Returns Empty Object');

    const response = await request.get(
      `${BASE_URL}/posts/999999`
    );

    const body = await response.json();

    expect(Object.keys(body).length).toBe(0);

  });

});

test('@api @regression Invalid post has no title property', async ({ request }) => {
  await allure.epic('API Testing');
  await allure.feature('Negative GET Validation');
  await allure.story('Invalid Post Has No Title');

  const response = await request.get(
    `${BASE_URL}/posts/999999`
  );

  const body = await response.json();

  expect(body.title).toBeUndefined();

});

test('@api @regression Invalid post has no user ID', async ({ request }) => {
  await allure.epic('API Testing');
  await allure.feature('Negative GET Validation');
  await allure.story('Invalid Post Has No User ID');

  const response = await request.get(
    `${BASE_URL}/posts/999999`
  );

  const body = await response.json();

  expect(body.userId).toBeUndefined();

});

test('@api @regression Invalid post response is an object', async ({ request }) => {
  await allure.epic('API Testing');
  await allure.feature('Negative GET Validation');
  await allure.story('Invalid Post Response Type');

  const response = await request.get(
    `${BASE_URL}/posts/999999`
  );

  const body = await response.json();

  expect(typeof body).toBe('object');

});

test('@api @regression Invalid endpoint returns 404', async ({ request }) => {
  await allure.epic('API Testing');
  await allure.feature('Negative GET Validation');
  await allure.story('Invalid Endpoint Returns 404');

  const response = await request.get(
    `${BASE_URL}/not-a-real-endpoint`
  );

  expect(response.status()).toBe(404);

});

test('@api @regression String ID returns empty response', async ({ request }) => {
  await allure.epic('API Testing');
  await allure.feature('Negative GET Validation');
  await allure.story('String Post ID Returns Empty Response');

  const response = await request.get(
    `${BASE_URL}/posts/abc`
  );

  const body = await response.json();

  expect(Object.keys(body).length).toBe(0);

});


test('@api @regression POST with missing fields', async ({ request }) => {
  await allure.epic('API Testing');
  await allure.feature('Negative POST Validation');
  await allure.story('POST With Missing Fields');

  const response = await request.post(
    `${BASE_URL}/posts`,
    {
      data: {}
    }
  );

  const body = await response.json();

  expect(body).toHaveProperty('id');

});

test('@api @regression POST with invalid userId type', async ({ request }) => {
  await allure.epic('API Testing');
  await allure.feature('Negative POST Validation');
  await allure.story('POST With Invalid User ID Type');

  const response = await request.post(
    `${BASE_URL}/posts`,
    {
      data: {
        title: 'Test',
        body: 'Test',
        userId: 'invalid'
      }
    }
  );

  expect(response.ok()).toBeTruthy();

});
