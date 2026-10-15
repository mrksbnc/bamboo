import { TextareaManifest } from '../definitions/index.js';

export const TEXTAREA_MANIFEST = {
	meta: {
		name: 'Textarea',
		version: '1.0.0',
	},
	styles: {
		base: 'bo-textarea',

		container: {
			base: 'bo-textarea__container',
			disabled: 'bo-textarea__container--disabled',
			expand: 'bo-textarea__container--expand',
		},

		textarea: {
			base: 'bo-textarea__field',
			withPrefixIcon: 'bo-textarea__field--with-prefix',
			withSuffixIcon: 'bo-textarea__field--with-suffix',
			expand: 'bo-textarea__field--expand',
			resizable: 'bo-textarea__field--resizable',
			autoResize: 'bo-textarea__field--auto-resize',
			minHeight: 'bo-textarea__field--min-height',
		},

		state: {
			default: 'bo-textarea__container--default',
			valid: 'bo-textarea__container--valid',
			invalid: 'bo-textarea__container--invalid',
		},

		variant: {
			default: 'bo-textarea__container--variant-default',
			filled: 'bo-textarea__container--variant-filled',
		},

		icons: {
			prefix: 'bo-textarea__prefix-icon',
			suffix: 'bo-textarea__suffix-icon',
		},

		labels: {
			label: 'bo-textarea__label',
		},

		helpers: {
			container: 'bo-textarea__helpers',
			description: 'bo-textarea__description',
			error: 'bo-textarea__error',
			hint: 'bo-textarea__hint',
		},
	},
	defaults: {
		state: 'default',
		variant: 'default',
		expand: false,
		resizable: false,
		autoResize: false,
	},
} as const satisfies TextareaManifest;
