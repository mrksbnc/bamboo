import { HTMLAttributes } from 'vue';
import { ComponentManifest } from '../manifests/types.js';

export type BoSwitchOrientation = 'horizontal' | 'vertical';

export type BoSwitchSize = 'sm' | 'default';

/** The colours that `customColor` can override, per part and state. */
export interface BoSwitchCustomColors {
	/** The track colour while the switch is off. */
	background?: string;
	/** The track colour while the switch is on. If it's not set, `background` is used. */
	checkedBackground?: string;
	/** The track border colour. */
	border?: string;
	/** The thumb colour while the switch is off. */
	thumb?: string;
	/** The thumb colour while the switch is on. If it's not set, `thumb` is used. */
	checkedThumb?: string;
	/** The text colour of the control. */
	text?: string;
}

/** A colour for the checked track, or an object with colours per part and state. */
export type BoSwitchCustomColor = string | BoSwitchCustomColors;

export interface BoSwitchProps {
	/** The id of the switch button. If you don't set it, Bamboo generates one. */
	id?: HTMLElement['id'];
	/** The test id of the root element. If you don't set it, Bamboo generates one. */
	dataTestId?: string;
	/**
	 * The checked state. Bind it with `v-model`, or pass it one way with `:model-value` to
	 * control the switch from the parent.
	 */
	modelValue?: boolean;
	/**
	 * The initial state when you don't pass `modelValue`.
	 * @default false
	 */
	defaultValue?: boolean;
	/**
	 * The direction of the control and its label.
	 * @default 'horizontal'
	 */
	orientation?: BoSwitchOrientation;
	/**
	 * The size of the track and the thumb.
	 * @default 'default'
	 */
	size?: BoSwitchSize;
	/** The visible label. Clicking it toggles the switch. */
	label?: string;
	/** The supporting text below the label. */
	description?: string;
	/** If `true`, the switch can't be focused or toggled. */
	disabled?: boolean;
	/** If `true`, the switch is marked as required. */
	required?: boolean;
	/** The name attribute of the switch button. */
	name?: string;
	/** The value attribute of the switch button. */
	value?: string;
	/**
	 * The custom colour. A string replaces the checked track colour; an object sets colours per
	 * part and state.
	 */
	customColor?: BoSwitchCustomColor;
	/** The thumb colour in both states. It overrides the thumb colours of `customColor`. */
	customThumbColor?: string;
	/**
	 * The ARIA role of the button.
	 * @default 'switch'
	 */
	role?: HTMLAttributes['role'];
	/** The accessible name of the switch. Use it when there's no visible label. */
	ariaLabel?: HTMLAttributes['aria-label'];
	/** The ids of the elements that label the switch. */
	ariaLabelledBy?: HTMLAttributes['aria-labelledby'];
	/** The ids of extra elements that describe the switch. */
	ariaDescribedBy?: HTMLAttributes['aria-describedby'];
	/**
	 * Marks the switch invalid without an error message, for example when a
	 * `bo-field` shows the message.
	 */
	ariaInvalid?: HTMLAttributes['aria-invalid'];
}

type BoSwitchManifestDefaults = Pick<BoSwitchProps, 'orientation' | 'size' | 'role'>;

export interface BoSwitchStyleManifest {
	base: string;
	control: string;
	thumb: string;
	labelGroup: string;
	label: string;
	description: string;
}

export type SwitchManifest = ComponentManifest<BoSwitchStyleManifest, BoSwitchManifestDefaults>;
