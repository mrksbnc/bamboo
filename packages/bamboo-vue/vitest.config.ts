import { fileURLToPath } from 'node:url';
import baseConfig from '@workspace/config/vitest';
import { configDefaults, defineConfig, mergeConfig } from 'vitest/config';
import viteConfig from './vite.config.js';

export default mergeConfig(
	mergeConfig(viteConfig, baseConfig),
	defineConfig({
		resolve: {
			alias: {
				'@workspace/bamboo-core/manifests': fileURLToPath(
					new URL('../bamboo-core/src/manifests', import.meta.url),
				),
				'@workspace/bamboo-core': fileURLToPath(
					new URL('../bamboo-core/src/index.ts', import.meta.url),
				),
			},
		},
		test: {
			coverage: {
				thresholds: {
					statements: 89,
					branches: 85,
					functions: 84,
					lines: 90,
				},
			},
			exclude: [...configDefaults.exclude, 'visual/tests/**'],
			root: fileURLToPath(new URL('./', import.meta.url)),
		},
	}),
);
