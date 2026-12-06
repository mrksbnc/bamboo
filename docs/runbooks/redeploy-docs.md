# Redeploy the docs site

## Overview

`deploy-docs.yaml` deploys the docs site to GitHub Pages, at <https://mrksbnc.github.io/bamboo/>, on every push to `main`. Run it by hand when a deployment failed or when the site doesn't show the latest `main`. The workflow runs in the `pages` concurrency group, so a manual run waits for a running deployment instead of canceling it.

## Prerequisites

- The GitHub CLI, signed in with permission to run the workflows of `mrksbnc/bamboo`.

## Steps

1. When the docs build failed, reproduce it locally with the same base path, fix the error, and merge the fix. The merge deploys the site:

   ```sh
   VP_BASE=/bamboo/ pnpm docs:build
   ```

2. Otherwise, start the workflow on `main`:

   ```sh
   gh workflow run deploy-docs.yaml --repo mrksbnc/bamboo --ref main
   ```

3. Find the ID of the new run:

   ```sh
   gh run list --repo mrksbnc/bamboo --workflow deploy-docs.yaml --limit 1
   ```

## Verification

1. Check that the `build` and `deploy` jobs pass:

   ```sh
   gh run watch <run-id> --repo mrksbnc/bamboo
   ```

2. Open <https://mrksbnc.github.io/bamboo/>, and check that the site shows the latest change.
