/** A section of the docs that the landing page links to. */
export interface LandingSection {
	title: string;
	description: string;
	/** The path of the page inside the language folder, such as `guide/accessibility`. */
	link: string;
	linkText: string;
}

/** The text of the theme components in one language. */
export interface ThemeMessages {
	example: {
		copy: string;
		copied: string;
		copyLabel: string;
		copiedLabel: string;
		viewCode: string;
		hideCode: string;
		codeLabel: string;
	};
	landing: {
		eyebrow: string;
		title: [string, string];
		lead: string;
		getStarted: string;
		viewOnGitHub: string;
		/** A note under the install commands, with a link to the getting started page. */
		installNote?: { text: string; linkText: string };
		exampleTitle: string;
		exampleDescription: string;
		themingTitle: string;
		themingDescription: string;
		sectionsLabel: string;
		sections: LandingSection[];
		license: string;
	};
}
