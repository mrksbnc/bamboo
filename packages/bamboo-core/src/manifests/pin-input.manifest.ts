import type { PinInputManifest } from '../definitions/bo-pin-input.js';

export const PIN_INPUT_MANIFEST = {
	meta: { name: 'PIN Input', version: '1.0.0' },
	styles: {
		base: 'bo-pin-input',
		label: 'bo-pin-input__label',
		group: 'bo-pin-input__group',
		input: 'bo-pin-input__input',
		helpers: {
			container: 'bo-pin-input__helpers',
			description: 'bo-pin-input__description',
			error: 'bo-pin-input__error',
			hint: 'bo-pin-input__hint',
		},
	},
	defaults: { length: 6, type: 'text', inputMode: 'numeric', pattern: '[0-9]', role: 'group' },
} as const satisfies PinInputManifest;
