import type { ThemeMessages } from '#/theme/messages/types.js';

export const de: ThemeMessages = {
	example: {
		copy: 'Kopieren',
		copied: 'Kopiert',
		copyLabel: 'Code kopieren',
		copiedLabel: 'Code kopiert',
		viewCode: 'Code anzeigen',
		hideCode: 'Code ausblenden',
		codeLabel: 'Beispielcode',
	},
	landing: {
		eyebrow: 'Komponentenbibliothek für Vue 3',
		title: ['Oberflächen bauen.', 'Kontrolle behalten.'],
		lead: 'Typisierte, manifestbasierte Komponenten für Vue. Jede Farbe und jeder Radius stammt aus einem Token. So ändern Sie das Aussehen, ohne die Styles der Komponenten neu zu schreiben.',
		getStarted: 'Erste Schritte',
		viewOnGitHub: 'Auf GitHub ansehen',
		exampleTitle: 'Komponenten im Template zusammensetzen',
		exampleDescription:
			'Die Vorschau ist der Code daneben, gerendert mit den veröffentlichten Styles.',
		themingTitle: 'Das Theme mit CSS-Variablen ändern',
		themingDescription:
			'Überschreiben Sie ein Token einmal, und jede Komponente, die es verwendet, folgt. Sie brauchen weder eine Konfigurationsdatei noch einen Build-Schritt.',
		sectionsLabel: 'Bereiche der Dokumentation',
		sections: [
			{
				title: 'Komponenten',
				description:
					'Formulare, Overlays, Navigation, Feedback und Datenanzeige. Jede Seite enthält Live-Beispiele, Code und eine API-Referenz.',
				link: 'components/index',
				linkText: 'Komponenten ansehen',
			},
			{
				title: 'Theming',
				description:
					'Semantische Tokens für Farbe und Radius, mit einem hellen und einem dunklen Wert für jede Farbe.',
				link: 'guide/color-and-theming',
				linkText: 'Leitfaden zum Theming lesen',
			},
			{
				title: 'Barrierefreiheit',
				description:
					'Was die Komponenten für Sie übernehmen und was Ihre Anwendung noch selbst bereitstellen muss.',
				link: 'guide/accessibility',
				linkText: 'Leitfaden zur Barrierefreiheit lesen',
			},
		],
		license: 'Veröffentlicht unter der MIT-Lizenz.',
	},
};
