# @workspace/config

Shared TypeScript, declaration, and Vitest configurations for the Bamboo monorepo.

## Available Configurations

### `tsconfig.base.json`

Base configuration with strict TypeScript settings and common compiler options.

### `tsconfig.node.json`

Configuration for Node.js environments (build tools, scripts, etc.).

### `tsconfig.vue.json`

Configuration for Vue.js applications, components, and libraries with declaration generation.

### `tsconfig.vitest.json`

Configuration for Vitest test files.

### `dts.ts`

`toRelativeImports` rewrites the `#/…` subpath imports of an emitted declaration file to relative paths, because a package doesn't publish the `src` folder that `#/*` maps to. Call it in the `beforeWriteFile` hook of `vite-plugin-dts`:

```ts
import { toRelativeImports } from '@workspace/config/dts';

dts({
	beforeWriteFile: (filePath, content) => ({
		filePath,
		content: toRelativeImports(filePath, content, distDir),
	}),
});
```

### `vitest.base.ts`

The Vitest settings that every package shares: the jsdom environment and the coverage reporters. Merge it into the `vitest.config.ts` of the package.

## Usage

In your package's `tsconfig.json`:

```json
{
	"extends": "@workspace/config/tsconfig.vue.json",
	"compilerOptions": {
		"outDir": "./dist"
	},
	"include": ["src/**/*"],
	"exclude": ["dist"]
}
```

Make sure to add `@workspace/config` as a devDependency in your package.json:

```json
{
	"devDependencies": {
		"@workspace/config": "workspace:*"
	}
}
```
