import type { ItemManifest } from '../definitions/bo-item.js';

export const ITEM_MANIFEST = {
	meta: { name: 'Item', version: '1.0.0' },
	styles: {
		base: 'bo-item',
		variant: {
			default: 'bo-item--default',
			outline: 'bo-item--outline',
			muted: 'bo-item--muted',
		},
		size: {
			default: 'bo-item--size-default',
			sm: 'bo-item--size-sm',
		},
		header: 'bo-item__header',
		media: 'bo-item__media',
		mediaVariant: {
			default: 'bo-item__media--default',
			icon: 'bo-item__media--icon',
			image: 'bo-item__media--image',
		},
		content: 'bo-item__content',
		title: 'bo-item__title',
		link: 'bo-item__link',
		description: 'bo-item__description',
		actions: 'bo-item__actions',
		footer: 'bo-item__footer',
		group: 'bo-item-group',
	},
	defaults: {
		variant: 'default',
		size: 'default',
		mediaVariant: 'default',
	},
} as const satisfies ItemManifest;
