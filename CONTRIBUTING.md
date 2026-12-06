# Contributing

This page describes how to change Bamboo: the setup, the branches, the checks to run, the layout of the packages, how a component is built from its manifest, the styling rules, the visual tests, how commits and pull requests are shaped, and how a change is reviewed. The [README](README.md) describes the project, and [docs](docs) describes how it works.

## Setup

You need the current long-term support (LTS) release of Node.js, as `.nvmrc` sets, and the pnpm version in the `packageManager` field of `package.json`. Install pnpm with `npm install -g pnpm` or your system package manager. Corepack isn't bundled with Node.js 25 and later.

```sh
pnpm install
pnpm build
```

`pnpm build` builds the core package, the Vue package and the docs. `pnpm docs:dev` starts the docs site with live reload, and `pnpm dev` rebuilds the core and Vue packages when a file changes.

## Branches

Branch from `main`, and name the branch after the type of its main commit and a short name, such as `fix/pagination-overflow` or `docs/phone-layout`. Every pull request merges into `main`, and every merge into `main` starts a release, as [Commits](#commits) describes.

## Before you push

Run the check from the repository root:

```sh
pnpm check
```

It runs `pnpm fmt:check`, `pnpm lint`, `pnpm type-check`, `pnpm test`, `pnpm build` and `pnpm size`, in that order. `pnpm fmt` fixes what the format check reports.

- **`pnpm lint`** runs oxlint and cspell.
- **`pnpm test`** runs the tests of every package with coverage. It includes a server-side rendering suite, which renders every component on the server, and the markup snapshots of the visual fixtures. A package fails the run when its coverage drops below the thresholds in its `vitest.config.ts`.
- **`pnpm size`** measures each bundle and stylesheet of `@mrksbnc/bamboo-vue`, minified and compressed with Brotli, against its limit in `packages/bamboo-vue/.size-limit.json`. When a change has to grow a bundle, raise its limit in the same pull request and say why.

The pre-commit hook runs `pnpm fmt`, and the pre-push hook runs `pnpm lint`. CI runs every check on each pull request, posts the coverage of each package, and keeps one comment with the bundle sizes up to date.

## Repository layout

| Path                        | Purpose                                                                     |
| --------------------------- | --------------------------------------------------------------------------- |
| `packages/bamboo-core`      | Definitions (`Bo*Props`), manifests (`*_MANIFEST` and their CSS), utilities |
| `packages/bamboo-vue`       | The Vue components, which read the manifests, and the published package     |
| `packages/bamboo-docs`      | The VitePress documentation site                                            |
| `packages/workspace-config` | TypeScript, declaration and Vitest settings that the packages share         |

`@mrksbnc/bamboo-vue` is the only published package. It bundles `@workspace/bamboo-core`.

## Dependencies

Each package declares every package it imports or runs, so it builds and tests without anything from another package or the root:

- A package that a package imports, or a tool whose command it runs, goes in the `devDependencies` of that package. Vite, Vitest, TypeScript and Tailwind CSS are listed by each package that uses them.
- When more than one package lists the same package, its version goes in the `catalog` of `pnpm-workspace.yaml`, and each package refers to it as `catalog:`. The packages then share one version.
- The root `package.json` lists only the tools that run on the whole repository: oxfmt, oxlint, cspell, Husky, Turborepo, npm-run-all2 and semantic-release.
- `@mrksbnc/bamboo-vue` has no `dependencies`. Vue is its only peer dependency, and everything else is bundled.

## Lint and format

The repository lints with oxlint and formats with oxfmt. It has no ESLint and no Prettier.

- **oxlint.** `.oxlintrc.json` makes the correctness rules errors and the suspicious rules warnings, with the `jsdoc`, `vitest` and `vue` plugins. `pnpm fix:oxlint` applies the fixes oxlint can make.
- **oxfmt.** `pnpm fmt` formats every file. It indents with tabs, writes single quotes and semicolons, sorts the imports and sorts `package.json`. Set your editor to format with oxfmt.
- **cspell.** cspell checks the `.ts`, `.md`, `.json` and `.vue` files. When it reports a word that is right, add the word to the matching dictionary in `config/cspell/`: `project-terms.txt` for names from this project, `javascript-terms.txt` for code terms, and `common-terms.txt` for other words.

## Imports

Inside a package, import a file by the subpath import of the package, not by a relative path:

```ts
import { BoIcon } from '#/components/bo-icon/index.js';
```

The `imports` field of each `package.json` maps the subpath imports to folders of the package:

| Package       | Subpath import | Folder         |
| ------------- | -------------- | -------------- |
| `bamboo-core` | `#/*`          | `src/*`        |
| `bamboo-vue`  | `#/*`          | `src/*`        |
| `bamboo-vue`  | `#visual/*`    | `visual/*`     |
| `bamboo-docs` | `#/*`          | `.vitepress/*` |

- Write the file extension: `.js` for a TypeScript file, `.vue` for a component, and `/index.js` for a folder. TypeScript doesn't add an extension or `index` to a subpath import.
- Import another package of the workspace by its name, such as `@workspace/bamboo-core` or `@mrksbnc/bamboo-vue/theme.css`.
- CSS uses the same subpath imports, for example `@reference '#/lib.css';`.
- Node.js, TypeScript, Vite and Vitest resolve subpath imports without an alias. An import resolves in the package of the file that contains it, so the source of `bamboo-core` still resolves when the tests of `bamboo-vue` load it.
- The published declaration files use relative paths. The builds rewrite the subpath imports with `toRelativeImports` from `@workspace/config/dts`.
- Configuration files and `build-tools` lie outside the mapped folders and keep their relative imports. Glob patterns, such as those of `import.meta.glob` and `@source`, stay relative too.
- oxlint reports a relative import in a mapped folder.

## Components

Every component reads its class names and defaults from a typed manifest in `@workspace/bamboo-core`, and its styles from the CSS file of that manifest. A change to a manifest updates every place that renders the component.

### Add a component

1. **Definition.** In `packages/bamboo-core/src/definitions/bo-<name>.ts`, write the `Bo<Name>Props` interface, with a JSDoc comment on every prop, the `Bo<Name>StyleManifest` interface, and `type <Name>Manifest = ComponentManifest<...>`. Export the file from `definitions/index.ts`.
2. **Manifest.** In `packages/bamboo-core/src/manifests/<name>.manifest.ts`, export `<NAME>_MANIFEST = { meta, styles, defaults } as const satisfies <Name>Manifest`. `styles` holds the class names of the component, such as `bo-switch` and `bo-switch__thumb`, and `defaults` holds its default prop values. Export it from `manifests/index.ts`.
3. **Styles.** In `packages/bamboo-core/src/manifests/<name>.manifest.css`, style those classes inside `@layer components`, with `@apply` and the theme classes that [Styling](#styling) describes. Put a state or a variant on a data attribute, such as `[data-state='checked']`, or on a modifier class, such as `bo-button--outline`.
4. **Component.** Write `packages/bamboo-vue/src/components/bo-<name>/bo-<name>.vue`, its `index.ts` and its `bo-<name>.test.ts`. Export the folder from `components/index.ts`. The main entry, the slim entry and the `BambooVue` plugin pick the component up from there.
5. **Visual fixture.** Add `packages/bamboo-vue/visual/fixtures/<name>.vue`, as [Visual tests](#visual-tests) describes.
6. **Docs page.** Add `packages/bamboo-docs/src/en/components/<name>.md`, and the same page in every other language, as [Translations](#translations) describes.

### Script

- Declare props with `withDefaults(defineProps<Bo<Name>Props>(), { ... })`. Take each default from the `defaults` of the manifest, and generate `id` and `dataTestId` with `generateComponentId` and `generateDataTestId`.
- Keep two-way state in `defineModel`.
- Reach elements of the template with `useTemplateRef`.
- Write methods as `function` declarations.
- Read the text direction with `isRtl` and the arrow keys for that direction with `getArrowKeys`, both from `#/composables/internal/direction.js`, so every component behaves the same from right to left.
- The component imports its styles in a `<style>` block: `@reference '#/lib.css';`, then `@import '@workspace/bamboo-core/manifests/<name>.manifest.css';`.

## Styling

- **Theme classes.** Manifest CSS uses the semantic `bo-*` colors and radii from `lib.css`, such as `bg-bo-primary`, `border-bo-input` and `rounded-bo-md`. An app changes the theme of every component by overriding the `--bo-*` variables, so a raw palette color such as `bg-neutral-900` would ignore the theme. The exceptions are the variants named after a fixed color, `light`, `dark` and `black`, which use the Tailwind palette.
- **Sizes.** A control is 36 pixels high by default (`h-9`), 32 pixels when small (`h-8`) and 40 pixels when large (`h-10`). Controls of the same size line up in a row.
- **Focus.** Show focus with an outline on `:focus-visible`, such as the `bo-focus-visible` class in `manifests/shared.css`. Don't use a `ring-*` shadow.
- **Dark mode.** The `--bo-*` variables carry the dark values, so a component needs no `dark:` class unless a fixed-color variant asks for one.

## Visual tests

Visual tests show how each component actually renders. Every file in `packages/bamboo-vue/visual/fixtures/` renders one component in its variants, sizes and states, with only the library stylesheet. Two suites use these fixtures:

- **Markup snapshots.** `pnpm test` mounts every fixture and compares the HTML with the matching file in `visual/__snapshots__/`.
- **Screenshots.** Playwright opens every fixture in light and dark mode and compares a screenshot with the baseline in `visual/tests/__screenshots__/`.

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

To see the fixtures in a browser while you work, run `pnpm visual:dev` and open the URL that Vite prints. If a component opens an overlay, add one fixture for each open state, for example `dialog--open.vue`.

## Translations

The docs site is in English, German and Hungarian. Each language has a folder in `packages/bamboo-docs/src/`: `en`, `de` and `hu`. English is the source.

- When you change an English page, make the same change to the page with the same path in every other language. If you can't write a language, say in the pull request which pages still need the change.
- Copy the `<script>` blocks, the `<ExampleFrame>` blocks and the fenced code blocks unchanged, so that every language shows the same examples. Translate the prose, the frontmatter `description`, the headings and the table cells that describe something.
- Keep the `title` and the H1 of a component page in English, because they are the name of the component.
- Give each translated heading from H2 down the anchor of the English heading, such as `{#sizes}` after the translation of "Sizes", so that links into the page work in every language.
- The text of the theme, such as the landing page and the buttons of the examples, is in `.vitepress/theme/messages/`. The navigation, footer and search text is in `.vitepress/locales/`. Each language has one file in each folder.
- cspell checks only the English pages.

## Commits

Make small commits that each do one thing. Write the subject as `type(scope): lowercase imperative subject`, with no period. The scope names the area, for example:

```text
feat(components): add the one-time password input
fix(css): draw each one-time password cell as its own box
docs(docs): describe the slots of the sidebar
```

Releases are automated with semantic-release, and the changelog is generated, never edited by hand. The type decides the release, by the rules in `.releaserc`:

| Commit type                                      | Release |
| ------------------------------------------------ | ------- |
| `breaking:`, or a `BREAKING CHANGE:` footer      | Major   |
| `feat:`                                          | Minor   |
| `fix:`, `perf:`, `refactor:`, `chore:`, `patch:` | Patch   |
| `docs:`, `test:`, `ci:`, `style:`, `build:`      | None    |

- A change of the library is a patch, unless it adds a feature (`feat`) or breaks its users (`breaking`). Only the `breaking` type, or the footer, releases a major version.
- Don't write `!` after the type or the scope, such as `feat!:`. semantic-release reads the subjects with its default Angular parser, which doesn't recognize the `!`, so the commit releases nothing.
- The first tag is `bamboo-vue-v0.0.0`, so the first release is `0.0.1`, or `0.1.0` for a `feat` commit.
- The release commits the changelog and the version as `patch(release): <version> [skip ci]`. Don't write that subject yourself.

## Pull requests

Open one pull request per concern, and stack dependent pull requests with `gh stack`, so each one is small enough to review. The repository allows only squash merges, and the squashed commit takes the title of the pull request, so the title is the commit that semantic-release reads: make it the subject of the main commit, in the form of [Commits](#commits). The description is one heading, the text, and the checkbox of the check:

```markdown
## Description

What the change does, by file or by component, in a few sentences or bullets.

- [x] `pnpm check`
```

Tick the checkbox only when `pnpm check` ran on the branch and passed. When a change alters how a component or a docs page looks, add before and after screenshots of every changed piece, in light and dark mode. Merge a stack from its top pull request.

## Review

`.github/CODEOWNERS` makes the owner of the repository the code owner of every file, so GitHub requests their review on every pull request that someone else opens. On a pull request, CI runs the build and the bundle sizes, the type check, the format check, oxlint, cspell and the docs build, and, when the change touches the packages, the tests with coverage, the visual tests and a check that every entry point of the published package resolves to a file. [Pull request checks](docs/delivery-flows.md#pull-request-checks) lists which change starts which workflow. Fix every failing check before you ask for a review.

## Breaking changes

Deprecate before you remove: keep the old prop working, log a warning in development, behind `process.env.NODE_ENV !== 'production'`, and remove it in the next major version.

## Security

Report a vulnerability privately, as [SECURITY.md](SECURITY.md) describes, never in an issue or a pull request.
