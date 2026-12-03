import type { HTMLAttributes } from 'vue';
import type { ComponentManifest, ManifestDefaults } from '../manifests/types.js';

export type BoItemVariant = 'default' | 'outline' | 'muted';

export type BoItemSize = 'default' | 'sm';

export type BoItemMediaVariant = 'default' | 'icon' | 'image';

export interface BoItemProps {
	/** The id of the element. The default is a generated id. */
	id?: HTMLElement['id'];
	/** The `data-testid` of the element. The default is a generated id. */
	dataTestId?: string;
	/** The title of the item. */
	title?: string;
	/** A short description below the title. It's cut off after two lines. */
	description?: string;
	/**
	 * The address the item links to. The title becomes the link and the whole item is clickable,
	 * so `href` needs a `title`. Actions stay separately clickable.
	 */
	href?: string;
	/**
	 * The surface of the item.
	 * @default 'default'
	 */
	variant?: BoItemVariant;
	/**
	 * The density of the item.
	 * @default 'default'
	 */
	size?: BoItemSize;
	/**
	 * How the `media` slot is framed. `icon` draws a bordered square around an icon, and `image`
	 * crops an image to a rounded square.
	 * @default 'default'
	 */
	mediaVariant?: BoItemMediaVariant;
	/** The role of the element. Inside a `BoItemGroup`, the default is `listitem`. */
	role?: HTMLAttributes['role'];
	/** The accessible name of the element. */
	ariaLabel?: HTMLAttributes['aria-label'];
}

export interface BoItemGroupProps {
	/** The id of the element. The default is a generated id. */
	id?: HTMLElement['id'];
	/** The `data-testid` of the element. The default is a generated id. */
	dataTestId?: string;
	/** The accessible name of the list. */
	ariaLabel?: HTMLAttributes['aria-label'];
}

type BoItemManifestDefaults = ManifestDefaults<BoItemProps, 'variant' | 'size' | 'mediaVariant'>;

export interface BoItemStyleManifest {
	readonly base: 'bo-item';
	readonly variant: Readonly<Record<BoItemVariant, `bo-item--${string}`>>;
	readonly size: Readonly<Record<BoItemSize, `bo-item--size-${string}`>>;
	readonly header: 'bo-item__header';
	readonly media: 'bo-item__media';
	readonly mediaVariant: Readonly<Record<BoItemMediaVariant, `bo-item__media--${string}`>>;
	readonly content: 'bo-item__content';
	readonly title: 'bo-item__title';
	readonly link: 'bo-item__link';
	readonly description: 'bo-item__description';
	readonly actions: 'bo-item__actions';
	readonly footer: 'bo-item__footer';
	readonly group: 'bo-item-group';
}

export type ItemManifest = ComponentManifest<BoItemStyleManifest, BoItemManifestDefaults, 'Item'>;
