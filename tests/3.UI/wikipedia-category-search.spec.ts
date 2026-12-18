import { test } from '../../fixtures/wiki-fixtures';
import { allure } from 'allure-playwright';
import { getRandomArticle } from '../../services/wiki-service';

test('@regression @ui Random movie article loads successfully', async ({
  articlePage,
}) => {
  await allure.epic('UI Testing');
  await allure.feature('Wikipedia Article Navigation');
  await allure.story('Random Movie Article Loads');

  const article = getRandomArticle('movies');

  await articlePage.gotoArticle(article);
  await articlePage.expectHeadingVisible();

});