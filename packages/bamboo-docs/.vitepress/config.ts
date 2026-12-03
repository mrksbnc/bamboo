import { readFileSync } from 'node:fs';
import { defineConfig } from 'vitepress';
import { groupIconMdPlugin, groupIconVitePlugin } from 'vitepress-plugin-group-icons';
/**
 * Import locale-specific configs
 */
import { en } from './locales/en.js';
/**
 * https://vitepress.dev/reference/site-config
 */
const base = process.env['VP_BASE'] || '/';

/** Lets demo markup use the `bo-*` token utilities with the in-browser Tailwind build. */
const bambooTheme = readFileSync(
	new URL('../../bamboo-vue/src/theme.css', import.meta.url),
	'utf8',
).replace(/\/\*[\s\S]*?\*\//, '');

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
	head: [
		['script', { src: 'https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4' }],
		[
			'style',
			{ type: 'text/tailwindcss' },
			`@custom-variant dark (&:where(.dark, .dark *));\n${bambooTheme}`,
		],
		['link', { rel: 'icon', type: 'image/png', href: assetPath('favicon.png') }],
	],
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
		},
	},
	locales: {
		root: {
			label: 'English',
			lang: 'en-US',
			...en,
		},
	},
	vite: {
		plugins: [groupIconVitePlugin()],
	},
});
