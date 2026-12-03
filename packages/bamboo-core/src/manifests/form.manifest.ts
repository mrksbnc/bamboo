import type { FormFieldManifest, FormManifest } from '../definitions/bo-form.js';

export const FORM_MANIFEST = {
	meta: { name: 'Form', version: '1.0.0' },
	styles: { base: 'bo-form' },
	defaults: { novalidate: false },
} as const satisfies FormManifest;

export const FORM_FIELD_MANIFEST = {
	meta: { name: 'Form Field', version: '1.0.0' },
	styles: {
		base: 'bo-form-field',
		label: 'bo-form-field__label',
		labelInvalid: 'bo-form-field__label--invalid',
		description: 'bo-form-field__description',
		error: 'bo-form-field__error',
		control: 'bo-form-field__control',
		controlInvalid: 'bo-form-field__control--invalid',
	},
	defaults: { required: false, disabled: false },
} as const satisfies FormFieldManifest;
