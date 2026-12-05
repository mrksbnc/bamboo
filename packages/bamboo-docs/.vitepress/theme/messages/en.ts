import type { ThemeMessages } from '#/theme/messages/types.js';

export const en: ThemeMessages = {
	example: {
		copy: 'Copy',
		copied: 'Copied',
		copyLabel: 'Copy code',
		copiedLabel: 'Code copied',
		viewCode: 'View code',
		hideCode: 'Hide code',
		codeLabel: 'Example code',
	},
	landing: {
		eyebrow: 'Vue 3 component library',
		title: ['Build interfaces.', 'Keep control.'],
		lead: 'Typed, manifest-driven components for Vue. Every color and radius comes from a token, so you can change the look without rewriting component styles.',
		getStarted: 'Get started',
		viewOnGitHub: 'View on GitHub',
		installNote: {
			text: 'Bamboo is published to GitHub Packages. Before you install,',
			linkText: 'set up the registry',
		},
		exampleTitle: 'Compose components in your template',
		exampleDescription: 'The preview is the code next to it, rendered with the published styles.',
		themingTitle: 'Change the theme with CSS variables',
		themingDescription:
			"Override a token once and every component that uses it follows. You don't need a configuration file or a build step.",
		sectionsLabel: 'Documentation sections',
		sections: [
			{
				title: 'Components',
				description:
					'Forms, overlays, navigation, feedback, and data display. Each page has live examples, code, and an API reference.',
				link: 'components/index',
				linkText: 'Browse the components',
			},
			{
				title: 'Theming',
				description:
					'Semantic tokens for color and radius, with a light and a dark value for every color.',
				link: 'guide/color-and-theming',
				linkText: 'Read the theming guide',
			},
			{
				title: 'Accessibility',
				description:
					'What the components handle for you, and what your application still has to provide.',
				link: 'guide/accessibility',
				linkText: 'Read the accessibility guide',
			},
		],
		license: 'Released under the MIT License.',
	},
};
