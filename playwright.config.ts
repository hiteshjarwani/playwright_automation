// Defines suite-wide Playwright behavior, browser projects, and Allure result output.
// Worker and retry settings come from the environment, with CI defaults and bounds checks.
import { defineConfig } from '@playwright/test';
import allurePaths from './config/allure-paths.json';
import { browserProjects } from './config/browser-projects';
import { testSelectionGrep } from './config/test-modules';

const workers =
  process.env.WORKERS === undefined
    ? process.env.CI
      ? 1
      : undefined
    : Number(process.env.WORKERS);
const retries =
  process.env.RETRIES === undefined ? (process.env.CI ? 2 : 0) : Number(process.env.RETRIES);

if (workers !== undefined && (!Number.isInteger(workers) || workers < 1)) {
  throw new Error('WORKERS must be a positive integer.');
}

if (!Number.isInteger(retries) || retries < 0) {
  throw new Error('RETRIES must be a non-negative integer.');
}

export default defineConfig({
  testDir: './tests',
  grep: testSelectionGrep,
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries,
  workers,
  reporter: [
    ['list', { printSteps: true, printFailuresInline: true }],
    ['allure-playwright', { resultsDir: allurePaths.resultsDir }],
  ],
  use: {
    headless: true,
    baseURL: 'https://playwright-playground.com/',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  projects: browserProjects,
});
