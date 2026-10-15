import { DropzoneManifest } from '../definitions/index.js';

export const DROPZONE_MANIFEST = {
	meta: { name: 'Dropzone', version: '1.1.0' },
	styles: {
		base: 'bo-dropzone',
		area: 'bo-dropzone__area',
		input: 'bo-dropzone__input',
		content: 'bo-dropzone__content',
		icon: 'bo-dropzone__icon',
		label: 'bo-dropzone__label',
		required: 'bo-dropzone__required',
		description: 'bo-dropzone__description',
		fileList: 'bo-dropzone__file-list',
		file: 'bo-dropzone__file',
		fileName: 'bo-dropzone__file-name',
		remove: 'bo-dropzone__remove',
		dragging: 'bo-dropzone--dragging',
		disabled: 'bo-dropzone--disabled',
		invalid: 'bo-dropzone--invalid',
		helpers: 'bo-dropzone__helpers',
		error: 'bo-dropzone__error',
		hint: 'bo-dropzone__hint',
	},
	defaults: {
		label: 'Drop files here or click to browse',
	},
} as const satisfies DropzoneManifest;
