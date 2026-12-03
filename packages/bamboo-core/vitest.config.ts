import { fileURLToPath } from 'node:url';
import baseConfig from '@workspace/config/vitest';
import { defineConfig, mergeConfig } from 'vitest/config';
import viteConfig from './vite.config';

export default mergeConfig(
	mergeConfig(viteConfig, baseConfig),
	defineConfig({
		test: {
			coverage: {
				thresholds: {
					statements: 60,
					branches: 50,
					functions: 60,
					lines: 60,
				},
			},
			root: fileURLToPath(new URL('./', import.meta.url)),
		},
	}),
);
