import type { NativeSelectManifest } from '../definitions/bo-native-select.js';

export const NATIVE_SELECT_MANIFEST = {
	meta: { name: 'Native Select', version: '1.0.0' },
	styles: {
		base: 'bo-native-select',
		fullWidth: 'bo-native-select--full-width',
		label: 'bo-native-select__label',
		wrapper: {
			base: 'bo-native-select__wrapper',
			disabled: 'bo-native-select__wrapper--disabled',
		},
		select: {
			base: 'bo-native-select__field',
			placeholder: 'bo-native-select__field--placeholder',
		},
		size: {
			sm: 'bo-native-select__field--sm',
			default: 'bo-native-select__field--default',
		},
		option: 'bo-native-select__option',
		icon: 'bo-native-select__icon',
		helpers: {
			container: 'bo-native-select__helpers',
			description: 'bo-native-select__description',
			error: 'bo-native-select__error',
			hint: 'bo-native-select__hint',
		},
	},
	defaults: { size: 'default', required: false, disabled: false, fullWidth: false },
} as const satisfies NativeSelectManifest;
