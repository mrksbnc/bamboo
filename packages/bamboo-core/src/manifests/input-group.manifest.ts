import type { InputGroupManifest } from '../definitions/bo-input-group.js';

export const INPUT_GROUP_MANIFEST = {
	meta: { name: 'InputGroup', version: '1.0.0' },
	styles: {
		base: 'bo-input-group',
		addon: 'bo-input-group__addon',
		align: {
			'inline-start': 'bo-input-group__addon--inline-start',
			'inline-end': 'bo-input-group__addon--inline-end',
			'block-start': 'bo-input-group__addon--block-start',
			'block-end': 'bo-input-group__addon--block-end',
		},
	},
	defaults: {
		align: 'inline-start',
	},
} as const satisfies InputGroupManifest;
