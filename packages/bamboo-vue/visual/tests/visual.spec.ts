import { readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { expect, test, type Page } from '@playwright/test';

/** Every fixture sees the same "today", so calendars render the same month. */
const FIXED_TIME = new Date('2026-03-18T10:00:00Z');

const fixtures = readdirSync(fileURLToPath(new URL('../fixtures', import.meta.url)))
	.filter((file) => file.endsWith('.vue'))
	.map((file) => file.replace(/\.vue$/, ''));

/** Fixtures whose layout follows the text direction, which also render right to left. */
const rtlFixtures = [
	'alert--container',
	'breadcrumb',
	'calendar',
	'carousel',
	'context-menu--parts',
	'date-range-picker--open',
	'dialog--open',
	'menubar--open',
	'pagination',
	'popover--right',
	'popover--top-start',
	'progress',
	'select',
	'slider',
	'switch',
	'table',
	'toast--viewport',
	'toggle-group',
	'tooltip--open',
];

async function capture(page: Page, fixture: string, theme: 'light' | 'dark', dir: 'ltr' | 'rtl') {
	await page.clock.setFixedTime(FIXED_TIME);
	await page.emulateMedia({ colorScheme: theme, reducedMotion: 'reduce' });
	await page.goto(`/?fixture=${fixture}&theme=${theme}&dir=${dir}`);
	await page.locator('body[data-ready="true"]').waitFor();
	await page.evaluate(() => document.fonts.ready);
	// Let ResizeObserver callbacks and zero-delay timers (tooltips, scroll areas) settle.
	await page.waitForTimeout(300);
	const suffix = dir === 'rtl' ? 'rtl' : theme;
	await expect(page).toHaveScreenshot(`${fixture}-${suffix}.png`, { fullPage: true });
}

for (const fixture of fixtures) {
	for (const theme of ['light', 'dark'] as const) {
		test(`${fixture} (${theme})`, ({ page }) => capture(page, fixture, theme, 'ltr'));
	}
}

for (const fixture of rtlFixtures) {
	test(`${fixture} (rtl)`, ({ page }) => capture(page, fixture, 'light', 'rtl'));
}
