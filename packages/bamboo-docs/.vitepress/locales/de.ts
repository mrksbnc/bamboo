import type { DefaultTheme, LocaleSpecificConfig } from 'vitepress';
import { generateSidebar } from '#/internal/sidebar.js';

export const de: LocaleSpecificConfig<DefaultTheme.Config> = {
	title: 'Bamboo',
	description: 'Flexible und typsichere Komponentenbibliothek für Vue 3',

	themeConfig: {
		nav: nav(),
		sidebar: {
			'/de': {
				base: '/de/',
				items: sidebar(),
			},
		},
		editLink: {
			pattern: 'https://github.com/mrksbnc/bamboo/edit/main/packages/bamboo-docs/src/:path',
			text: 'Diese Seite auf GitHub bearbeiten',
		},
		footer: {
			message: 'Veröffentlicht unter der MIT-Lizenz.',
			copyright: 'Copyright © 2024-present Bence Markus',
		},
		docFooter: {
			prev: 'Vorherige Seite',
			next: 'Nächste Seite',
		},
		outline: {
			label: 'Auf dieser Seite',
		},
		lastUpdated: {
			text: 'Zuletzt aktualisiert',
		},
		notFound: {
			title: 'SEITE NICHT GEFUNDEN',
			quote: 'Diese Seite gibt es nicht. Vielleicht wurde sie verschoben oder umbenannt.',
			link: '/de/',
			linkLabel: 'Zur Startseite',
			linkText: 'Zur Startseite',
		},
		langMenuLabel: 'Sprache ändern',
		returnToTopLabel: 'Zurück nach oben',
		sidebarMenuLabel: 'Menü',
		skipToContentLabel: 'Zum Inhalt springen',
		darkModeSwitchLabel: 'Darstellung',
		lightModeSwitchTitle: 'Zum hellen Design wechseln',
		darkModeSwitchTitle: 'Zum dunklen Design wechseln',
	},
};

/** The text of the local search in German. */
export const deSearch: DefaultTheme.LocalSearchOptions['translations'] = {
	button: {
		buttonText: 'Suchen',
		buttonAriaLabel: 'Suchen',
	},
	modal: {
		displayDetails: 'Details anzeigen',
		resetButtonTitle: 'Suche zurücksetzen',
		backButtonTitle: 'Suche schließen',
		noResultsText: 'Keine Ergebnisse für',
		footer: {
			selectText: 'Auswählen',
			selectKeyAriaLabel: 'Eingabetaste',
			navigateText: 'Navigieren',
			navigateUpKeyAriaLabel: 'Pfeil nach oben',
			navigateDownKeyAriaLabel: 'Pfeil nach unten',
			closeText: 'Schließen',
			closeKeyAriaLabel: 'Escape',
		},
	},
};

function nav(): DefaultTheme.NavItem[] {
	return [
		{
			text: 'Leitfaden',
			link: '/de/guide/getting-started',
			activeMatch: '/de/guide/',
		},
		{
			text: 'Komponenten',
			link: '/de/components/index',
			activeMatch: '/de/components/',
		},
		{
			text: 'Ressourcen',
			link: '/de/resources/index',
			activeMatch: '/de/resources/',
		},
	];
}

function sidebar(): DefaultTheme.SidebarItem[] {
	return generateSidebar({
		locale: 'de',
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
