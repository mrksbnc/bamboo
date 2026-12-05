import { useData, withBase } from 'vitepress';
import { computed, type ComputedRef } from 'vue';
import { de } from '#/theme/messages/de.js';
import { en } from '#/theme/messages/en.js';
import { hu } from '#/theme/messages/hu.js';
import type { ThemeMessages } from '#/theme/messages/types.js';

/** The theme text of each locale, keyed like the `locales` of the site config. */
const MESSAGES: Readonly<Record<string, ThemeMessages>> = {
	root: en,
	de,
	hu,
};

/**
 * Returns the theme text of the current locale, and a function that links to a page
 * of the same locale. The English pages live in `/en/`, under the `root` locale.
 */
export function useLocale(): {
	messages: ComputedRef<ThemeMessages>;
	localePath: (path: string) => string;
} {
	const { localeIndex } = useData();
	const messages = computed(() => MESSAGES[localeIndex.value] ?? en);

	function localePath(path: string): string {
		const folder = localeIndex.value === 'root' ? 'en' : localeIndex.value;
		return withBase(`/${folder}/${path.replace(/^\//, '')}`);
	}

	return { messages, localePath };
}
