import type { HTMLAttributes } from 'vue';
import type { ComponentManifest, ManifestDefaults } from '../manifests/types.js';

export type BoFieldOrientation = 'vertical' | 'horizontal' | 'responsive';

export type BoFieldControlPosition = 'start' | 'end';

export type BoFieldLegendVariant = 'legend' | 'label';

export interface BoFieldProps {
	/** The id of the field. The control id passed to the slot is `<id>-control`. */
	id?: HTMLElement['id'];
	/** The `data-testid` of the field. The default is a generated id. */
	dataTestId?: string;
	/** The visible label, associated with the control through `for`. */
	label?: string;
	/** The supporting text. */
	description?: string;
	/**
	 * The error message, or a list of messages. If it isn't empty, the label turns destructive and
	 * the slot receives `ariaInvalid: 'true'`.
	 */
	error?: string | string[];
	/**
	 * If `true`, the label shows a required marker.
	 * @default false
	 */
	required?: boolean;
	/**
	 * If `true`, the label is dimmed and the slot receives `disabled: true`.
	 * @default false
	 */
	disabled?: boolean;
	/**
	 * Where the control is. `vertical` puts it below the label, `horizontal` next to it, and
	 * `responsive` next to it when the enclosing `BoFieldGroup` is at least 28rem wide.
	 * @default 'vertical'
	 */
	orientation?: BoFieldOrientation;
	/**
	 * The side of the control when it's next to the label. Use `start` for a checkbox, a radio
	 * button or a switch in front of its label.
	 * @default 'end'
	 */
	controlPosition?: BoFieldControlPosition;
}

export interface BoFieldGroupProps {
	/** The id of the element. The default is a generated id. */
	id?: HTMLElement['id'];
	/** The `data-testid` of the element. The default is a generated id. */
	dataTestId?: string;
}

export interface BoFieldSetProps {
	/** The id of the element. The default is a generated id. */
	id?: HTMLElement['id'];
	/** The `data-testid` of the element. The default is a generated id. */
	dataTestId?: string;
	/** The legend. It's the accessible name of the group. */
	legend?: string;
	/**
	 * The size of the legend. Use `label` for a small group, such as a list of checkboxes.
	 * @default 'legend'
	 */
	legendVariant?: BoFieldLegendVariant;
	/** The supporting text below the legend. */
	description?: string;
	/**
	 * If `true`, every control in the set is disabled.
	 * @default false
	 */
	disabled?: boolean;
	/** The accessible name, if the set has no legend. */
	ariaLabel?: HTMLAttributes['aria-label'];
}

export interface BoFieldSeparatorProps {
	/** The id of the element. The default is a generated id. */
	id?: HTMLElement['id'];
	/** The `data-testid` of the element. The default is a generated id. */
	dataTestId?: string;
	/** The text in the middle of the line. */
	label?: string;
}

type BoFieldManifestDefaults = ManifestDefaults<
	BoFieldProps,
	'orientation' | 'controlPosition' | 'required' | 'disabled'
> &
	ManifestDefaults<BoFieldSetProps, 'legendVariant'>;

export interface BoFieldStyleManifest {
	readonly base: 'bo-field';
	readonly orientation: Readonly<Record<BoFieldOrientation, `bo-field--${string}`>>;
	readonly controlStart: 'bo-field--control-start';
	readonly withText: 'bo-field--with-text';
	readonly content: 'bo-field__content';
	readonly label: 'bo-field__label';
	readonly labelInvalid: 'bo-field__label--invalid';
	readonly control: 'bo-field__control';
	readonly description: 'bo-field__description';
	readonly error: 'bo-field__error';
	readonly errorList: 'bo-field__error-list';
	readonly group: 'bo-field-group';
	readonly set: 'bo-field-set';
	readonly legend: 'bo-field-set__legend';
	readonly legendVariant: Readonly<Record<BoFieldLegendVariant, `bo-field-set__legend--${string}`>>;
	readonly setDescription: 'bo-field-set__description';
	readonly separator: 'bo-field-separator';
	readonly separatorLabel: 'bo-field-separator__label';
}

export type FieldManifest = ComponentManifest<
	BoFieldStyleManifest,
	BoFieldManifestDefaults,
	'Field'
>;
