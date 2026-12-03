import { HTMLAttributes } from 'vue';
import { ComponentManifest } from '../manifests/types.js';

export type BoCheckboxSize = 'sm' | 'default' | 'lg';

export interface BoCheckboxProps {
	/** The id of the native input. If you don't set it, Bamboo generates one. */
	id?: string;
	/** The test id of the native input. If you don't set it, Bamboo generates one. */
	dataTestId?: string;
	/**
	 * The checked state. Bind it with `v-model`.
	 * @default false
	 */
	modelValue?: boolean;
	/** If `true`, the checkbox can't be focused or changed. */
	disabled?: boolean;
	/** The name that the checkbox submits with its form. */
	name?: HTMLInputElement['name'];
	/** The value that the checkbox submits with its form when it's checked. */
	value?: HTMLInputElement['value'];
	/**
	 * If `true`, the checkbox shows the mixed state. A click clears it and emits
	 * `update:indeterminate`, so you can bind it with `v-model:indeterminate`.
	 * @default false
	 */
	indeterminate?: boolean;
	/** The visible label text. */
	label?: string;
	/**
	 * The size of the box.
	 * @default 'default'
	 */
	size?: BoCheckboxSize;
	/** If `true`, the checkbox is required and the label shows a required marker. */
	required?: boolean;
	/** The helper text below the checkbox. It's hidden while `error` is set. */
	hint?: string;
	/** The error text below the checkbox. If it's set, the checkbox is marked as invalid. */
	error?: string;
	/** The ARIA role of the native input. */
	role?: HTMLAttributes['role'];
	/** The accessible name of the checkbox. Use it when there's no visible label. */
	ariaLabel?: HTMLAttributes['aria-label'];
	/** The ids of extra elements that describe the checkbox. */
	ariaDescribedBy?: HTMLAttributes['aria-describedby'];
	/**
	 * Marks the checkbox invalid without an error message, for example when a
	 * `bo-field` shows the message.
	 */
	ariaInvalid?: HTMLAttributes['aria-invalid'];
}

type BoCheckboxManifestDefaults = Pick<BoCheckboxProps, 'size'>;

type BoCheckboxSizeStyleMap = Record<BoCheckboxSize, string>;

interface BoCheckboxStyleManifest {
	base: string;
	container: string;
	input: string;
	box: BoCheckboxSizeStyleMap;
	icon: BoCheckboxSizeStyleMap;
	labelGroup: string;
	label: string;
	required: string;
	helpers: {
		container: string;
		error: string;
		hint: string;
	};
}

export type CheckboxManifest = ComponentManifest<
	BoCheckboxStyleManifest,
	BoCheckboxManifestDefaults
>;
