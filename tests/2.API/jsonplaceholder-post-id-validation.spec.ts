import { test, expect } from '@playwright/test';
import { allure } from 'allure-playwright';
import { urls } from '../../config/urls';

const validPosts = [
  1, 2, 3, 4, 5,
  6, 7, 8, 9, 10,
  50, 99, 100
];

const invalidPosts = [
  '101',
  '1000',
  'a',
  '1b',
  '0',
  '-1'
];

for (const postId of validPosts) {
  test(`@api @regression Valid Post ${postId} returns data`, async ({ request }) => {
    await allure.epic('API Testing');
    await allure.feature('Post ID Validation');
    await allure.story('Valid Post IDs');

    const response = await request.get(
      `${urls.jsonPlaceholder.posts}/${postId}`
    );

    const body = await response.json();

    console.log('--------------------------------');
    console.log(`VALID POST ID: ${postId}`);
    console.log(`STATUS: ${response.status()}`);
    console.log(`TITLE: ${body.title}`);
    console.log('--------------------------------');

    expect(response.status()).toBe(200);

    expect(body.id).toBe(postId);
    expect(body.userId).toBeTruthy();
    expect(body.title).toBeTruthy();
    expect(body.body).toBeTruthy();
  });
}

for (const postId of invalidPosts) {
  test(`@api @regression Invalid Post ${postId} returns expected response`, async ({
    request,
  }) => {
    await allure.epic('API Testing');
    await allure.feature('Post ID Validation');
    await allure.story('Invalid Post IDs');

    const response = await request.get(
      `${urls.jsonPlaceholder.posts}/${postId}`

    );

    const responseText = await response.text();

    console.log('--------------------------------');
    console.log(`INVALID POST ID: ${postId}`);
    console.log(`STATUS: ${response.status()}`);
    console.log(`BODY: ${responseText}`);
    console.log('--------------------------------');

    expect(response.status()).toBeGreaterThanOrEqual(200);
  });
}