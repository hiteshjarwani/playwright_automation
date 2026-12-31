# Playwright Automation

Practice end-to-end Playwright automation suite for the [QA Playground](https://playwright-playground.com/).

## GitHub Actions

UI tests are configured in `.github/workflows/base-ui-tests.yml`, a reusable workflow that installs dependencies and runs Playwright tests. The workflow accepts these inputs:

| Input             | Default         | Description                                                          |
| ----------------- | --------------- | -------------------------------------------------------------------- |
| `modules`         | `basicElements` | Comma-separated module names declared in `constants/test-modules.ts` |
| `test_types`      | `Regression`    | Comma-separated test types declared in `constants/test-types.ts`     |
| `project`         | `chromium`      | Playwright project: `chromium`, `firefox`, `webkit`, or `all`        |
| `node_version`    | `lts/*`         | Node.js version                                                      |
| `workers`         | `1`             | Number of parallel test workers                                      |
| `retries`         | `0`             | Retries for failed tests                                             |
| `timeout_minutes` | `60`            | Job timeout in minutes                                               |

`.github/workflows/scheduler-module-ui-tests.yml` runs `basicElements` Regression tests on Chromium nightly at 02:00 UTC with fixed settings. It does not prompt for inputs.

Use `.github/workflows/manual-ui-tests.yml` from the **Actions** tab and select **Run workflow** to open GitHub's input form. It defaults to `basicElements`, `Regression`, Chromium, `lts/*`, one worker, zero retries, and a 60-minute timeout. Module and test type fields accept comma-separated values.

The reusable `.github/workflows/base-ui-tests.yml` runs tests with the inputs provided by its caller. The scheduler and manual workflows then call `.github/workflows/allure-report.yml` to generate and publish the Allure report. The reusable `.github/workflows/execution-summary.yml` writes the selected configuration, test counts, job results, and report link to the workflow summary. It is also called by the pre-merge workflow.

The reusable base workflow uploads each run's `allure-results` artifact. Scheduler and manual runs publish the latest report to GitHub Pages. Configure the repository's Pages source as **GitHub Actions** in **Settings → Pages** if it is not already enabled. The report URL appears in the workflow summary and deployment environment; each deployment replaces the previous report.

The separate `.github/workflows/pre-merge.yml` runs for pull requests to any target branch. It runs TypeScript checking, ESLint, and a Chromium Smoke test, then reports a single `Pre-merge gate` status that succeeds only when both jobs pass.

To block merging while these checks are pending and when they fail, configure GitHub branch protection or a repository ruleset for the target branch and require the **Pre-merge gate** status check. Workflow YAML cannot enforce merge restrictions by itself. In repository settings, go to **Settings → Branches** (or **Settings → Rules → Rulesets**), add or edit the protection for the PR target branch, enable **Require status checks to pass before merging**, and select **Pre-merge gate**. Until that setting is enabled, GitHub may allow merging while checks are running or failing.

## Local setup and configuration

Install Node.js, then install the project dependencies and default Chromium browser:

```shell
npm ci
npx playwright install chromium
```

Create or update the Git-ignored `.env` file in the project root. For example:

```dotenv
MODULES=basicElements
TEST_TYPES=Regression
PROJECT=chromium
WORKERS=1
RETRIES=0
NODE_VERSION=lts/*
TIMEOUT_MINUTES=60
```

`MODULES` and `TEST_TYPES` accept comma-separated values, such as `MODULES=basicElements,locators` or `TEST_TYPES=Regression,Smoke`. Their order does not matter. `PROJECT` can be `chromium`, `firefox`, `webkit`, or `all`. A module name that does not match tests will result in Playwright reporting no tests found.

Run the selected tests with the configured `.env` defaults:

```shell
npm test
```

Run only the tests tagged `Smoke` with `npm run test:smoke`.

Generate the Allure report from the saved test results and open it locally:

```shell
npm run allure:generate
npm run allure:open
```

The results and report directories are centrally configured in `config/allure-paths.json`.

## Tags

Module names and test types are declared in `constants/test-modules.ts` and `constants/test-types.ts`. Add a new value there, then use it as a tag on the appropriate `test.describe()` group or test and include the value in `.env` or the workflow input. Every active test is tagged `Regression`; one test per active spec file is also tagged `Smoke`. `Sanity` is registered for tests that need that classification.
