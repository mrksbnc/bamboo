import type { NumberFieldManifest } from '../definitions/bo-number-field.js';

export const NUMBER_FIELD_MANIFEST = {
	meta: { name: 'Number Field', version: '1.0.0' },
	styles: {
		base: 'bo-number-field',
		label: 'bo-number-field__label',
		container: {
			base: 'bo-number-field__container',
			invalid: 'bo-number-field__container--invalid',
			disabled: 'bo-number-field__container--disabled',
		},
		input: 'bo-number-field__input',
		button: 'bo-number-field__button',
		buttons: {
			container: 'bo-number-field__buttons',
			decrement: 'bo-number-field__button--decrement',
			increment: 'bo-number-field__button--increment',
		},
		helpers: {
			container: 'bo-number-field__helpers',
			description: 'bo-number-field__description',
			error: 'bo-number-field__error',
			hint: 'bo-number-field__hint',
		},
	},
	defaults: { inputMode: 'decimal', role: 'spinbutton', allowExponent: false },
} as const satisfies NumberFieldManifest;
