import { dirname, relative, resolve } from 'node:path';

const subpathImportPattern = /(['"])#\/([^'"]+)\1/g;

/**
 * Rewrites the `#/…` subpath imports of an emitted declaration file to relative paths.
 *
 * A package maps `#/*` to its `src` folder, which it doesn't publish. Its declaration
 * files must therefore import the declaration files next to them in `outDir`.
 *
 * @param filePath - The absolute path of the declaration file.
 * @param content - The content of the declaration file.
 * @param outDir - The absolute path of the folder that holds the declaration files.
 * @returns The content, with a relative path in place of each subpath import.
 */
export function toRelativeImports(filePath: string, content: string, outDir: string): string {
	return content.replace(subpathImportPattern, (_match, quote: string, path: string) => {
		const specifier = relative(dirname(filePath), resolve(outDir, path)).replaceAll('\\', '/');
		return `${quote}${specifier.startsWith('.') ? specifier : `./${specifier}`}${quote}`;
	});
}
