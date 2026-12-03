import type { ComboboxManifest } from '../definitions/bo-combobox.js';

export const COMBOBOX_MANIFEST = {
	meta: { name: 'Combobox', version: '1.0.0' },
	styles: {
		base: 'bo-combobox',
		fullWidth: 'bo-combobox--full-width',
		trigger: 'bo-combobox__trigger',
		size: {
			sm: 'bo-combobox__trigger--sm',
			default: 'bo-combobox__trigger--default',
			lg: 'bo-combobox__trigger--lg',
		},
		triggerText: 'bo-combobox__trigger-text',
		placeholder: 'bo-combobox__placeholder',
		icon: 'bo-combobox__icon',
		panel: 'bo-combobox__panel',
		optionText: 'bo-combobox__option-text',
		optionDescription: 'bo-combobox__option-description',
		optionIndicator: 'bo-combobox__option-indicator',
	},
	defaults: {
		multiple: false,
		clearable: false,
		shouldFilter: true,
		placeholder: 'Select an option',
		searchPlaceholder: 'Search',
		emptyText: 'No results found.',
		size: 'default',
	},
} as const satisfies ComboboxManifest;
