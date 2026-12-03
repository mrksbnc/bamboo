import type {
	BoTableColumn,
	BoTableRowKey,
	BoTableRowKeySource,
	BoTableSort,
} from '@workspace/bamboo-core';

export interface BoTableEntry {
	row: Record<string, unknown>;
	/** The row's index in `rows`. */
	index: number;
	key: BoTableRowKey;
}

/** Adds the index and the key to every row. */
export function toEntries(
	rows: Record<string, unknown>[],
	rowKey: BoTableRowKeySource | undefined,
): BoTableEntry[] {
	return rows.map((row, index) => {
		if (typeof rowKey === 'function') {
			return { row, index, key: rowKey(row, index) };
		}
		return { row, index, key: rowKey ? (row[rowKey] as BoTableRowKey) : index };
	});
}

function compareValues(a: unknown, b: unknown): number {
	const aEmpty = a === undefined || a === null || a === '';
	const bEmpty = b === undefined || b === null || b === '';
	if (aEmpty || bEmpty) {
		return aEmpty === bEmpty ? 0 : aEmpty ? 1 : -1;
	}
	if (typeof a === 'number' && typeof b === 'number') {
		return a - b;
	}
	if (a instanceof Date && b instanceof Date) {
		return a.getTime() - b.getTime();
	}
	return String(a).localeCompare(String(b), undefined, { numeric: true, sensitivity: 'base' });
}

/** Sorts the entries by the sorted column. Equal rows keep their order. */
export function sortEntries(
	entries: BoTableEntry[],
	columns: BoTableColumn[],
	sort: BoTableSort | null,
): BoTableEntry[] {
	const column = sort ? columns.find((item) => item.key === sort.key) : undefined;
	if (!sort || !column) {
		return entries;
	}
	const direction = sort.direction === 'desc' ? -1 : 1;
	const compare =
		column.compare ??
		((a: Record<string, unknown>, b: Record<string, unknown>) =>
			compareValues(a[column.key], b[column.key]));
	return [...entries].sort((a, b) => direction * compare(a.row, b.row) || a.index - b.index);
}
