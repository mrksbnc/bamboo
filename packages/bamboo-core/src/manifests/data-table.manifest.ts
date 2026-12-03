import type { DataTableManifest } from '../definitions/bo-data-table.js';

export const DATA_TABLE_MANIFEST = {
	meta: { name: 'DataTable', version: '1.0.0' },
	styles: {
		base: 'bo-data-table',
		toolbar: 'bo-data-table__toolbar',
		search: 'bo-data-table__search',
		columns: 'bo-data-table__columns',
		footer: 'bo-data-table__footer',
		status: 'bo-data-table__status',
		page: 'bo-data-table__page',
	},
	defaults: {
		searchable: true,
		columnToggle: true,
		pageSize: 10,
		manual: false,
		labels: {
			search: 'Search',
			columns: 'Columns',
			previous: 'Previous',
			next: 'Next',
			page: (page: number, pageCount: number) => `Page ${page} of ${pageCount}`,
			selection: (selected: number, total: number) => `${selected} of ${total} row(s) selected.`,
		},
		buttonKind: 'outline',
		buttonVariant: 'secondary',
		buttonSize: 'sm',
	},
} as const satisfies DataTableManifest;
