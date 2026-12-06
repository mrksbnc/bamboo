# Release fails to publish

## Overview

The `release` job of `release.yaml` fails in semantic-release before it publishes, with two lines in the log:

- `OIDC token exchange with the npm registry failed`, followed by the status and the message from npm.
- `ENONPMTOKEN`, with the message `No npm token specified.`

The job publishes `@mrksbnc/bamboo-vue` with npm trusted publishing: npm exchanges the OIDC token of the job for a short-lived publish token, but only when a trusted publisher of the package matches the workflow. When the exchange fails, semantic-release looks for an `NPM_TOKEN` instead, which the workflow doesn't set. semantic-release checks access to npm first, so the run creates no commit, tag, npm version or GitHub release. The next successful run releases every commit since the last `bamboo-vue-v<version>` tag.

The exchange fails when the package has no trusted publisher, when a field of the trusted publisher differs from the workflow, or when the trusted publisher expired. A new trusted publisher expires when no publish uses it within 2 days.

## Prerequisites

- An npm account that can change the settings of `@mrksbnc/bamboo-vue`.
- The GitHub CLI, signed in with permission to run the workflows of `mrksbnc/bamboo`.

## Steps

1. Find the ID of the latest run:

   ```sh
   gh run list --repo mrksbnc/bamboo --workflow release.yaml --limit 5
   ```

2. Read the status and the message that npm returned for the exchange:

   ```sh
   gh run view <run-id> --repo mrksbnc/bamboo --log-failed
   ```

3. On npmjs.com, open the settings of `@mrksbnc/bamboo-vue`, and find the **Trusted Publisher** section.
4. When the section shows a trusted publisher that expired, or one whose fields differ from the table below, delete it. npm doesn't let you change the fields of a trusted publisher.
5. Under **Select your publisher**, choose **GitHub Actions**, and enter these values. Every field is case-sensitive:

   | Field                | Value                  |
   | -------------------- | ---------------------- |
   | Organization or user | `mrksbnc`              |
   | Repository           | `bamboo`               |
   | Workflow filename    | `release.yaml`         |
   | Environment name     | Empty                  |
   | Allowed actions      | Select **npm publish** |

   semantic-release runs `npm publish`. A new trusted publisher allows only `npm stage publish` until you select **npm publish**.

6. Within 2 days, run the failed jobs of the latest run again. A run of an older commit logs `is behind the remote one` and publishes nothing:

   ```sh
   gh run rerun <run-id> --repo mrksbnc/bamboo --failed
   ```

## Verification

1. Check that the run passes:

   ```sh
   gh run watch <run-id> --repo mrksbnc/bamboo
   ```

2. Check that the log of the `release` job shows `OIDC token exchange with the npm registry succeeded`.
3. Check the published version on npm:

   ```sh
   npm view @mrksbnc/bamboo-vue version
   ```

4. Check that the tag and the GitHub release of the version exist:

   ```sh
   gh release view bamboo-vue-v<version> --repo mrksbnc/bamboo
   ```
