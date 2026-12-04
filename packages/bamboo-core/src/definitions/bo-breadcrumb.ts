import { HTMLAttributes } from 'vue';
import { Icon } from '#/definitions/bo-icon.js';
import { ComponentManifest } from '#/manifests/types.js';

export interface BoBreadcrumbItem {
	label: string;
	href?: string;
	icon?: Icon;
}

export interface BoBreadcrumbProps {
	id?: HTMLElement['id'];
	dataTestId?: string;
	items: BoBreadcrumbItem[];
	/** Text between two items. Without it, a chevron icon separates the items. */
	separator?: string;
	/**
	 * The largest number of items to show. If there are more, the items after the first one collapse into an ellipsis
	 * button that shows them. The default shows every item. The smallest value is `2`.
	 */
	maxItems?: number;
	/**
	 * The accessible name of the ellipsis button.
	 * @default 'Show all items'
	 */
	ellipsisAriaLabel?: string;
	role?: HTMLAttributes['role'];
	ariaLabel?: HTMLAttributes['aria-label'];
}

export interface BoBreadcrumbStyleManifest {
	readonly nav: 'bo-breadcrumb';
	readonly list: 'bo-breadcrumb__list';
	readonly item: 'bo-breadcrumb__item';
	readonly link: 'bo-breadcrumb__link';
	readonly current: 'bo-breadcrumb__current';
	readonly separator: 'bo-breadcrumb__separator';
	readonly ellipsis: 'bo-breadcrumb__ellipsis';
	readonly icon: 'bo-breadcrumb__icon';
}

export type BreadcrumbManifest = ComponentManifest<
	BoBreadcrumbStyleManifest,
	{ ellipsisAriaLabel: 'Show all items' },
	'Breadcrumb'
>;
