# Resolve a dependency advisory

## Overview

`pnpm audit` reports a known vulnerability in a dependency. Dependabot opens weekly pull requests for the npm packages and the GitHub Actions of the repository (`.github/dependabot.yml`). When the vulnerable version comes from a dependency of a dependency that has no fixed release, the `overrides` of `pnpm-workspace.yaml` resolve a fixed version instead, such as `glob@13: ^14.0.6`.

## Prerequisites

- The dependencies, installed with `pnpm install`.

## Steps

1. List the advisories and the vulnerable versions:

   ```sh
   pnpm audit
   ```

2. Find the packages that depend on the vulnerable package:

   ```sh
   pnpm why <package> --recursive
   ```

3. When a direct dependency has a release that resolves the fixed version, update it in the `package.json` of its package, or in the `catalog` of `pnpm-workspace.yaml` when more than one package uses it.
4. Otherwise, add an entry to `overrides` in `pnpm-workspace.yaml` that maps the vulnerable major version to the fixed one:

   ```yaml
   overrides:
     <package>@<vulnerable major>: ^<fixed version>
   ```

5. Update the lockfile:

   ```sh
   pnpm install
   ```

6. Run the checks of the repository, because a new major version can change behavior:

   ```sh
   pnpm check
   ```

## Verification

1. Check that the advisory is gone:

   ```sh
   pnpm audit
   ```

2. Check that CI installs the same versions:

   ```sh
   pnpm install --frozen-lockfile
   ```

## Rollback

Remove the entry from `overrides`, or restore the earlier version, and run `pnpm install`.
