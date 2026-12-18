import { test } from '../../fixtures/wiki-fixtures';
import { allure } from 'allure-playwright';

test.beforeEach(async ({ homePage }) => {
  await homePage.goto();
});

test('@regression @ui Search Carlos Alcaraz', async ({
  homePage,
  articlePage,
}) => {
  await allure.epic('UI Testing');
  await allure.feature('Wikipedia Search');
  await allure.story('Search Carlos Alcaraz');

  await homePage.searchFor(
    'Carlos Alcaraz'
  );

  await articlePage.expectHeading(
    'Carlos Alcaraz'
  );
});

test('@regression @ui Search Emma Raducanu', async ({
  homePage,
  articlePage,
}) => {
  await allure.epic('UI Testing');
  await allure.feature('Wikipedia Search');
  await allure.story('Search Emma Raducanu');

  await homePage.searchFor(
    'Emma Raducanu'
  );

  await articlePage.expectHeading(
    'Emma Raducanu'
  );
});