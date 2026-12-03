import { defineConfig } from 'vitest/config';

/** The Vitest settings that every package shares. */
export default defineConfig({
	test: {
		environment: 'jsdom',
		coverage: {
			provider: 'v8',
			reporter: ['text', 'json-summary', 'json'],
			reportOnFailure: true,
		},
	},
});
