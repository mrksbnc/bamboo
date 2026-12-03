import { HTMLAttributes } from 'vue';
import { ComponentManifest, ManifestDefaults } from '../manifests/types.js';

export interface BoPaginationLabels {
	/** The visible text of the previous button. */
	previous?: string;
	/** The visible text of the next button. */
	next?: string;
	/** The accessible name of the previous button. */
	previousPage?: string;
	/** The accessible name of the next button. */
	nextPage?: string;
	/**
	 * Returns the accessible name of a page button.
	 *
	 * @param page - The page number, starting at 1.
	 */
	page?: (page: number) => string;
}

export interface BoPaginationProps {
	id?: HTMLElement['id'];
	dataTestId?: string;
	total: number;
	pageSize?: number;
	siblingCount?: number;
	disabled?: boolean;
	/** The texts and accessible names of the buttons. The defaults are in English. */
	labels?: BoPaginationLabels;
	role?: HTMLAttributes['role'];
	ariaLabel?: HTMLAttributes['aria-label'];
}

type BoPaginationManifestDefaults = ManifestDefaults<
	BoPaginationProps,
	'pageSize' | 'siblingCount' | 'role' | 'labels'
>;

export interface BoPaginationStyleManifest {
	readonly container: 'bo-pagination';
	readonly list: 'bo-pagination__list';
	readonly item: 'bo-pagination__item';
	readonly button: 'bo-pagination__button';
	readonly buttonActive: 'bo-pagination__button--active';
	readonly buttonPrevious: 'bo-pagination__button--previous';
	readonly buttonNext: 'bo-pagination__button--next';
	readonly label: 'bo-pagination__label';
	readonly ellipsis: 'bo-pagination__ellipsis';
}

export type PaginationManifest = ComponentManifest<
	BoPaginationStyleManifest,
	BoPaginationManifestDefaults,
	'Pagination'
>;
