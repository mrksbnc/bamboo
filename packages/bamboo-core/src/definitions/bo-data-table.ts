import type { BoButtonKind, BoButtonSize, BoButtonVariant } from '#/definitions/bo-button.js';
import type { BoTableColumn, BoTableProps } from '#/definitions/bo-table.js';
import type { ComponentManifest, ManifestDefaults } from '#/manifests/types.js';

export interface BoDataTableColumn extends BoTableColumn {
	/**
	 * If `false`, the column can't be hidden from the columns menu.
	 * @default true
	 */
	hideable?: boolean;
	/**
	 * If `false`, the search ignores the column.
	 * @default true
	 */
	searchable?: boolean;
}

/** The texts of the data table. The defaults are in English. */
export interface BoDataTableLabels {
	/** The placeholder and the accessible name of the search field. */
	search?: string;
	/** The text of the button that opens the columns menu. */
	columns?: string;
	/** The text of the button that goes to the previous page. */
	previous?: string;
	/** The text of the button that goes to the next page. */
	next?: string;
	/** Returns the text that shows the current page. */
	page?: (page: number, pageCount: number) => string;
	/** Returns the text that shows how many rows are selected. */
	selection?: (selected: number, total: number) => string;
}

export interface BoDataTableProps extends Pick<
	BoTableProps,
	| 'id'
	| 'dataTestId'
	| 'rows'
	| 'caption'
	| 'footer'
	| 'striped'
	| 'bordered'
	| 'loading'
	| 'selectable'
	| 'rowKey'
	| 'selected'
	| 'sort'
	| 'ariaLabel'
	| 'actions'
	| 'actionsLabel'
> {
	/** The columns, in display order. */
	columns: BoDataTableColumn[];
	/**
	 * If `true`, the data table shows a search field.
	 * @default true
	 */
	searchable?: boolean;
	/** The search text. Bind it with `v-model:search`. */
	search?: string;
	/**
	 * Decides if a row matches the search text. By default, the searchable columns must contain
	 * every word of the search text.
	 */
	filter?: (row: Record<string, unknown>, search: string) => boolean;
	/**
	 * If `true`, the data table shows a menu that hides and shows columns.
	 * @default true
	 */
	columnToggle?: boolean;
	/** The keys of the hidden columns. Bind it with `v-model:hidden-columns`. */
	hiddenColumns?: string[];
	/**
	 * The number of rows on a page. `0` shows all rows on one page.
	 * @default 10
	 */
	pageSize?: number;
	/** The current page, starting at 1. Bind it with `v-model:page`. */
	page?: number;
	/**
	 * If `true`, `rows` holds only the rows of the current page, and you search, sort and
	 * paginate the data yourself, for example on a server. Set `total` as well.
	 * @default false
	 */
	manual?: boolean;
	/** The number of rows on all pages. It's only used with `manual`. */
	total?: number;
	/** The texts of the data table. */
	labels?: BoDataTableLabels;
}

export interface BoDataTableStyleManifest {
	readonly base: 'bo-data-table';
	/** The row above the table. */
	readonly toolbar: 'bo-data-table__toolbar';
	readonly search: 'bo-data-table__search';
	/** The columns menu. */
	readonly columns: 'bo-data-table__columns';
	/** The row below the table. */
	readonly footer: 'bo-data-table__footer';
	readonly status: 'bo-data-table__status';
	readonly page: 'bo-data-table__page';
}

type BoDataTableManifestDefaults = ManifestDefaults<
	BoDataTableProps,
	'searchable' | 'columnToggle' | 'pageSize' | 'manual'
> & {
	readonly labels: Readonly<Required<BoDataTableLabels>>;
	/** The kind, variant and size of the page buttons. */
	readonly buttonKind: BoButtonKind;
	readonly buttonVariant: BoButtonVariant;
	readonly buttonSize: BoButtonSize;
};

export type DataTableManifest = ComponentManifest<
	BoDataTableStyleManifest,
	BoDataTableManifestDefaults,
	'DataTable'
>;
