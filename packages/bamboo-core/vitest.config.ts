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
					statements: 65,
					branches: 60,
					functions: 80,
					lines: 65,
				},
			},
			root: fileURLToPath(new URL('./', import.meta.url)),
		},
	}),
);
