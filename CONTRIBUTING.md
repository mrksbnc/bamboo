# Contributing to Bamboo

Thanks for helping out. Bamboo is a manifest-driven Vue 3 component library:
every component reads its styles and defaults from a typed manifest in
`@workspace/bamboo-core`, so a change in one place updates every consumer.

## Setup

```sh
pnpm install
pnpm build        # builds core + vue + docs
```

You need Node.js 22.22.2 or later, or the current long-term support version, and the pnpm version in the `packageManager`
field of `package.json`. Install pnpm with `npm install -g pnpm` or your
system package manager; Corepack isn't bundled with Node.js 25 and later.

## Repository layout

| Path                        | Purpose                                                               |
| --------------------------- | --------------------------------------------------------------------- |
| `packages/bamboo-core`      | Definitions (`Bo*Props`), manifests (`*_MANIFEST`), shared style maps |
| `packages/bamboo-vue`       | Vue SFCs consuming the manifests                                      |
| `packages/bamboo-docs`      | VitePress documentation                                               |
| `packages/workspace-config` | TypeScript, declaration, and Vitest settings that the packages share  |

## Dependencies

Each package declares every package it imports or runs, so it builds and tests
without anything from another package or the root:

- A package that a package imports, or a tool whose command it runs, goes in
  the `devDependencies` of that package. Vite, Vitest, TypeScript, and
  Tailwind CSS are listed by each package that uses them.
- When more than one package lists the same package, its version goes in the
  `catalog` of `pnpm-workspace.yaml`, and each package refers to it as
  `catalog:`. The packages then share one version.
- The root `package.json` lists only the tools that run on the whole
  repository: oxfmt, oxlint, cspell, Husky, Turborepo, and semantic-release.
- `@mrksbnc/bamboo-vue` has no `dependencies`. Vue is its only peer
  dependency; everything else is bundled.

## Imports

Inside a package, import a file by the subpath import of the package, not by a
relative path:

```ts
import { BoIcon } from '#/components/bo-icon/index.js';
```

The `imports` field of each `package.json` maps the subpath imports to folders
of the package:

| Package       | Subpath import | Folder         |
| ------------- | -------------- | -------------- |
| `bamboo-core` | `#/*`          | `src/*`        |
| `bamboo-vue`  | `#/*`          | `src/*`        |
| `bamboo-vue`  | `#visual/*`    | `visual/*`     |
| `bamboo-docs` | `#/*`          | `.vitepress/*` |

- Write the file extension: `.js` for a TypeScript file, `.vue` for a
  component, and `/index.js` for a folder. TypeScript doesn't add an extension
  or `index` to a subpath import.
- Import another package of the workspace by its name, such as
  `@workspace/bamboo-core` or `@mrksbnc/bamboo-vue/theme.css`.
- CSS uses the same subpath imports, for example `@reference '#/lib.css';`.
- Node.js, TypeScript, Vite, and Vitest resolve subpath imports without an
  alias. An import resolves in the package of the file that contains it, so the
  source of `bamboo-core` still resolves when the tests of `bamboo-vue` load it.
- The published declaration files use relative paths. The builds rewrite the
  subpath imports with `toRelativeImports` from `@workspace/config/dts`.
- Configuration files and `build-tools` lie outside the mapped folders and keep
  their relative imports. Glob patterns, such as those of `import.meta.glob`
  and `@source`, stay relative too.
- oxlint reports a relative import in a mapped folder.

## Adding a component

1. Definition: `packages/bamboo-core/src/definitions/bo-<name>.ts` — `Bo*Props`
   interface (JSDoc on every prop), exported `Bo*StyleManifest` interface,
   `type <Name>Manifest = ComponentManifest<...>`.
2. Manifest: `packages/bamboo-core/src/manifests/<name>.manifest.ts` —
   `export const <NAME>_MANIFEST = { meta, styles, defaults } as const satisfies <Name>Manifest;`
   Every Tailwind class string is prefixed with a `/*tw*/` comment. Shared
   variant colors come from `VARIANT` in `manifests/shared.ts` — never
   duplicate a variant color inline.
3. Component: `packages/bamboo-vue/src/components/bo-<name>/bo-<name>.vue` +
   `index.ts` + `bo-<name>.test.ts`. Methods are `function` declarations,
   template refs use `useTemplateRef`, two-way state uses `defineModel`.
4. Exports: add to `bamboo-core` `definitions/index.ts`, `manifests/index.ts`,
   root `index.ts`, and to `bamboo-vue` `components/index.ts`, `index.ts`,
   `plugin.ts`.
5. Docs page: `packages/bamboo-docs/src/en/components/<name>.md`.

## Quality gates

```sh
pnpm lint && pnpm test && pnpm build && pnpm fmt:check && pnpm size
```

- Tests run under vitest with coverage thresholds (see `vitest.config.ts`).
- `pnpm test` includes an SSR smoke suite — every component must render
  server-side.
- Manifest CSS uses the semantic `bo-*` theme colors and radii from `lib.css`
  (for example `bg-bo-primary`, `border-bo-input`, `rounded-bo-md`), not raw
  palette colors, so that apps can change the theme of every component by overriding the
  `--bo-*` variables.
- cspell runs on all sources — add new words to `config/cspell/` dictionaries.

## Visual tests

Visual tests show how each component actually renders. Every file in `packages/bamboo-vue/visual/fixtures/` renders one component in its variants, sizes, and states, using only the library stylesheet. Two suites use these fixtures:

- **Markup snapshots**: `pnpm test` mounts every fixture and compares the HTML with the matching file in `visual/__snapshots__/`.
- **Screenshots**: Playwright opens every fixture in light and dark mode and compares a screenshot with the baseline in `visual/tests/__screenshots__/`.

To run the screenshot tests, you need Docker. The tests run in the Playwright image that also runs in CI, so that fonts and anti-aliasing match the baselines.

```sh
cd packages/bamboo-vue
pnpm test:visual
```

If you change how a component looks, review the new rendering and then update the baselines:

```sh
pnpm test:visual --update-snapshots
pnpm exec vitest run visual -u
```

To see the fixtures in a browser while you work, run `pnpm visual:dev` and open the URL that Vite prints. When you add a component, add a fixture for it in `visual/fixtures/<name>.vue`. If the component opens an overlay, add one file for each open state, for example `dialog--open.vue`.

## Commits

Use conventional commits (`feat:`, `fix:`, `chore:`, `docs:`, `refactor:`).
Husky runs the lint/format hooks before commit. Releases are automated with
semantic-release — the changelog is generated, never hand-edited. The merged
PR title controls the release:

| Commit type                                      | Release |
| ------------------------------------------------ | ------- |
| A `BREAKING CHANGE:` footer, or `breaking:`      | Major   |
| `feat:`                                          | Minor   |
| `fix:`, `perf:`, `refactor:`, `chore:`, `patch:` | Patch   |
| `docs:`, `test:`, `ci:`, `style:`, `build:`      | None    |

Squash-merge PRs, so that the PR title is the commit that semantic-release
analyzes.

## Breaking changes

Deprecate before removing: keep the old prop working, log a dev-mode warning
(`import.meta.env.DEV`), and remove it in the next major version.
