# Architecture

Bamboo is a pnpm monorepo with four packages. Only `@mrksbnc/bamboo-vue` is published to npm. It bundles the private core package, so an app installs one package and its peer dependency, Vue.

![The packages of the monorepo and how they depend on each other](assets/architecture.svg)

## Packages

| Package                  | Directory                   | Published | Responsibility                                                                                     |
| ------------------------ | --------------------------- | --------- | -------------------------------------------------------------------------------------------------- |
| `@workspace/bamboo-core` | `packages/bamboo-core`      | No        | Prop and variant types, style manifests, utilities and the SVG source of icons                     |
| `@mrksbnc/bamboo-vue`    | `packages/bamboo-vue`       | Yes       | Vue components, composables, the `BambooVue` plugin and the stylesheets                            |
| `@workspace/bamboo-docs` | `packages/bamboo-docs`      | No        | The documentation site, built with VitePress, in English, German and Hungarian                     |
| `@workspace/config`      | `packages/workspace-config` | No        | Shared TypeScript configurations, the Vitest base configuration and a helper for declaration files |

The docs site depends on `@mrksbnc/bamboo-vue` and `@workspace/bamboo-core` through `workspace:*`, so it always renders the code of the repository. Versions that more than one package uses come from the `catalog` in `pnpm-workspace.yaml`.

## Core package

`@workspace/bamboo-core` holds everything that doesn't depend on Vue:

- **Definitions** (`src/definitions`): the props, variants and manifest types of each component.
- **Manifests** (`src/manifests`): one pair of files per component. `<name>.manifest.ts` maps each part, size and variant to a class name, such as `bo-badge--sm`. `<name>.manifest.css` defines these classes in `@layer components` with Tailwind CSS `@apply`.
- **Utilities** (`src/utils`): color helpers, generated IDs and test IDs, and `mergeTwClasses`, which merges the classes of a component with the classes that an app passes.
- **Icons** (`src/icons.ts`): 3,094 icons, each an exported constant that holds its SVG source, so a bundler can drop the icons an app doesn't import. In `src/components`, `BO_ICON_REGISTRY` maps every icon name to its source, and `BO_BUILT_IN_ICONS` maps only the icons that the components render themselves.

## Vue package

Each component lives in `src/components/bo-<name>/`, with its tests and an `index.ts`. A component imports its manifest, types and utilities from `@workspace/bamboo-core`. Its `<style>` block references `lib.css` and imports the manifest CSS of the component:

```vue
<style>
@reference '#/lib.css';
@import '@workspace/bamboo-core/manifests/badge.manifest.css';
</style>
```

`lib.css` defines the design tokens (`--bo-*` variables) for light mode and for the `.dark` class. It scans no source files, so it emits no utility classes of its own. A utility shipped in the library would come after the utilities of the app and override them.

The composables in `src/composables` are `useAlert`, `useDrawer`, `useFileSelection`, `useForm`, `useFormField` and `useToast`. The `BambooVue` plugin in `src/plugin.ts` registers every component and provides the toast and drawer state. [Component flows](component-flows.md) describes both.

### Entry points

| Import                               | File                                     | Contents                                                                                             |
| ------------------------------------ | ---------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `@mrksbnc/bamboo-vue`                | `dist/index.es.js`, `dist/index.umd.cjs` | Components, composables, `BambooVue`, the types of the core package, and every icon by name          |
| `@mrksbnc/bamboo-vue/slim`           | `dist/slim.es.js`                        | The same exports, with only the built-in icons available by name                                     |
| `@mrksbnc/bamboo-vue/icons`          | `dist/icons.es.js`                       | Every icon as a separate constant, to pass to `registerIcons`                                        |
| `@mrksbnc/bamboo-vue/lib.css`        | `dist/lib.css`                           | The design tokens, a CSS reset and the styles of every component                                     |
| `@mrksbnc/bamboo-vue/components.css` | `dist/components.css`                    | The same styles, with the reset limited to Bamboo elements, so the rest of the page keeps its styles |
| `@mrksbnc/bamboo-vue/theme.css`      | `dist/theme.css`                         | Tailwind CSS theme variables, such as `bg-bo-primary`, for apps that use Tailwind CSS                |

Vue is a peer dependency (`^3.5.42`) and stays external in every build. The package marks its CSS files as side effects, so bundlers keep them.

## Build

`pnpm build` runs `turbo run build`. turbo builds each package after the packages it depends on, and runs the `type-check` task of the package first.

![The core build, the main and slim builds of the Vue package, and the size limits](assets/flow-build.svg)

1. `bamboo-core` builds `index.es.js` and `icons.es.js` and their declaration files with Vite.
2. The main build of `bamboo-vue` (`vite.config.ts`) writes the ES module, the UMD module and `lib.css`. When the bundle closes, its plugins copy the declaration files of the core package to `dist/core`, copy `theme.css` and `icons.es.js`, and write `components.css` from `lib.css` with `build-tools/components-css.ts`.
3. The slim build (`vite.slim.config.ts`) writes `slim.es.js` to the same `dist` directory. It replaces `icon-source.ts` with `icon-source.slim.ts`, so only the built-in icons are bundled, and drops its CSS, because the main build already wrote `lib.css`.
4. `pnpm size` checks the compressed size of each published file, and of four partial imports, against the 11 limits in `packages/bamboo-vue/.size-limit.json`. [Configuration](configuration.md#size-limits) lists them.

## Tests

| Test         | Command                                         | What it covers                                                                                                                                                   |
| ------------ | ----------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Unit tests   | `pnpm test`                                     | Vitest with coverage in the core and Vue packages: components in jsdom, server rendering, hydration and theme contrast                                           |
| Visual tests | `pnpm --filter @mrksbnc/bamboo-vue test:visual` | Playwright screenshots of every fixture in `visual/fixtures`, in light and dark mode, and right to left for the fixtures whose layout follows the text direction |
| Bundle size  | `pnpm size`                                     | The size limits of the published files                                                                                                                           |

The visual tests run in the Docker image of the pinned Playwright version, so fonts and anti-aliasing match the committed baselines and CI. [Delivery flows](delivery-flows.md) describes how CI runs them.
