import type { CommandManifest } from '../definitions/bo-command.js';

export const COMMAND_MANIFEST = {
	meta: { name: 'Command', version: '1.0.0' },
	styles: {
		base: 'bo-command',
		inputWrapper: 'bo-command__input-wrapper',
		inputIcon: 'bo-command__input-icon',
		input: 'bo-command__input',
		list: 'bo-command__list',
		empty: 'bo-command__empty',
		group: 'bo-command__group',
		groupHeading: 'bo-command__group-heading',
		item: 'bo-command__item',
		separator: 'bo-command__separator',
		shortcut: 'bo-command__shortcut',
		dialog: 'bo-command-dialog',
	},
	defaults: {
		shouldFilter: true,
		loop: false,
		ariaLabel: 'Commands',
		closeOnBackdrop: true,
		closeOnEscape: true,
	},
} as const satisfies CommandManifest;
