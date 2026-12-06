# Release fails to publish

## Overview

The `release` job of `release.yaml` fails in semantic-release before it publishes, with `EINVALIDNPMTOKEN` or `ENONPMTOKEN` in the log. semantic-release checks access to npm first, so the run creates no commit, tag, npm version or GitHub release. The next successful run releases every commit since the last `bamboo-vue-v<version>` tag.

Until trusted publishing is set up for the package on npm, the job publishes with the `NPM_TOKEN` secret, so the cause is a missing, expired or revoked token, or a token that can't publish `@mrksbnc/bamboo-vue`.

## Prerequisites

- An npm account that can publish packages in the `@mrksbnc` scope.
- The GitHub CLI, signed in with permission to change the secrets of `mrksbnc/bamboo`.

## Steps

1. On npmjs.com, create an access token with read and write access that can publish `@mrksbnc/bamboo-vue`. Before the first release, the package doesn't exist on npm yet, so give the token access to the `@mrksbnc` scope.
2. Store the token in the `NPM_TOKEN` secret of the repository. The command asks for the value, so it never appears in your shell history:

   ```sh
   gh secret set NPM_TOKEN --repo mrksbnc/bamboo
   ```

3. Find the ID of the failed run:

   ```sh
   gh run list --repo mrksbnc/bamboo --workflow release.yaml --limit 5
   ```

4. Run the failed jobs of the run again:

   ```sh
   gh run rerun <run-id> --repo mrksbnc/bamboo --failed
   ```

## Verification

1. Check that the run passes:

   ```sh
   gh run watch <run-id> --repo mrksbnc/bamboo
   ```

2. Check the published version on npm:

   ```sh
   npm view @mrksbnc/bamboo-vue version
   ```

3. Check that the tag and the GitHub release of the version exist:

   ```sh
   gh release view bamboo-vue-v<version> --repo mrksbnc/bamboo
   ```
