import { HTMLAttributes } from 'vue';
import { ComponentManifest } from '#/manifests/types.js';

export type BoSelectSize = 'sm' | 'default' | 'lg';

/** One entry of the `options` prop of `BoSelect`, and the props of `BoSelectOption`. */
export interface BoSelectOptionItem {
	/** The value that the select's model takes when you choose this option. */
	value: string | number;
	/** The visible text of the option. The trigger shows it while the option is selected. */
	label: string;
	/** The supporting text below the label. */
	description?: string;
	/** If `true`, the option can't be highlighted or chosen. */
	disabled?: boolean;
}

export interface BoSelectProps {
	/** The id of the trigger, so that a `label` can point at it. If you don't set it, Bamboo generates one. */
	id?: HTMLElement['id'];
	/** The test id of the root element. If you don't set it, Bamboo generates one. */
	dataTestId?: string;
	/** The selected value. Bind it with `v-model`. */
	modelValue?: string | number;
	/**
	 * If `true`, the list of options is open. Bind it with `v-model:open` to open or close the
	 * list from the parent.
	 * @default false
	 */
	open?: boolean;
	/**
	 * The options to choose from. If you don't set it, the select renders the
	 * `BoSelectOption` components in its default slot.
	 */
	options?: BoSelectOptionItem[];
	/**
	 * The text that the trigger shows while nothing is selected.
	 * @default 'Select an option'
	 */
	placeholder?: string;
	/** The visible label above the trigger. */
	label?: string;
	/** The supporting text between the label and the trigger. */
	description?: string;
	/** The error text below the trigger. If it's set, the select is marked as invalid. */
	error?: string;
	/** The helper text below the trigger. It's hidden while `error` is set. */
	hint?: string;
	/** If `true`, the select is required and the label shows a required marker. */
	required?: boolean;
	/** If `true`, the select can't be focused or opened. */
	disabled?: boolean;
	/** The name of the hidden input that submits the selected value with its form. */
	name?: string;
	/**
	 * The height of the trigger: `sm` is 2rem, `default` is 2.25rem and `lg` is 2.5rem.
	 * @default 'default'
	 */
	size?: BoSelectSize;
	/** If `true`, the trigger fills the width of its container. */
	fullWidth?: boolean;
	/**
	 * The ARIA role of the trigger.
	 * @default 'combobox'
	 */
	role?: HTMLAttributes['role'];
	/** The accessible name of the select. Use it when there's no visible label. */
	ariaLabel?: HTMLAttributes['aria-label'];
	/** The ids of the elements that label the select. */
	ariaLabelledBy?: HTMLAttributes['aria-labelledby'];
	/** The ids of extra elements that describe the select. */
	ariaDescribedBy?: HTMLAttributes['aria-describedby'];
	/**
	 * Marks the select invalid without an error message, for example when a
	 * `bo-field` shows the message.
	 */
	ariaInvalid?: HTMLAttributes['aria-invalid'];
}

type BoSelectManifestDefaults = Pick<BoSelectProps, 'size' | 'role' | 'placeholder'>;

export interface BoSelectStyleManifest {
	base: string;
	width: { default: string; full: string };
	labels: { container: string; label: string; required: string; description: string };
	control: string;
	trigger: string;
	triggerSize: Record<BoSelectSize, string>;
	triggerContent: string;
	value: string;
	placeholder: string;
	sizer: string;
	icon: string;
	menu: string;
	option: string;
	optionText: string;
	optionLabel: string;
	optionDescription: string;
	optionIndicator: string;
	empty: string;
	helpers: { container: string; error: string; hint: string };
}

export type SelectManifest = ComponentManifest<BoSelectStyleManifest, BoSelectManifestDefaults>;
