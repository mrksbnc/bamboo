import type { FieldManifest } from '../definitions/bo-field.js';

export const FIELD_MANIFEST = {
	meta: { name: 'Field', version: '1.0.0' },
	styles: {
		base: 'bo-field',
		orientation: {
			vertical: 'bo-field--vertical',
			horizontal: 'bo-field--horizontal',
			responsive: 'bo-field--responsive',
		},
		controlStart: 'bo-field--control-start',
		withText: 'bo-field--with-text',
		content: 'bo-field__content',
		label: 'bo-field__label',
		labelInvalid: 'bo-field__label--invalid',
		control: 'bo-field__control',
		description: 'bo-field__description',
		error: 'bo-field__error',
		errorList: 'bo-field__error-list',
		group: 'bo-field-group',
		set: 'bo-field-set',
		legend: 'bo-field-set__legend',
		legendVariant: {
			legend: 'bo-field-set__legend--legend',
			label: 'bo-field-set__legend--label',
		},
		setDescription: 'bo-field-set__description',
		separator: 'bo-field-separator',
		separatorLabel: 'bo-field-separator__label',
	},
	defaults: {
		orientation: 'vertical',
		controlPosition: 'end',
		required: false,
		disabled: false,
		legendVariant: 'legend',
	},
} as const satisfies FieldManifest;
