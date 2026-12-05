import type { DefaultTheme, LocaleSpecificConfig } from 'vitepress';
import { generateSidebar } from '#/internal/sidebar.js';

export const hu: LocaleSpecificConfig<DefaultTheme.Config> = {
	title: 'Bamboo',
	description: 'Rugalmas, típusbiztos komponenskönyvtár Vue 3-hoz',

	themeConfig: {
		nav: nav(),
		sidebar: {
			'/hu': {
				base: '/hu/',
				items: sidebar(),
			},
		},
		editLink: {
			pattern: 'https://github.com/mrksbnc/bamboo/edit/main/packages/bamboo-docs/src/:path',
			text: 'Az oldal szerkesztése a GitHubon',
		},
		footer: {
			message: 'Az MIT-licenc alatt jelent meg.',
			copyright: 'Copyright © 2024-present Bence Markus',
		},
		docFooter: {
			prev: 'Előző oldal',
			next: 'Következő oldal',
		},
		outline: {
			label: 'Ezen az oldalon',
		},
		lastUpdated: {
			text: 'Utoljára frissítve',
		},
		notFound: {
			title: 'AZ OLDAL NEM TALÁLHATÓ',
			quote: 'Ez az oldal nem létezik. Lehet, hogy áthelyezték vagy átnevezték.',
			link: '/hu/',
			linkLabel: 'Ugrás a kezdőlapra',
			linkText: 'Ugrás a kezdőlapra',
		},
		langMenuLabel: 'Nyelv módosítása',
		returnToTopLabel: 'Vissza az oldal tetejére',
		sidebarMenuLabel: 'Menü',
		skipToContentLabel: 'Ugrás a tartalomra',
		darkModeSwitchLabel: 'Megjelenés',
		lightModeSwitchTitle: 'Váltás világos módra',
		darkModeSwitchTitle: 'Váltás sötét módra',
	},
};

/** The text of the local search in Hungarian. */
export const huSearch: DefaultTheme.LocalSearchOptions['translations'] = {
	button: {
		buttonText: 'Keresés',
		buttonAriaLabel: 'Keresés',
	},
	modal: {
		displayDetails: 'Részletek megjelenítése',
		resetButtonTitle: 'Keresés törlése',
		backButtonTitle: 'Keresés bezárása',
		noResultsText: 'Nincs találat erre:',
		footer: {
			selectText: 'Kiválasztás',
			selectKeyAriaLabel: 'Enter',
			navigateText: 'Navigálás',
			navigateUpKeyAriaLabel: 'Felfelé nyíl',
			navigateDownKeyAriaLabel: 'Lefelé nyíl',
			closeText: 'Bezárás',
			closeKeyAriaLabel: 'Escape',
		},
	},
};

function nav(): DefaultTheme.NavItem[] {
	return [
		{
			text: 'Útmutató',
			link: '/hu/guide/getting-started',
			activeMatch: '/hu/guide/',
		},
		{
			text: 'Komponensek',
			link: '/hu/components/index',
			activeMatch: '/hu/components/',
		},
		{
			text: 'Források',
			link: '/hu/resources/index',
			activeMatch: '/hu/resources/',
		},
	];
}

function sidebar(): DefaultTheme.SidebarItem[] {
	return generateSidebar({
		locale: 'hu',
		srcDir: 'src',
		collapsed: false,
		useFrontmatterTitle: true,
		sortBy: 'order',
		sortOrder: 'asc',
		sectionSort: {
			'/guide': { sortBy: 'order', sortOrder: 'asc' },
			'/components': { sortBy: 'order', sortOrder: 'asc' },
			'/resources': { sortBy: 'order', sortOrder: 'asc' },
		},
	});
}
