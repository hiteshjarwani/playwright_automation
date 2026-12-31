// Central registry for shared test modules and test types.
// Add future reusable constant groups here as the project grows.
export const TEST_MODULES = {
  BASIC_ELEMENTS: 'basicElements',
  LOCATORS: 'locators',
} as const;

export const TEST_TYPES = {
  SANITY: 'Sanity',
  REGRESSION: 'Regression',
  SMOKE: 'Smoke',
} as const;
