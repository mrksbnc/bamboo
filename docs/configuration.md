# Configuration

Bamboo reads the following environment variables and secrets. The packages have no other run-time configuration: an app configures each component through its props.

| Name                  | Type    | Default             | Required                  | Description                                                                                                                                                                                                                                                                                                          |
| --------------------- | ------- | ------------------- | ------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `VP_BASE`             | String  | `/`                 | No                        | The base path of the docs site, read in `packages/bamboo-docs/.vitepress/config.ts`. `deploy-docs.yaml` sets `/bamboo/`, the path of the site on GitHub Pages. turbo includes it in the cache key of every task (`globalEnv` in `turbo.json`).                                                                       |
| `NODE_ENV`            | String  | None                | No                        | turbo includes it in the cache key of every task (`globalEnv` in `turbo.json`), so a build for one environment never reuses the output of another.                                                                                                                                                                   |
| `CI`                  | Boolean | Not set             | No                        | When set, the visual tests write an HTML report next to the list output and always start a new fixture server (`visual/playwright.config.ts`). `visual/run.sh` passes it to the container. GitHub Actions sets it.                                                                                                   |
| `PORT`                | Number  | `4400`              | No                        | The port of `visual/serve.mjs`, the server of the built fixture app. The Playwright configuration expects `4400`, so set it only to run the server by itself.                                                                                                                                                        |
| `import.meta.env.DEV` | Boolean | Set by Vite         | No                        | `true` when Vite serves the source of `bamboo-vue` in development, such as in the docs dev server and the fixture app. `bo-button` then warns in the console about an icon-only button without `aria-label` or `aria-labelledby`. The library build replaces it with `false`, so the published package doesn't warn. |
| `NPM_TOKEN`           | Secret  | None                | Until trusted publishing  | An npm token that can publish `@mrksbnc/bamboo-vue`, read by semantic-release in `release.yaml`. It's no longer needed once trusted publishing is set up for the package on npm.                                                                                                                                     |
| `GITHUB_TOKEN`        | Secret  | Set by GitHub       | Yes, for the release      | The token of the workflow run. semantic-release uses it in `release.yaml` to push the release commit and tag and to create the GitHub release.                                                                                                                                                                       |
| `GH_TOKEN`            | Secret  | Set by the workflow | Yes, for the size comment | The token of the workflow run, passed to the GitHub CLI in `code-quality.yaml` to post the bundle size comment on a pull request.                                                                                                                                                                                    |

## Release configuration

`.releaserc` configures semantic-release. It releases from `main`, tags each release `bamboo-vue-v<version>`, and publishes from `packages/bamboo-vue`. [Delivery flows](delivery-flows.md#release-the-package) describes the release type of each commit.

## Size limits

`packages/bamboo-vue/.size-limit.json` sets 11 limits, compressed with Brotli: one for each published file, and four for what an app adds when it imports part of an entry. `pnpm size` fails when a file or an import is over its limit.

| Limit                                                          | File                  | Size    |
| -------------------------------------------------------------- | --------------------- | ------- |
| ES module                                                      | `dist/index.es.js`    | 640 kB  |
| UMD                                                            | `dist/index.umd.cjs`  | 640 kB  |
| Slim ES module                                                 | `dist/slim.es.js`     | 71 kB   |
| Icons                                                          | `dist/icons.es.js`    | 570 kB  |
| `lib.css`                                                      | `dist/lib.css`        | 27.5 kB |
| `components.css`                                               | `dist/components.css` | 26 kB   |
| `theme.css`                                                    | `dist/theme.css`      | 600 B   |
| `import { BoButton } from slim`                                | `dist/slim.es.js`     | 10 kB   |
| `import { BoInput, BoSelect, BoCheckbox, BoSwitch } from slim` | `dist/slim.es.js`     | 13 kB   |
| `import * from slim`                                           | `dist/slim.es.js`     | 68 kB   |
| `import { iconHome } from icons`                               | `dist/icons.es.js`    | 1 kB    |
