import { HTMLAttributes } from 'vue';
import { ComponentManifest } from '../manifests/types.js';

export type BoRadioGroupOrientation = 'horizontal' | 'vertical';

export interface BoRadioGroupProps {
	/** The id of the group. If you don't set it, Bamboo generates one. */
	id?: HTMLElement['id'];
	/** The test id of the group. If you don't set it, Bamboo generates one. */
	dataTestId?: string;
	/** The selected value. Bind it with `v-model`. */
	modelValue?: string | number;
	/**
	 * The direction of the items.
	 * @default 'vertical'
	 */
	orientation?: BoRadioGroupOrientation;
	/** If `true`, every item is disabled. */
	disabled?: boolean;
	/** If `true`, the group is marked as requiring a selection. */
	required?: boolean;
	/** The name that the radio inputs share. If you don't set it, the group id is used. */
	name?: string;
	/**
	 * The ARIA role of the group.
	 * @default 'radiogroup'
	 */
	role?: HTMLAttributes['role'];
	/** The accessible name of the group. */
	ariaLabel?: HTMLAttributes['aria-label'];
	/** The ids of the elements that label the group. */
	ariaLabelledBy?: HTMLAttributes['aria-labelledby'];
	/** The ids of the elements that describe the group. */
	ariaDescribedBy?: HTMLAttributes['aria-describedby'];
	/**
	 * Marks the group invalid without an error message, for example when a
	 * `bo-field` shows the message.
	 */
	ariaInvalid?: HTMLAttributes['aria-invalid'];
}

export interface BoRadioGroupItemProps {
	/** The id of the radio input. If you don't set it, Bamboo generates one. */
	id?: HTMLElement['id'];
	/** The test id of the radio input. If you don't set it, Bamboo generates one. */
	dataTestId?: string;
	/** The value that the group takes when you select the item. */
	value: string | number;
	/** The visible label. */
	label?: string;
	/** The supporting text below the label. It's linked to the input with `aria-describedby`. */
	description?: string;
	/** If `true`, the item can't be selected. */
	disabled?: boolean;
	/** The ARIA role of the radio input. */
	role?: HTMLAttributes['role'];
	/** The accessible name of the item. Use it when there's no visible label. */
	ariaLabel?: HTMLAttributes['aria-label'];
	/** The ids of extra elements that describe the item. */
	ariaDescribedBy?: HTMLAttributes['aria-describedby'];
}

export interface BoRadioGroupStyleManifest {
	base: string;
	orientation: Record<BoRadioGroupOrientation, string>;
}

export interface BoRadioGroupItemStyleManifest {
	base: string;
	input: string;
	indicator: string;
	dot: string;
	labelGroup: string;
	label: string;
	description: string;
}

export type RadioGroupManifest = ComponentManifest<
	BoRadioGroupStyleManifest,
	Pick<BoRadioGroupProps, 'orientation'>
>;

export type RadioGroupItemManifest = ComponentManifest<
	BoRadioGroupItemStyleManifest,
	Record<string, never>
>;
