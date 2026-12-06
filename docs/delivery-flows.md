# Delivery flows

This page describes the GitHub Actions workflows in `.github/workflows`: the checks of a pull request, the release of `@mrksbnc/bamboo-vue` to npm, the visual tests and the deployment of the docs site.

## Pull request checks

Each job that builds or checks the code installs the dependencies with `pnpm install --frozen-lockfile`, on the latest LTS version of Node.js.

| Workflow            | File                     | Runs on                                                                                                                        | Checks                                                                                                                               |
| ------------------- | ------------------------ | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| code quality        | `code-quality.yaml`      | Every pull request to `main` and every push to `main`                                                                          | `pnpm build` and the bundle size, `pnpm type-check`, `pnpm fmt:check`, `pnpm lint:oxlint` and `pnpm lint:spell`, each in its own job |
| code quality (docs) | `code-quality-docs.yaml` | Every pull request to `main` and every push to `main`                                                                          | `pnpm docs:build`                                                                                                                    |
| tests               | `tests.yaml`             | A change to `packages/`, the root `package.json`, the lockfile or the configuration files of TypeScript, Vite, Vitest or turbo | `pnpm test`, then a coverage report for the core and Vue packages                                                                    |
| Pre-Release Check   | `pre-release-check.yaml` | A pull request that changes the core or Vue package, the lockfile, `.releaserc` or a release workflow                          | Builds `@mrksbnc/bamboo-vue` and checks that each of its 6 entry points resolves to a built file                                     |
| visual tests        | `visual.yaml`            | A change to the core or Vue package or the lockfile                                                                            | The Playwright screenshots, described in [Visual tests](#visual-tests)                                                               |

The bundle size job of code quality writes a table of each entry, its compressed size and its limit to the summary of the run. On a pull request from a branch of the repository, it also posts the table as a comment, and updates this comment on later runs. It posts nothing for Dependabot.

## Release the package

`release.yaml` runs on every push to `main`. It runs in the `release` concurrency group, which never cancels a running release, so two releases never compute the same version.

![The verify and release jobs, semantic-release, npm and GitHub](assets/flow-release.svg)

1. A merge to `main` starts the workflow.
2. The `verify` job runs `pnpm fmt:check`, `pnpm lint`, `pnpm type-check`, `pnpm test`, `pnpm build` and `pnpm size`.
3. The `release` job starts only when `verify` passes.
4. It builds `@mrksbnc/bamboo-vue` and the packages it depends on, then runs `pnpm exec semantic-release`.
5. semantic-release checks that it can publish to npm.
6. It reads the commits since the last tag that matches `bamboo-vue-v<version>`, and finds the release type of each commit, as the table below shows.
7. When a commit has a release type, semantic-release writes the release notes to `packages/bamboo-vue/CHANGELOG.md` and the new version to `packages/bamboo-vue/package.json`.
8. It commits both files as `patch(release): <version> [skip ci]`, and tags the commit `bamboo-vue-v<version>`. `[skip ci]` keeps the commit from starting the workflows again.
9. It publishes `packages/bamboo-vue` to npm, with public access and provenance, as `publishConfig` in its `package.json` sets.
10. It creates a GitHub release with the release notes.

When no commit has a release type, the run publishes nothing.

| Commit                                                           | Release |
| ---------------------------------------------------------------- | ------- |
| Type `breaking`, or a `BREAKING CHANGE` footer                   | Major   |
| Type `feat`                                                      | Minor   |
| Type `fix`, `perf`, `refactor`, `chore` or `patch`               | Patch   |
| Any other type, such as `docs`, `build`, `ci`, `test` or `style` | None    |

The rules are in `.releaserc`. The first tag is `bamboo-vue-v0.0.0`, so the first release is `0.0.1`, or `0.1.0` for a `feat` commit.

The `release` job publishes with npm trusted publishing. Its `id-token: write` permission lets it request an OIDC token from GitHub, which npm exchanges for a short-lived publish token, so the repository stores no npm token. npm accepts the token only when a trusted publisher of `@mrksbnc/bamboo-vue` names the repository `mrksbnc/bamboo` and the workflow `release.yaml`. [Release fails to publish](runbooks/release-fails-to-publish.md) lists its settings.

## Visual tests

The visual tests compare screenshots of the fixtures in `packages/bamboo-vue/visual/fixtures` with the baselines committed in the repository. Fonts and anti-aliasing differ between systems, so CI and the local command both run the tests in the Docker image of the Playwright version that the repository pins.

![The image job reads the Playwright version and the playwright job runs the tests in its image](assets/flow-visual.svg)

1. A pull request or a push to `main` that changes the core or Vue package or the lockfile starts `visual.yaml`.
2. The `image` job checks out only `packages/bamboo-vue/package.json` and reads the version of `@playwright/test`.
3. When the version is exact, such as `1.65.2`, the `playwright` job runs in the image `mcr.microsoft.com/playwright:v<version>-noble`.
4. The job builds the core package and the fixture app.
5. It runs `npx playwright test` in `packages/bamboo-vue/visual`. Playwright screenshots each fixture.
6. Each fixture renders in light and dark mode. The fixtures in `rtlFixtures` of `visual/tests/visual.spec.ts`, whose layout follows the text direction, also render right to left.
7. When a test fails, the job uploads the HTML report and the test results as the `visual-report` artifact, kept for 7 days.

When the version is a range, such as `^1.65.2`, the `image` job fails, because the image would not match the browsers that the installed Playwright expects.

To run the same tests locally, run `pnpm --filter @mrksbnc/bamboo-vue test:visual`. It builds the fixture app and runs `visual/run.sh`, which starts the same image with Docker.

## Deploy the docs site

`deploy-docs.yaml` runs on every push to `main`, and on demand from the Actions tab or with `gh workflow run deploy-docs.yaml`. It runs in the `pages` concurrency group, which never cancels a running deployment.

![The build job builds the site and the deploy job publishes it to GitHub Pages](assets/flow-docs.svg)

1. A push to `main`, or a manual run, starts the workflow.
2. The `build` job runs `pnpm docs:build` with `VP_BASE=/bamboo/`, so every link of the site starts with `/bamboo/`, the path of the site on GitHub Pages.
3. It uploads `packages/bamboo-docs/.vitepress/dist` as the Pages artifact.
4. The `deploy` job publishes the artifact to GitHub Pages, in the `github-pages` environment.
