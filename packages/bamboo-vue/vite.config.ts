import { cpSync, existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, relative, resolve } from 'node:path';
import { fileURLToPath, URL } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import vue from '@vitejs/plugin-vue';
import { toRelativeImports } from '@workspace/config/dts';
import { defineConfig, type Plugin } from 'vite';
import dts from 'vite-plugin-dts';
import { toComponentsCss } from './build-tools/components-css.js';

const distDir = fileURLToPath(new URL('./dist', import.meta.url));
const coreTypesSourceDir = fileURLToPath(new URL('../bamboo-core/dist', import.meta.url));
/** Core is private and bundled into the JS, so its declarations ship inside this package. */
const coreTypesDir = resolve(distDir, 'core');
const coreSpecifierPattern = /(['"])@workspace\/bamboo-core\1/g;

function toCoreTypesSpecifier(filePath: string): string {
	const specifier = relative(dirname(filePath), resolve(coreTypesDir, 'index.js')).replaceAll(
		'\\',
		'/',
	);
	return specifier.startsWith('.') ? specifier : `./${specifier}`;
}

function copyCoreTypes(): Plugin {
	return {
		name: 'bamboo:copy-core-types',
		apply: 'build',
		closeBundle() {
			if (!existsSync(coreTypesSourceDir)) {
				throw new Error('[bamboo] build @workspace/bamboo-core before @mrksbnc/bamboo-vue');
			}
			cpSync(coreTypesSourceDir, coreTypesDir, {
				recursive: true,
				filter: (source) => !/\.(js|map)$/.test(source),
			});
		},
	};
}

/** Writes the variant of the stylesheet that leaves the rest of the page alone. */
function writeComponentsCss(): Plugin {
	return {
		name: 'bamboo:components-css',
		apply: 'build',
		closeBundle() {
			const source = readFileSync(resolve(distDir, 'lib.css'), 'utf8');
			writeFileSync(resolve(distDir, 'components.css'), toComponentsCss(source));
		},
	};
}

/** Each icon is a constant of its own, so bundlers keep only the icons an app imports. */
function copyIcons(): Plugin {
	return {
		name: 'bamboo:copy-icons',
		apply: 'build',
		closeBundle() {
			const source = readFileSync(resolve(coreTypesSourceDir, 'icons.es.js'), 'utf8');
			// The source map isn't published.
			writeFileSync(
				resolve(distDir, 'icons.es.js'),
				source.replace(/\/\/# sourceMappingURL=.*\s*$/, ''),
			);
		},
	};
}

/**
 * The UMD build also runs from a script tag, where no bundler sets `process.env.NODE_ENV`, so it
 * ships without the development warnings. The ES build keeps the check for the bundler of the app.
 */
function productionEnvInUmd(): Plugin {
	return {
		name: 'bamboo:production-env-in-umd',
		apply: 'build',
		renderChunk(code, _chunk, outputOptions) {
			if (outputOptions.format !== 'umd') {
				return null;
			}
			return code.replaceAll('process.env.NODE_ENV', '"production"');
		},
	};
}

/** Apps that use Tailwind CSS import this file to get the `bo-*` theme utilities. */
function copyThemeCss(): Plugin {
	return {
		name: 'bamboo:copy-theme-css',
		apply: 'build',
		closeBundle() {
			cpSync(
				fileURLToPath(new URL('./src/theme.css', import.meta.url)),
				resolve(distDir, 'theme.css'),
			);
		},
	};
}

// https://vite.dev/config/
export default defineConfig({
	appType: 'custom',
	plugins: [
		vue(),
		tailwindcss(),
		dts({
			exclude: ['**/*.test.ts'],
			tsconfigPath: './tsconfig.app.json',
			beforeWriteFile: (filePath, content) => ({
				filePath,
				content: toRelativeImports(
					filePath,
					content.replace(
						coreSpecifierPattern,
						(_match, quote: string) => `${quote}${toCoreTypesSpecifier(filePath)}${quote}`,
					),
					distDir,
				),
			}),
		}),
		productionEnvInUmd(),
		copyCoreTypes(),
		copyThemeCss(),
		copyIcons(),
		writeComponentsCss(),
	],
	build: {
		minify: true,
		cssMinify: true,
		emptyOutDir: true,
		reportCompressedSize: true,
		lib: {
			name: 'bamboo',
			cssFileName: 'lib',
			fileName: (format) => `index.${format === 'es' ? 'es.js' : 'umd.cjs'}`,
			entry: fileURLToPath(new URL('./src/index.ts', import.meta.url)),
			formats: ['es', 'umd'],
		},
		rollupOptions: {
			external: ['vue'],
			output: {
				exports: 'named',
				globals: {
					vue: 'Vue',
				},
				// Preserve modules for better tree-shaking
				preserveModules: false,
				// Optimize chunk size
				chunkFileNames: '[name]-[hash].js',
			},
		},
	},
});
