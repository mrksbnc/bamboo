import type { HTMLAttributes } from 'vue';
import type { ComponentManifest, ManifestDefaults } from '../manifests/types.js';

export type BoInputGroupAddonAlign = 'inline-start' | 'inline-end' | 'block-start' | 'block-end';

export interface BoInputGroupProps {
	/** The id of the group. The default is a generated id. */
	id?: HTMLElement['id'];
	/** The `data-testid` of the group. The default is a generated id. */
	dataTestId?: string;
	/** The accessible name of the group. */
	ariaLabel?: HTMLAttributes['aria-label'];
	/** The id of the element that labels the group. */
	ariaLabelledBy?: HTMLAttributes['aria-labelledby'];
}

export interface BoInputGroupAddonProps {
	/** The id of the addon. The default is a generated id. */
	id?: HTMLElement['id'];
	/** The `data-testid` of the addon. The default is a generated id. */
	dataTestId?: string;
	/**
	 * Where the addon is. `inline-start` and `inline-end` put it before or after the control, and
	 * `block-start` and `block-end` above or below it.
	 * @default 'inline-start'
	 */
	align?: BoInputGroupAddonAlign;
}

type BoInputGroupManifestDefaults = ManifestDefaults<BoInputGroupAddonProps, 'align'>;

export interface BoInputGroupStyleManifest {
	readonly base: 'bo-input-group';
	readonly addon: 'bo-input-group__addon';
	readonly align: Readonly<Record<BoInputGroupAddonAlign, `bo-input-group__addon--${string}`>>;
}

export type InputGroupManifest = ComponentManifest<
	BoInputGroupStyleManifest,
	BoInputGroupManifestDefaults,
	'InputGroup'
>;
