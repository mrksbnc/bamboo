import { HTMLAttributes } from 'vue';
import { BoLoaderSize, BoLoaderTextPosition, BoLoaderVariant } from '#/definitions/bo-loader.js';
import { BoFontSize, BoTextVariant } from '#/definitions/bo-text.js';
import { ComponentManifest } from '#/manifests/types.js';

export interface BoLoadingSpinnerProps {
	/** The id of the loader element. */
	id?: HTMLAttributes['id'];
	/** The `data-testid` of the loader element. */
	dataTestId?: string;
	/**
	 * The size of the spinner. The text next to it grows with it.
	 * @default 'default'
	 */
	size?: BoLoaderSize;
	/**
	 * The color of the spinner. The text keeps the foreground color, except with `white` and
	 * `current`, where it takes the same color as the spinner.
	 * @default 'primary'
	 */
	variant?: BoLoaderVariant;
	/** A visible text next to the spinner, for example `Loading`. */
	loaderText?: string;
	/**
	 * Where the text sits relative to the spinner.
	 * @default 'after'
	 */
	textPosition?: BoLoaderTextPosition;
	/** A CSS color for the spinner, which replaces the color of `variant`. The text keeps its color. */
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

type BoLoadingSpinnerSizeStyleMap = Record<BoLoaderSize, string>;
type BoLoadingSpinnerTextPositionStyleMap = Record<BoLoaderTextPosition, string>;
type BoLoadingSpinnerVariantStyleMap = Record<BoLoaderVariant, string>;

type BoLoadingSpinnerManifestDefaults = Pick<
	BoLoadingSpinnerProps,
	'size' | 'variant' | 'textPosition' | 'role'
>;

export interface BoLoadingSpinnerStyleManifest {
	base: string;
	container: string;
	text: string;
	size: BoLoadingSpinnerSizeStyleMap;
	/**
	 * The color of the ring for each variant. It goes on the ring, not on the loader element, so
	 * that a custom color of `currentColor` takes the color around the loader.
	 */
	variant: BoLoadingSpinnerVariantStyleMap;
	textPosition: BoLoadingSpinnerTextPositionStyleMap;
	/** The font size of the text for each size of the loader. */
	labelFontSize: Record<BoLoaderSize, BoFontSize>;
	/** The color of the text for each variant of the loader. */
	labelVariant: Record<BoLoaderVariant, BoTextVariant>;
}

export type LoadingSpinnerManifest = ComponentManifest<
	BoLoadingSpinnerStyleManifest,
	BoLoadingSpinnerManifestDefaults
>;
