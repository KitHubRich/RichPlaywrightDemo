import { test, expect } from '@playwright/test';
import { allure } from 'allure-playwright';

import { urls } from '../../config/urls';

//test movie search


const movies = [
  'The_Big_Lebowski',
  'Fight_Club',
  'Raiders_of_the_Lost_Ark',
  'Indiana_Jones_and_the_Temple_of_Doom',
  'Indiana_Jones_and_the_Last_Crusade',
  'Pulp_Fiction',
  'The_Bourne_Identity',
  'The Bourne_Supremacy',
  'The_Bourne_Ultimatum',
  'The_Terminator',
  'Back_to_the_Future',
  'Blade_Runner',
];



for (const movie of movies) {

  test(`@ui @regression ${movie} article loads`, async ({
    page,
  }) => {
    await allure.epic('UI Testing');
    await allure.feature('Wikipedia Movie Article Navigation');
    await allure.story(`Movie Article: ${movie}`);

    await page.goto(
      `${urls.wikipedia.article}${movie}`
    );

const heading =
  page.locator('#firstHeading');

await expect(heading)
  .toBeVisible();

console.log(`Movie: ${movie}`);

console.log(
  `Heading: ${await heading.textContent()}`
);

console.log(
  `Title: ${await page.title()}`
);



  });


}