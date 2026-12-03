import { defineConfig } from '@playwright/test';

/**
 * Visual tests render every fixture in visual/fixtures and compare screenshots.
 * Run them in the Playwright Docker image (`pnpm test:visual`), so that fonts and
 * anti-aliasing match the committed baselines and CI.
 */
export default defineConfig({
	testDir: './tests',
	snapshotPathTemplate: '{testDir}/__screenshots__/{arg}{ext}',
	fullyParallel: true,
	// Two Chromium instances in Docker Desktop crash intermittently ("Page crashed").
	workers: 1,
	reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list',
	expect: {
		toHaveScreenshot: { maxDiffPixels: 0, threshold: 0.1, animations: 'disabled' },
	},
	use: {
		baseURL: 'http://localhost:4400',
		viewport: { width: 1024, height: 768 },
		deviceScaleFactor: 1,
		colorScheme: 'light',
		locale: 'en-US',
		timezoneId: 'UTC',
	},
	projects: [
		{
			name: 'chromium',
			use: { browserName: 'chromium', launchOptions: { args: ['--disable-dev-shm-usage'] } },
		},
	],
	webServer: {
		command: 'node serve.mjs',
		url: 'http://localhost:4400',
		reuseExistingServer: !process.env.CI,
	},
});
