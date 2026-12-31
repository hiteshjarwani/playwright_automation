// Registry of test-type tags used to classify and select Playwright tests.
// Add these values to test groups or cases and select them through TEST_TYPES.
export const TEST_TYPES = {
  SANITY: 'Sanity',
  REGRESSION: 'Regression',
  SMOKE: 'Smoke',
} as const;
