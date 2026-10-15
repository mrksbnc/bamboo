import type { TagsInputManifest } from '../definitions/bo-tags-input.js';

export const TAGS_INPUT_MANIFEST = {
	meta: { name: 'Tags Input', version: '1.0.0' },
	styles: {
		base: 'bo-tags-input',
		label: 'bo-tags-input__label',
		container: {
			base: 'bo-tags-input__container',
			invalid: 'bo-tags-input__container--invalid',
			disabled: 'bo-tags-input__container--disabled',
		},
		tags: 'bo-tags-input__tags',
		tag: 'bo-tags-input__tag',
		tagText: 'bo-tags-input__tag-text',
		remove: 'bo-tags-input__remove',
		input: 'bo-tags-input__input',
		helpers: {
			container: 'bo-tags-input__helpers',
			description: 'bo-tags-input__description',
			error: 'bo-tags-input__error',
			hint: 'bo-tags-input__hint',
		},
	},
	defaults: { delimiters: [','], allowDuplicates: false, inputMode: 'text' },
} as const satisfies TagsInputManifest;
