import type { HTMLAttributes } from 'vue';
import type { BoCommandFilter } from '#/definitions/bo-command.js';
import type { BoSelectOptionItem, BoSelectSize } from '#/definitions/bo-select.js';
import type { ComponentManifest, ManifestDefaults } from '#/manifests/types.js';

export type BoComboboxSize = BoSelectSize;

export type BoComboboxValue = string | number;

/** One entry of the `options` prop of `BoCombobox`. */
export interface BoComboboxOption extends BoSelectOptionItem {
	/** Extra words that the search finds the option by. */
	keywords?: string[];
	/** The heading that the option is listed under. */
	group?: string;
}

export interface BoComboboxProps {
	/** The id of the trigger, so that a `label` can point at it. The default is a generated id. */
	id?: HTMLElement['id'];
	/** The `data-testid` of the root element. The default is a generated id. */
	dataTestId?: string;
	/** The selected value, or the list of selected values if `multiple` is `true`. Bind it with `v-model`. */
	modelValue?: BoComboboxValue | BoComboboxValue[];
	/**
	 * If `true`, the list is open. Bind it with `v-model:open`.
	 * @default false
	 */
	open?: boolean;
	/** The search text. Bind it with `v-model:search`. */
	search?: string;
	/** The options to choose from. */
	options: BoComboboxOption[];
	/**
	 * If `true`, you can choose more than one option and the list stays open after each choice.
	 * @default false
	 */
	multiple?: boolean;
	/**
	 * If `true`, choosing the selected option again removes the choice. A combobox with `multiple`
	 * always works this way.
	 * @default false
	 */
	clearable?: boolean;
	/** Decides which options match the search text. The default is the filter of `BoCommand`. */
	filter?: BoCommandFilter;
	/**
	 * If `false`, the combobox lists every option. Use it if your application filters the options,
	 * for example on a server.
	 * @default true
	 */
	shouldFilter?: boolean;
	/**
	 * The text that the trigger shows while nothing is selected.
	 * @default 'Select an option'
	 */
	placeholder?: string;
	/**
	 * The placeholder of the search field. It's also the accessible name of the field and the list.
	 * @default 'Search'
	 */
	searchPlaceholder?: string;
	/**
	 * The text that the list shows if no option matches.
	 * @default 'No results found.'
	 */
	emptyText?: string;
	/**
	 * The height of the trigger: `sm` is 2rem, `default` is 2.25rem and `lg` is 2.5rem.
	 * @default 'default'
	 */
	size?: BoComboboxSize;
	/**
	 * If `true`, the trigger fills the width of its container.
	 * @default false
	 */
	fullWidth?: boolean;
	/**
	 * If `true`, the combobox can't be focused or opened.
	 * @default false
	 */
	disabled?: boolean;
	/**
	 * If `true`, the trigger has `aria-required`.
	 * @default false
	 */
	required?: boolean;
	/** The name of the hidden input that submits the value with its form. Each value has its own input. */
	name?: string;
	/** The accessible name of the trigger. Use it when there's no visible label. */
	ariaLabel?: HTMLAttributes['aria-label'];
	/** The ids of the elements that label the trigger. */
	ariaLabelledBy?: HTMLAttributes['aria-labelledby'];
	/** The ids of the elements that describe the trigger. */
	ariaDescribedBy?: HTMLAttributes['aria-describedby'];
	/** Marks the combobox invalid. */
	ariaInvalid?: HTMLAttributes['aria-invalid'];
}

type BoComboboxManifestDefaults = ManifestDefaults<
	BoComboboxProps,
	| 'multiple'
	| 'clearable'
	| 'shouldFilter'
	| 'placeholder'
	| 'searchPlaceholder'
	| 'emptyText'
	| 'size'
>;

export interface BoComboboxStyleManifest {
	readonly base: 'bo-combobox';
	readonly fullWidth: 'bo-combobox--full-width';
	readonly trigger: 'bo-combobox__trigger';
	readonly size: Readonly<Record<BoComboboxSize, `bo-combobox__trigger--${BoComboboxSize}`>>;
	readonly triggerText: 'bo-combobox__trigger-text';
	readonly placeholder: 'bo-combobox__placeholder';
	readonly icon: 'bo-combobox__icon';
	readonly panel: 'bo-combobox__panel';
	readonly optionText: 'bo-combobox__option-text';
	readonly optionDescription: 'bo-combobox__option-description';
	readonly optionIndicator: 'bo-combobox__option-indicator';
}

export type ComboboxManifest = ComponentManifest<
	BoComboboxStyleManifest,
	BoComboboxManifestDefaults,
	'Combobox'
>;
