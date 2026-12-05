<template>
	<div
		:id="id"
		ref="root"
		:data-testid="dataTestId"
		data-slot="data-table"
		:class="styles.base"
		:style="{ minHeight }"
	>
		<div v-if="hasToolbar" data-slot="data-table-toolbar" :class="styles.toolbar">
			<div v-if="searchable" :class="styles.search">
				<bo-input
					:id="`${id}-search`"
					v-model="search"
					type="search"
					full-width
					:placeholder="text.search"
					:aria-label="text.search"
				/>
			</div>
			<slot name="toolbar" :search="search" :selected="selected" />
			<bo-dropdown v-if="hasColumnMenu" :id="`${id}-columns`" :class="styles.columns">
				<template #trigger>
					{{ text.columns }}
					<bo-icon icon="chevron_down" size="sm" variant="inherit" aria-hidden="true" />
				</template>
				<bo-dropdown-checkbox-item
					v-for="column in hideableColumns"
					:key="column.key"
					:checked="!hiddenKeys.has(column.key)"
					:disabled="!hiddenKeys.has(column.key) && visibleColumns.length === 1"
					@update:checked="(checked: boolean) => toggleColumn(column.key, checked)"
				>
					{{ column.label }}
				</bo-dropdown-checkbox-item>
			</bo-dropdown>
		</div>

		<bo-table
			:id="`${id}-table`"
			v-model:selected="selected"
			v-model:sort="sort"
			outlined
			manual-sort
			:columns="visibleColumns"
			:rows="pageRows"
			:row-key="pageRowKey"
			:caption="caption"
			:footer="footer"
			:striped="striped"
			:bordered="bordered"
			:loading="loading"
			:selectable="selectable"
			:aria-label="ariaLabel"
			:actions="pageActions"
			:actions-label="actionsLabel"
		>
			<template v-for="name in tableSlots" :key="name" #[name]="slotProps">
				<slot :name="name" v-bind="toSlotProps(slotProps)" />
			</template>
		</bo-table>

		<div v-if="hasFooter" data-slot="data-table-footer" :class="styles.footer">
			<div :class="styles.status" role="status">
				<template v-if="selectable">{{ text.selection(selectedCount, rowTotal) }}</template>
			</div>
			<template v-if="pageSize > 0">
				<span :class="styles.page" aria-live="polite">{{ text.page(currentPage, pageCount) }}</span>
				<bo-button
					:kind="defaults.buttonKind"
					:variant="defaults.buttonVariant"
					:size="defaults.buttonSize"
					:disabled="loading || currentPage <= 1"
					@click="page = currentPage - 1"
				>
					{{ text.previous }}
				</bo-button>
				<bo-button
					:kind="defaults.buttonKind"
					:variant="defaults.buttonVariant"
					:size="defaults.buttonSize"
					:disabled="loading || currentPage >= pageCount"
					@click="page = currentPage + 1"
				>
					{{ text.next }}
				</bo-button>
			</template>
		</div>
	</div>
</template>

<script setup lang="ts">
import {
	DATA_TABLE_MANIFEST,
	generateComponentId,
	generateDataTestId,
	type BoDataTableColumn,
	type BoDataTableProps,
	type BoTableAction,
	type BoTableRowKey,
	type BoTableSort,
} from '@workspace/bamboo-core';
import { computed, ref, useSlots, watch } from 'vue';
import { BoButton } from '#/components/bo-button/index.js';
import { matchesSearch } from '#/components/bo-command/filter.js';
import { BoDropdown, BoDropdownCheckboxItem } from '#/components/bo-dropdown/index.js';
import { BoIcon } from '#/components/bo-icon/index.js';
import { BoInput } from '#/components/bo-input/index.js';
import { BoTable } from '#/components/bo-table/index.js';
import { sortEntries, toEntries, type BoTableEntry } from '#/components/bo-table/rows.js';

const styles = DATA_TABLE_MANIFEST.styles;
const defaults = DATA_TABLE_MANIFEST.defaults;

const props = withDefaults(defineProps<BoDataTableProps>(), {
	id: () => generateComponentId('data-table'),
	dataTestId: () => generateDataTestId('data-table'),
	searchable: () => DATA_TABLE_MANIFEST.defaults.searchable,
	columnToggle: () => DATA_TABLE_MANIFEST.defaults.columnToggle,
	pageSize: () => DATA_TABLE_MANIFEST.defaults.pageSize,
	manual: () => DATA_TABLE_MANIFEST.defaults.manual,
});

const search = defineModel<string>('search', { default: '' });
const sort = defineModel<BoTableSort | null>('sort', { default: null });
const selected = defineModel<BoTableRowKey[]>('selected', { default: () => [] });
const page = defineModel<number>('page', { default: 1 });
const hiddenColumns = defineModel<string[]>('hiddenColumns', { default: () => [] });

defineSlots<{
	/** Content between the search field and the columns menu. */
	toolbar?: (props: { search: string; selected: BoTableRowKey[] }) => unknown;
	empty?: () => unknown;
	loading?: () => unknown;
	actions?: (props: {
		actions: BoTableAction[];
		row: Record<string, unknown>;
		index: number;
	}) => unknown;
	[key: `cell-${string}`]: (props: {
		value: unknown;
		row: Record<string, unknown>;
		index: number;
	}) => unknown;
	[key: `footer-${string}`]: (props: { value: unknown }) => unknown;
}>();
const slots = useSlots();

const text = computed(() => ({ ...defaults.labels, ...props.labels }));
const tableSlots = computed(
	() => Object.keys(slots).filter((name) => name !== 'toolbar') as `cell-${string}`[],
);

const hiddenKeys = computed(() => new Set(hiddenColumns.value));
const visibleColumns = computed(() =>
	props.columns.filter((column) => !hiddenKeys.value.has(column.key)),
);
const hideableColumns = computed(() => props.columns.filter((column) => column.hideable !== false));
const hasColumnMenu = computed(() => props.columnToggle && hideableColumns.value.length > 0);
const hasToolbar = computed(() => props.searchable || hasColumnMenu.value || !!slots['toolbar']);
const hasFooter = computed(() => props.selectable || props.pageSize > 0);

const entries = computed(() => toEntries(props.rows, props.rowKey));

const matchingEntries = computed(() => {
	if (props.manual || !search.value.trim()) {
		return entries.value;
	}
	return entries.value.filter(({ row }) =>
		props.filter ? props.filter(row, search.value) : matchesSearch(rowText(row), search.value, []),
	);
});

const sortedEntries = computed(() =>
	props.manual
		? matchingEntries.value
		: sortEntries(matchingEntries.value, props.columns, sort.value),
);

const rowTotal = computed(() =>
	props.manual ? (props.total ?? props.rows.length) : matchingEntries.value.length,
);
const pageCount = computed(() =>
	props.pageSize > 0 ? Math.max(1, Math.ceil(rowTotal.value / props.pageSize)) : 1,
);
// The last page can disappear while it's open, for example if a row is removed.
const currentPage = computed(() => Math.min(Math.max(1, page.value), pageCount.value));

const pageEntries = computed<BoTableEntry[]>(() => {
	if (props.manual || props.pageSize <= 0) {
		return sortedEntries.value;
	}
	const start = (currentPage.value - 1) * props.pageSize;
	return sortedEntries.value.slice(start, start + props.pageSize);
});
const pageRows = computed(() => pageEntries.value.map((entry) => entry.row));

const selectedCount = computed(() => {
	if (props.manual) {
		return selected.value.length;
	}
	const keys = new Set(selected.value);
	return matchingEntries.value.filter((entry) => keys.has(entry.key)).length;
});

// The table knows only the rows of the page, so its row indexes are converted to indexes in `rows`.
const pageActions = computed<BoTableAction[] | undefined>(() =>
	props.actions?.map((action) => ({
		...action,
		onClick: (row, index) => action.onClick?.(row, rowIndex(index)),
	})),
);

/*
 * When the page changes, the data table keeps the height it had, and the footer stays at the bottom,
 * so the pagination buttons don't move if the new page has fewer rows. Another row count or page
 * size releases the height. The watcher runs before the DOM update, while the old page is rendered.
 */
const root = ref<HTMLElement | null>(null);
const minHeight = ref<string | undefined>();
const pagingKey = computed(() => `${rowTotal.value}:${props.pageSize}`);
watch(
	[currentPage, pagingKey],
	([, key], [, oldKey]) => {
		minHeight.value = key === oldKey && root.value ? `${root.value.offsetHeight}px` : undefined;
	},
	{ flush: 'pre' },
);

// Another search or order starts again at the first page.
watch([search, () => sort.value?.key, () => sort.value?.direction], () => {
	page.value = 1;
});

function rowText(row: Record<string, unknown>): string {
	return props.columns
		.filter((column: BoDataTableColumn) => column.searchable !== false)
		.map((column) => row[column.key] ?? '')
		.join(' ');
}

function rowIndex(index: number): number {
	return pageEntries.value[index]?.index ?? index;
}

function pageRowKey(_row: Record<string, unknown>, index: number): BoTableRowKey {
	return pageEntries.value[index]?.key ?? index;
}

function toSlotProps<T extends object | undefined>(slotProps: T): T {
	return slotProps && 'index' in slotProps
		? { ...slotProps, index: rowIndex(slotProps.index as number) }
		: slotProps;
}

function toggleColumn(key: string, visible: boolean): void {
	const others = hiddenColumns.value.filter((item) => item !== key);
	hiddenColumns.value = visible ? others : [...others, key];
}
</script>

<style>
@reference '#/lib.css';
@import '@workspace/bamboo-core/manifests/data-table.manifest.css';
</style>
