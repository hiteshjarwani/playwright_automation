// Builds a Playwright tag filter from comma-separated MODULES and TEST_TYPES values.
// Test types are validated here; unknown modules are left for Playwright to report as no tests.
import './environment';
import { TEST_MODULES } from '../constants/test-modules';
import { TEST_TYPES } from '../constants/test-types';

const requestedModules = (process.env.MODULES ?? TEST_MODULES.BASIC_ELEMENTS)
  .split(',')
  .map((module) => module.trim());
const availableTestTypes = Object.values(TEST_TYPES);
const requestedTypes = (process.env.TEST_TYPES ?? TEST_TYPES.REGRESSION)
  .split(',')
  .map((testType) => testType.trim());

if (requestedTypes.some((testType) => testType.length === 0)) {
  throw new Error('TEST_TYPES must be a comma-separated list of test types.');
}

const availableTestTypeNames = new Set<string>(availableTestTypes);
const unknownTestTypes = requestedTypes.filter((testType) => !availableTestTypeNames.has(testType));

if (unknownTestTypes.length > 0) {
  throw new Error(`Unknown TEST_TYPES value(s): ${unknownTestTypes.join(', ')}.`);
}

const escapeRegex = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const moduleTags = requestedModules.map((module) => `@${escapeRegex(module)}`).join('|');
const testTypeTags = requestedTypes.map((testType) => `@${escapeRegex(testType)}`).join('|');

export const testSelectionGrep = new RegExp(`^(?=.*(?:${moduleTags}))(?=.*(?:${testTypeTags})).*$`);
