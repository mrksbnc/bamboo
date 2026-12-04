import { fileURLToPath } from 'node:url';
import { toRelativeImports } from '@workspace/config/dts';
import { defineConfig } from 'vite';
import dts from 'vite-plugin-dts';

const distDir = fileURLToPath(new URL('./dist', import.meta.url));

export default defineConfig({
	plugins: [
		dts({
			insertTypesEntry: true,
			exclude: ['**/*.test.ts'],
			tsconfigPath: './tsconfig.json',
			beforeWriteFile: (filePath, content) => ({
				filePath,
				content: toRelativeImports(filePath, content, distDir),
			}),
		}),
	],
	build: {
		minify: true,
		sourcemap: true,
		lib: {
			formats: ['es'],
			name: 'bamboo-core',
			fileName: (format, entryName) => `${entryName}.${format}.js`,
			entry: {
				index: fileURLToPath(new URL('./src/index.ts', import.meta.url)),
				icons: fileURLToPath(new URL('./src/icons.ts', import.meta.url)),
			},
		},
		rollupOptions: {
			external: ['vue', 'clsx', 'tailwind-merge'],
			platform: 'neutral',
			optimization: {
				inlineConst: {
					mode: 'smart',
				},
			},
		},
	},
});
