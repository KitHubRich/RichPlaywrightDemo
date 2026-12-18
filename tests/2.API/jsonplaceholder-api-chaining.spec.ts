import {
  test,
  expect,
  APIRequestContext,
} from '@playwright/test';

import * as allure from 'allure-js-commons';

import { urls } from '../../config/urls';

const BASE_URL = urls.jsonPlaceholder.base;

const postIds = [1, 25, 50, 75, 100];

async function getJson(
  request: APIRequestContext,
  endpoint: string
) {
  const response = await request.get(
    `${BASE_URL}${endpoint}`
  );

  expect(response.status()).toBe(200);

  return response.json();
}

async function getUser(
  request: APIRequestContext,
  userId: number
) {
  return getJson(
    request,
    `/users/${userId}`
  );
}

async function getTodos(
  request: APIRequestContext,
  userId: number
) {
  return getJson(
    request,
    `/users/${userId}/todos`
  );
}

async function getPost(
  request: APIRequestContext,
  postId: number
) {
  return getJson(
    request,
    `/posts/${postId}`
  );
}

async function getComments(
  request: APIRequestContext,
  postId: number
) {
  return getJson(
    request,
    `/posts/${postId}/comments`
  );
}

for (const postId of postIds) {
  test(`@api @regression Chain post ${postId} to user and todos`, async ({
    request,
  }) => {

    // Allure suite hierarchy
    await allure.parentSuite('API Tests');
    await allure.suite('JSONPlaceholder');
    await allure.subSuite('API Chaining');

    // Allure behaviour hierarchy
    await allure.epic('API Testing');
    await allure.feature('Resource Relationships');
    await allure.story('Post, User, Todos and Comments');

    // STEP 1: Retrieve the post
    const postBody = await test.step(
      `Retrieve post ${postId} and identify its user`,
      async () => {
        const post = await getPost(request, postId);

        // Attach API response evidence to Allure
        await allure.attachment(
          `Post ${postId} API Response`,
          JSON.stringify(post, null, 2),
          'application/json'
        );

        return post;
      }
    );

    const userId = postBody.userId;

    // STEP 2: Validate the associated user
    await test.step(
      `Retrieve and validate user ${userId}`,
      async () => {
        const userBody = await getUser(
          request,
          userId
        );

        expect(userBody.id).toBe(userId);

        expect(userBody.name.length)
          .toBeGreaterThan(0);

        expect(userBody.email)
          .toContain('@');
      }
    );

    // STEP 3: Retrieve the user's todos
    const todosBody = await test.step(
      `Retrieve and validate todos for user ${userId}`,
      async () => {
        const todos = await getTodos(
          request,
          userId
        );

        expect(Array.isArray(todos))
          .toBe(true);

        expect(todos.length)
          .toBeGreaterThan(0);

        return todos;
      }
    );

    console.log(`Todo count: ${todosBody.length}`);

    // STEP 4: Validate todo properties and relationships
    await test.step(
      'Validate todo properties and user relationships',
      async () => {
        expect(todosBody[0])
          .toHaveProperty('userId');

        expect(todosBody[0])
          .toHaveProperty('id');

        expect(todosBody[0])
          .toHaveProperty('title');

        expect(todosBody[0])
          .toHaveProperty('completed');

        for (const todo of todosBody) {
          expect(todo.userId)
            .toBe(userId);

          expect(todo.id)
            .toBeGreaterThan(0);

          expect(todo.title.length)
            .toBeGreaterThan(0);

          expect(typeof todo.completed)
            .toBe('boolean');
        }
      }
    );

    const todoId = todosBody[0].id;

    // STEP 5: Retrieve and validate a specific todo
    const specificTodoBody = await test.step(
      `Retrieve and validate todo ${todoId}`,
      async () => {
        const specificTodoResponse =
          await request.get(
            `${BASE_URL}/todos/${todoId}`
          );

        expect(
          specificTodoResponse.status()
        ).toBe(200);

        const todo =
          await specificTodoResponse.json();

        expect(todo.id)
          .toBe(todoId);

        expect(todo.userId)
          .toBe(userId);

        expect(todo.title.length)
          .toBeGreaterThan(0);

        expect(typeof todo.completed)
          .toBe('boolean');

        return todo;
      }
    );

    // STEP 6: Retrieve and validate post comments
    await test.step(
      `Retrieve and validate comments for post ${postId}`,
      async () => {
        const commentsBody =
          await getComments(
            request,
            postId
          );

        expect(Array.isArray(commentsBody))
          .toBe(true);

        expect(commentsBody.length)
          .toBeGreaterThan(0);

        console.log(
          `Comment count: ${commentsBody.length}`
        );

        for (const comment of commentsBody) {
          expect(comment)
            .toHaveProperty('postId');

          expect(comment)
            .toHaveProperty('id');

          expect(comment)
            .toHaveProperty('name');

          expect(comment)
            .toHaveProperty('email');

          expect(comment)
            .toHaveProperty('body');

          expect(comment.postId)
            .toBe(postId);

          expect(comment.email)
            .toContain('@');

          expect(comment.body.length)
            .toBeGreaterThan(0);
        }
      }
    );

    // Existing diagnostic logging
    console.log(`User ID: ${userId}`);
    console.log(`Todo ID: ${todoId}`);

    console.log(
      `Todo Title: ${specificTodoBody.title}`
    );

  });
}