import type { DropdownManifest } from '../definitions/bo-dropdown.js';
export const DROPDOWN_MANIFEST = {
	meta: { name: 'Dropdown', version: '1.0.0' },
	styles: {
		base: 'bo-dropdown',
		trigger: 'bo-dropdown__trigger',
		content: 'bo-dropdown__content',
		item: 'bo-dropdown__item',
		itemDestructive: 'bo-dropdown__item--destructive',
		itemInset: 'bo-dropdown__item--inset',
		itemIndicator: 'bo-dropdown__item-indicator',
		itemRadio: 'bo-dropdown__item-radio',
		itemShortcut: 'bo-dropdown__item-shortcut',
		label: 'bo-dropdown__label',
		labelInset: 'bo-dropdown__label--inset',
		sub: 'bo-dropdown__sub',
		subTrigger: 'bo-dropdown__sub-trigger',
		subTriggerIcon: 'bo-dropdown__sub-trigger-icon',
		subContent: 'bo-dropdown__sub-content',
		separator: 'bo-dropdown__separator',
	},
	defaults: {},
} as const satisfies DropdownManifest;
