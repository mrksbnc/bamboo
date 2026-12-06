# Visual tests fail

## Overview

`visual.yaml` fails in one of two jobs:

- The `image` job fails with `@playwright/test must be pinned to an exact version` when the version of `@playwright/test` in `packages/bamboo-vue/package.json` is a range, such as `^1.65.2`.
- The `playwright` job fails when a screenshot differs from its baseline in `packages/bamboo-vue/visual/tests/__screenshots__`. The job then uploads the `visual-report` artifact, kept for 7 days.

A difference is either a regression, which you fix in the code, or an intended change of a component, for which you update the baselines.

## Prerequisites

- Docker, running. The tests run in the image `mcr.microsoft.com/playwright:v<version>-noble`.
- The dependencies, installed with `pnpm install`.
- The GitHub CLI, signed in, to download the report.

## Steps

### Pin the Playwright version

1. In `packages/bamboo-vue/package.json`, set `@playwright/test` to an exact version, such as `1.65.2`.
2. Run `pnpm install` to update `pnpm-lock.yaml`.
3. Update the baselines, as the next procedure describes, because a new version can render differently.

### Review a screenshot difference

1. Download the report of the failed run into a new directory:

   ```sh
   gh run download <run-id> --repo mrksbnc/bamboo --name visual-report --dir /tmp/visual-report
   ```

2. Open the report, which shows the expected, actual and diff image of each failed test:

   ```sh
   pnpm --filter @mrksbnc/bamboo-vue exec playwright show-report /tmp/visual-report/playwright-report
   ```

3. When the difference is a regression, fix the code, and run the tests locally until they pass:

   ```sh
   pnpm --filter @mrksbnc/bamboo-vue test:visual
   ```

4. When the difference is intended, update the baselines. The command builds the fixture app and passes `--update-snapshots` to Playwright in the same image as CI:

   ```sh
   pnpm --filter @mrksbnc/bamboo-vue test:visual --update-snapshots
   ```

5. When the markup of a fixture changed too, update its snapshot in `packages/bamboo-vue/visual/__snapshots__`:

   ```sh
   pnpm --filter @mrksbnc/bamboo-vue exec vitest run visual/fixtures.test.ts -u
   ```

6. Commit the changed baselines and snapshots with the change of the component, in the same pull request.

## Verification

1. Run the visual tests locally, and check that every test passes:

   ```sh
   pnpm --filter @mrksbnc/bamboo-vue test:visual
   ```

2. Check that `visual.yaml` passes on the pull request.
