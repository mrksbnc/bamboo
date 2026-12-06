/**
 * The bundler of the app replaces `process.env.NODE_ENV` when it builds, so the package reads it
 * without the types of Node.js. The declaration is local to this module.
 */
declare const process: { readonly env: { readonly NODE_ENV?: string } };

/**
 * Logs a warning in the console while the app runs in development.
 *
 * Vite would replace `import.meta.env.DEV` with `false` when it builds the package, so the warning
 * would never ship. `process.env.NODE_ENV` stays in the package, and the bundler of the app
 * replaces it, so a production build of the app removes the warning.
 *
 * @param message - The warning, without the `[bamboo]` prefix.
 */
export function warnInDevelopment(message: string): void {
	if (process.env.NODE_ENV !== 'production') {
		console.warn(`[bamboo] ${message}`);
	}
}
