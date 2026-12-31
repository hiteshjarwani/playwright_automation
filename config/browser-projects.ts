// Maps the PROJECT environment setting to configured Playwright browser projects.
// Chromium is the default, "all" enables every project, and unknown projects are rejected.
import { devices } from '@playwright/test';
import './environment';

const availableBrowserProjects = [
  {
    name: 'chromium',
    use: { ...devices['Desktop Chrome'] },
  },
  {
    name: 'firefox',
    use: { ...devices['Desktop Firefox'] },
  },
  {
    name: 'webkit',
    use: { ...devices['Desktop Safari'] },
  },
];

const selectedProject = process.env.PROJECT ?? 'chromium';

export const browserProjects =
  selectedProject === 'all'
    ? availableBrowserProjects
    : availableBrowserProjects.filter(({ name }) => name === selectedProject);

if (browserProjects.length === 0) {
  throw new Error(`Unknown PROJECT "${selectedProject}". Use chromium, firefox, webkit, or all.`);
}
