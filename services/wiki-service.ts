import {
  APIRequestContext,
  expect,
} from '@playwright/test';

import { urls } from '../config/urls';

export async function getWikiSummary(
  request: APIRequestContext,
  article: string
) {
  const url = `${urls.wikipedia.api}${encodeURIComponent(article)}`;

  const contactEmail = process.env.WIKIMEDIA_CONTACT_EMAIL;

  if (!contactEmail) {
    throw new Error(
      'WIKIMEDIA_CONTACT_EMAIL is missing from your environment variables'
    );
  }

  const userAgent = `RichardsPlaywrightDemo/1.0 (${contactEmail})`;

  let response;

  for (let attempt = 1; attempt <= 3; attempt++) {
    response = await request.get(url, {
      headers: {
        'User-Agent': userAgent,
        'Accept': 'application/json',
      },
    });

    if (response.ok()) {
      return response.json();
    }

    if (response.status() === 429) {
      const retryAfter = response.headers()['retry-after'];

      console.log(
        `Attempt ${attempt}: Wikipedia rate limited ${article}`
      );

      // Stop after the final attempt rather than waiting unnecessarily.
      if (attempt === 3) {
        break;
      }

      // Respect Retry-After when provided.
      const retrySeconds = retryAfter
        ? Number(retryAfter)
        : 10;

      if (!Number.isFinite(retrySeconds) || retrySeconds < 0) {
        break;
      }

      const waitTime = retrySeconds * 1000;

      console.log(
        `Waiting ${retrySeconds} seconds before retrying`
      );

      await new Promise(resolve =>
        setTimeout(resolve, waitTime)
      );

      continue;
    }

    break;
  }

  await expect(response!).toBeOK();

  return response!.json();
}

export function getTennisPlayers() {
  return [
    'Carlos_Alcaraz',
    'Rafael_Nadal',
    'Emma_Raducanu',
  ];
}

export function getPlaces() {
  return [
    'Chepstow',
    'Tenby',
  ];
}

export function getDirectors() {
  return [
    'Quentin_Tarantino',
    'Steven_Spielberg',
    'Zach_Cregger',
  ];
}

export function getActors() {
  return [
    'Brad_Pitt',
    'Sandra_Bullock',
    'Keanu_Reeves',
  ];
}

export function getMovies() {
  return [
    'Fight_Club',
    'Pulp_Fiction',
    'Raiders_of_the_Lost_Ark',
    'The_Bourne_Ultimatum',
    'The_Terminator',
  ];
}

export function getAuthors() {
  return [
    'Philip_Pullman',
    'Joseph_Heller',
    'Stieg_Larsson',
  ];
}

export function getHouseplants() {
  return [
    'Aloe_vera',
    'Lavandula',
  ];
}

export const wikiCategories = {
  tennisPlayers: getTennisPlayers(),
  places: getPlaces(),
  actors: getActors(),
  movies: getMovies(),
  directors: getDirectors(),
  authors: getAuthors(),
  houseplants: getHouseplants(),
};

export function getArticlesByCategory(
  category: keyof typeof wikiCategories
) {
  return wikiCategories[category];
}

export function getRandomArticle(
  category: keyof typeof wikiCategories
) {
  const articles = wikiCategories[category];

  return articles[
    Math.floor(Math.random() * articles.length)
  ];
}

export function getWikiArticles() {
  return [
    ...getTennisPlayers(),
    ...getPlaces(),
    ...getActors(),
    ...getMovies(),
    ...getDirectors(),
    ...getAuthors(),
    ...getHouseplants(),
  ];
}