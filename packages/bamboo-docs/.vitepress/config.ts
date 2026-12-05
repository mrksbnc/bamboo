import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vitepress';
import { groupIconMdPlugin, groupIconVitePlugin } from 'vitepress-plugin-group-icons';
/**
 * Import locale-specific configs
 */
import { de, deSearch } from '#/locales/de.js';
import { en } from '#/locales/en.js';
import { hu, huSearch } from '#/locales/hu.js';
/**
 * https://vitepress.dev/reference/site-config
 */
const base = process.env['VP_BASE'] || '/';

const assetPath = (path: string): string =>
	`${base.replace(/\/?$/, '/')}${path.replace(/^\//, '')}`;

export default defineConfig({
	title: 'Bamboo',
	description: 'Lightweight and flexible design system for the web.',
	srcDir: './src',
	cleanUrls: true,
	metaChunk: true,
	lastUpdated: true,
	outDir: '.vitepress/dist',
	base,
	head: [['link', { rel: 'icon', type: 'image/png', href: assetPath('favicon.png') }]],
	sitemap: {
		hostname: 'https://mrksbnc.github.io/bamboo/',
	},
	markdown: {
		config(md) {
			md.use(groupIconMdPlugin);
		},
	},
	themeConfig: {
		logo: '/assets/logo.webp',
		socialLinks: [{ icon: 'github', link: 'https://github.com/mrksbnc/bamboo' }],
		search: {
			provider: 'local',
			options: {
				locales: {
					de: { translations: deSearch },
					hu: { translations: huSearch },
				},
			},
		},
	},
	locales: {
		root: {
			label: 'English',
			lang: 'en-US',
			link: '/en/',
			...en,
		},
		de: {
			label: 'Deutsch',
			lang: 'de-DE',
			link: '/de/',
			...de,
		},
		hu: {
			label: 'Magyar',
			lang: 'hu-HU',
			link: '/hu/',
			...hu,
		},
	},
	vite: {
		plugins: [tailwindcss(), groupIconVitePlugin()],
	},
});
