import type { KbdManifest } from '../definitions/bo-kbd.js';

export const KBD_MANIFEST = {
	meta: { name: 'Kbd', version: '1.0.0' },
	styles: {
		base: 'bo-kbd',
		group: 'bo-kbd-group',
	},
	defaults: {},
} as const satisfies KbdManifest;
