import { HTMLAttributes, InputHTMLAttributes } from 'vue';
import { ComponentManifest, ManifestDefaults } from '../manifests/types.js';

export interface BoSliderProps {
	/** The id of the native range input. If you don't set it, Bamboo generates one. */
	id?: HTMLInputElement['id'];
	/** The test id of the root element. If you don't set it, Bamboo generates one. */
	dataTestId?: string;
	/**
	 * The current value. Bind it with `v-model`.
	 * @default 0
	 */
	modelValue?: number;
	/**
	 * The lowest value.
	 * @default 0
	 */
	min?: number;
	/**
	 * The highest value.
	 * @default 100
	 */
	max?: number;
	/**
	 * The amount that the value changes by with each step.
	 * @default 1
	 */
	step?: number;
	/** If `true`, the slider can't be focused or changed. */
	disabled?: boolean;
	/**
	 * The direction of the track. A vertical slider fills the height of its container and is at
	 * least 11rem tall.
	 * @default 'horizontal'
	 */
	orientation?: 'horizontal' | 'vertical';
	/** The name that the slider submits with its form. */
	name?: HTMLInputElement['name'];
	/** The accessible name of the slider. Use it when there's no visible label. */
	ariaLabel?: HTMLAttributes['aria-label'];
	/** The ids of the elements that label the slider. */
	ariaLabelledBy?: HTMLAttributes['aria-labelledby'];
	/** The ids of the elements that describe the slider. */
	ariaDescribedBy?: HTMLAttributes['aria-describedby'];
	/** The `inputmode` attribute of the native input. */
	inputMode?: InputHTMLAttributes['inputmode'];
}

type BoSliderManifestDefaults = ManifestDefaults<
	BoSliderProps,
	'min' | 'max' | 'step' | 'orientation'
>;

export interface BoSliderStyleManifest {
	readonly base: 'bo-slider';
	readonly input: 'bo-slider__input';
	readonly track: 'bo-slider__track';
	readonly range: 'bo-slider__range';
	readonly thumb: 'bo-slider__thumb';
}

export type SliderManifest = ComponentManifest<
	BoSliderStyleManifest,
	BoSliderManifestDefaults,
	'Slider'
>;
