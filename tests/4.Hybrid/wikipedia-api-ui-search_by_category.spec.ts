import { test } from '../../fixtures/wiki-fixtures';
import { allure } from 'allure-playwright';
import { getArticlesByCategory } from '../../services/wiki-service';

test('@regression @hybrid Wikipedia category articles load successfully', async ({
  articlePage,
}) => {
  await allure.epic('Hybrid Testing');
  await allure.feature('Wikipedia Category Validation');
  await allure.story('Movie Category Article Navigation');

  const category = 'movies';

  const articles = getArticlesByCategory(category);

  console.log(`Testing category: ${category}`);

  for (const article of articles) {
    await articlePage.gotoArticle(article);
    await articlePage.expectHeadingVisible();

    console.log(`Checked ${article}`);
  }
});