// Runs Allure generate or open using the centrally configured result and report directories.
// Shared paths keep the local commands aligned with the Playwright reporter and CI workflows.
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import process from 'node:process';

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const allurePaths = JSON.parse(
  readFileSync(resolve(projectRoot, 'config', 'allure-paths.json'), 'utf8'),
);
const commands = {
  generate: ['generate', allurePaths.resultsDir, '--clean', '--output', allurePaths.reportDir],
  open: ['open', allurePaths.reportDir],
};
const args = commands[process.argv[2]];

if (!args) {
  throw new Error('Use "generate" or "open" as the Allure report command.');
}

const cliPath = resolve(projectRoot, 'node_modules', 'allure', 'cli.js');
const result = spawnSync(process.execPath, [cliPath, ...args], { stdio: 'inherit' });

if (result.error) {
  throw result.error;
}

process.exitCode = result.status ?? 1;
