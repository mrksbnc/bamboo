import { fileURLToPath, URL } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vite';

/** The fixture app that the visual tests render. Build it with `pnpm visual:build`. */
export default defineConfig({
	root: fileURLToPath(new URL('./', import.meta.url)),
	base: './',
	plugins: [vue(), tailwindcss()],
	resolve: {
		alias: {
			'@workspace/bamboo-core/manifests': fileURLToPath(
				new URL('../../bamboo-core/src/manifests', import.meta.url),
			),
			'@workspace/bamboo-core': fileURLToPath(
				new URL('../../bamboo-core/src/index.ts', import.meta.url),
			),
		},
	},
	build: {
		outDir: 'dist',
		emptyOutDir: true,
		// One stylesheet keeps the layer order of visual.css ahead of the component styles.
		cssCodeSplit: false,
	},
});
