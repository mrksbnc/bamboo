import { afterEach, describe, expect, it, vi } from 'vitest';
import { warnInDevelopment } from '#/composables/internal/warn.js';

describe('warnInDevelopment', () => {
	afterEach(() => {
		vi.restoreAllMocks();
		vi.unstubAllEnvs();
	});

	it('logs the message with the bamboo prefix', () => {
		const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
		warnInDevelopment('Something is off.');
		expect(warn).toHaveBeenCalledWith('[bamboo] Something is off.');
	});

	it('logs nothing in production', () => {
		vi.stubEnv('NODE_ENV', 'production');
		const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
		warnInDevelopment('Something is off.');
		expect(warn).not.toHaveBeenCalled();
	});
});
