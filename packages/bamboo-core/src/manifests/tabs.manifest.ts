import { TabsManifest } from '../definitions/index.js';

export const TABS_MANIFEST = {
	meta: { name: 'Tabs', version: '1.0.0' },
	styles: {
		base: 'bo-tabs',
		list: 'bo-tabs__list',
		listOrientation: {
			horizontal: 'bo-tabs__list--horizontal',
			vertical: 'bo-tabs__list--vertical',
		},
		listVariant: {
			default: 'bo-tabs__list--default',
			line: 'bo-tabs__list--line',
		},
		trigger: 'bo-tabs__trigger',
		triggerActive: 'bo-tabs__trigger--active',
		content: 'bo-tabs__content',
	},
	defaults: {
		orientation: 'horizontal',
		activationMode: 'automatic',
		listVariant: 'default',
	},
} as const satisfies TabsManifest;
