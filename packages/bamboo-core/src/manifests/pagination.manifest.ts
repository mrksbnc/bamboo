import { PaginationManifest } from '../definitions/index.js';

export const PAGINATION_MANIFEST = {
	meta: { name: 'Pagination', version: '1.0.0' },
	styles: {
		container: 'bo-pagination',
		list: 'bo-pagination__list',
		item: 'bo-pagination__item',
		button: 'bo-pagination__button',
		buttonActive: 'bo-pagination__button--active',
		buttonPrevious: 'bo-pagination__button--previous',
		buttonNext: 'bo-pagination__button--next',
		label: 'bo-pagination__label',
		ellipsis: 'bo-pagination__ellipsis',
	},
	defaults: {
		pageSize: 10,
		siblingCount: 1,
		role: 'navigation',
		labels: {
			previous: 'Previous',
			next: 'Next',
			previousPage: 'Previous page',
			nextPage: 'Next page',
		},
	},
} as const satisfies PaginationManifest;
