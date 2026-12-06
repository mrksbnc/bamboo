# Bamboo

Bamboo is a library of Vue 3 components, published to npm as `@mrksbnc/bamboo-vue`. Each component reads its class names and styles from a typed manifest, and takes its colors and radii from `--bo-*` CSS variables, so an app changes the theme of every component in one place. The [docs site](https://mrksbnc.github.io/bamboo/) shows every component in English, German and Hungarian.

## Prerequisites

- Node.js, the current LTS release, as `.nvmrc` sets.
- pnpm, the version in the `packageManager` field of `package.json`.
- Docker, to run the visual tests.

## Quick start

```sh
pnpm install
pnpm build
pnpm docs:dev
```

`pnpm docs:dev` starts the docs site with live reload. To use the library in an app, follow [Getting started](https://mrksbnc.github.io/bamboo/en/guide/getting-started) on the docs site.

## Project structure

| Path                        | Purpose                                                                  |
| --------------------------- | ------------------------------------------------------------------------ |
| `packages/bamboo-core`      | Private: the prop types, style manifests, utilities and icons            |
| `packages/bamboo-vue`       | `@mrksbnc/bamboo-vue`: the components, composables and stylesheets       |
| `packages/bamboo-docs`      | Private: the VitePress docs site                                         |
| `packages/workspace-config` | Private: the TypeScript, declaration and Vitest settings of the packages |
| `docs`                      | The docs of the repository                                               |

## Documentation

- [Architecture](docs/architecture.md): the packages, the entry points, the build and the tests.
- [Component flows](docs/component-flows.md): the plugin and the icons at run time.
- [Delivery flows](docs/delivery-flows.md): the pull request checks, the release, the visual tests and the docs deploy.
- [Configuration](docs/configuration.md): the environment variables, the secrets, the release and the size limits.
- [Runbooks](docs/runbooks): what to do when a release, the visual tests or a docs deploy fails, and when a dependency has an advisory.
- [Contributing](CONTRIBUTING.md): the setup, the checks, the conventions and the review.
