// Loads the project-root .env file when present so local runs can use saved defaults.
// Existing environment variables are preserved, allowing shell and CI values to take precedence.
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { loadEnvFile } from 'node:process';

const localEnvFile = resolve(process.cwd(), '.env');

if (existsSync(localEnvFile)) {
  loadEnvFile(localEnvFile);
}
