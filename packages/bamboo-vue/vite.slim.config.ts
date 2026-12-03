import { fileURLToPath, URL } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import vue from '@vitejs/plugin-vue';
import { defineConfig, type Plugin } from 'vite';

/** Replaces the registry with every icon by the icons that the components render. */
function useBuiltInIcons(): Plugin {
	return {
		name: 'bamboo:built-in-icons',
		enforce: 'pre',
		resolveId(source) {
			if (!source.endsWith('/icon-source.js')) return null;
			return fileURLToPath(
				new URL('./src/components/bo-icon/icon-source.slim.ts', import.meta.url),
			);
		},
	};
}

/** The main build writes `lib.css`, which serves both entries. */
function dropCss(): Plugin {
	return {
		name: 'bamboo:drop-css',
		generateBundle: {
			order: 'post',
			handler(_options, bundle) {
				for (const fileName of Object.keys(bundle)) {
					if (fileName.endsWith('.css')) delete bundle[fileName];
				}
			},
		},
	};
}

/** Builds the `slim` entry next to the output of `vite.config.ts`. */
export default defineConfig({
	appType: 'custom',
	plugins: [useBuiltInIcons(), vue(), tailwindcss(), dropCss()],
	build: {
		minify: true,
		cssMinify: true,
		emptyOutDir: false,
		lib: {
			cssFileName: 'lib',
			fileName: () => 'slim.es.js',
			entry: fileURLToPath(new URL('./src/slim.ts', import.meta.url)),
			formats: ['es'],
		},
		rollupOptions: {
			external: ['vue', '@vueuse/core'],
		},
	},
});
