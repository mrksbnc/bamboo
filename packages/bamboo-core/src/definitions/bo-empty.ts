import { HTMLAttributes } from 'vue';
import { ComponentManifest } from '../manifests/types.js';

export type BoEmptyMediaVariant = 'default' | 'icon';

export interface BoEmptyProps {
	id?: HTMLElement['id'];
	dataTestId?: string;
	title?: string;
	description?: string;
	/**
	 * The look of the media. `icon` puts an icon on a small muted tile.
	 * @default 'default'
	 */
	mediaVariant?: BoEmptyMediaVariant;
	role?: HTMLAttributes['role'];
	ariaLabel?: HTMLAttributes['aria-label'];
}

type BoEmptyManifestDefaults = { mediaVariant: BoEmptyMediaVariant };

export interface BoEmptyStyleManifest {
	readonly base: 'bo-empty';
	readonly title: 'bo-empty__title';
	readonly description: 'bo-empty__description';
	readonly media: 'bo-empty__media';
	readonly mediaVariant: Readonly<Record<BoEmptyMediaVariant, `bo-empty__media--${string}`>>;
	readonly content: 'bo-empty__content';
	readonly action: 'bo-empty__action';
}

export type EmptyManifest = ComponentManifest<
	BoEmptyStyleManifest,
	BoEmptyManifestDefaults,
	'Empty'
>;
