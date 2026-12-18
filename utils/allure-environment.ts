import fs from 'fs';
import path from 'path';
import os from 'os';

export function generateAllureEnvironment() {
  const resultsDir = path.resolve(
    process.cwd(),
    'allure-results'
  );

  // Ensure the Allure results folder exists
  fs.mkdirSync(resultsDir, { recursive: true });

  // Identify the current test environment
  const environment = process.env.TEST_ENV || 'test';

  // Identify where tests are running
  const execution = process.env.GITHUB_ACTIONS === 'true'
    ? 'GitHub Actions'
    : 'Local';

  // Collect environment information
  const properties = [
    `Environment=${environment.toUpperCase()}`,
    'Framework=Playwright',
    `Operating\\ System=${os.platform()}`,
    `Execution=${execution}`,
  ];

  // Generate the Allure environment file
  fs.writeFileSync(
    path.join(resultsDir, 'environment.properties'),
    properties.join('\n') + '\n'
  );
}