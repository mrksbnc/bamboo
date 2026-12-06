import { HTMLAttributes } from 'vue';
import { BoLoaderSize, BoLoaderTextPosition, BoLoaderVariant } from '#/definitions/bo-loader.js';
import { BoFontSize, BoTextVariant } from '#/definitions/bo-text.js';
import { ComponentManifest } from '#/manifests/types.js';

export interface BoLoadingPulseProps {
	/** The id of the loader element. */
	id?: HTMLAttributes['id'];
	/** The `data-testid` of the loader element. */
	dataTestId?: string;
	/**
	 * The size of the dots. The text next to it grows with it.
	 * @default 'default'
	 */
	size?: BoLoaderSize;
	/**
	 * The color of the dots. The text keeps the foreground color, except with `white` and
	 * `current`, where it takes the same color as the dots.
	 * @default 'primary'
	 */
	variant?: BoLoaderVariant;
	/** A visible text next to the dots, for example `Loading`. */
	loaderText?: string;
	/**
	 * Where the text sits relative to the dots.
	 * @default 'after'
	 */
	textPosition?: BoLoaderTextPosition;
	/** A CSS color for the dots, which replaces the color of `variant`. The text keeps its color. */
	customColor?: string;
	/**
	 * The ARIA role of the loader element.
	 * @default 'status'
	 */
	role?: HTMLAttributes['role'];
	/**
	 * How a screen reader announces changes to the loader. Without it, the `status` role makes the
	 * region `polite`: the screen reader waits until the user is idle.
	 */
	ariaLive?: HTMLAttributes['aria-live'];
	/**
	 * The accessible name of the loader.
	 * @default 'Loading'
	 */
	ariaLabel?: HTMLAttributes['aria-label'];
	/** Marks the region as busy while the loader is shown. */
	ariaBusy?: HTMLAttributes['aria-busy'];
}

type BoLoadingPulseSizeStyleMap = Record<BoLoaderSize, string>;
type BoLoadingPulseTextPositionStyleMap = Record<BoLoaderTextPosition, string>;
type BoLoadingPulseVariantStyleMap = Record<BoLoaderVariant, string>;

type BoLoadingPulseManifestDefaults = Pick<
	BoLoadingPulseProps,
	'size' | 'variant' | 'textPosition' | 'role'
>;

export interface BoLoadingPulseStyleManifest {
	base: string;
	container: string;
	text: string;
	dot: string;
	/** Sets the font size the dots use to line up with the text, for each size of the loader. */
	dots: Record<BoLoaderSize, string>;
	size: BoLoadingPulseSizeStyleMap;
	/**
	 * The color of the dots for each variant. It goes on the dots, not on the loader element, so
	 * that a custom color of `currentColor` takes the color around the loader.
	 */
	variant: BoLoadingPulseVariantStyleMap;
	textPosition: BoLoadingPulseTextPositionStyleMap;
	/** The font size of the text for each size of the loader. */
	labelFontSize: Record<BoLoaderSize, BoFontSize>;
	/** The color of the text for each variant of the loader. */
	labelVariant: Record<BoLoaderVariant, BoTextVariant>;
	/** Animation keyframes for the pulse loader */
	animation: [string, string, string];
}

export type LoadingPulseManifest = ComponentManifest<
	BoLoadingPulseStyleManifest,
	BoLoadingPulseManifestDefaults
>;
