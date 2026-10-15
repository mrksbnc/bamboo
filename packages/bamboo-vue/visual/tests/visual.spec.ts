import { readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { expect, test } from '@playwright/test';

/** Every fixture sees the same "today", so calendars render the same month. */
const FIXED_TIME = new Date('2026-03-18T10:00:00Z');

const fixtures = readdirSync(fileURLToPath(new URL('../fixtures', import.meta.url)))
	.filter((file) => file.endsWith('.vue'))
	.map((file) => file.replace(/\.vue$/, ''));

for (const fixture of fixtures) {
	for (const theme of ['light', 'dark'] as const) {
		test(`${fixture} (${theme})`, async ({ page }) => {
			await page.clock.setFixedTime(FIXED_TIME);
			await page.emulateMedia({ colorScheme: theme, reducedMotion: 'reduce' });
			await page.goto(`/?fixture=${fixture}&theme=${theme}`);
			await page.locator('body[data-ready="true"]').waitFor();
			await page.evaluate(() => document.fonts.ready);
			// Let ResizeObserver callbacks and zero-delay timers (tooltips, scroll areas) settle.
			await page.waitForTimeout(300);
			await expect(page).toHaveScreenshot(`${fixture}-${theme}.png`, { fullPage: true });
		});
	}
}
