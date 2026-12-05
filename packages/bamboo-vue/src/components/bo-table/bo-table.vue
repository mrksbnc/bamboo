<template>
	<div
		:id="id"
		:data-testid="dataTestId"
		role="table"
		:class="rootClasses"
		:style="{ gridTemplateColumns: loadingTracks ?? gridTemplateColumns }"
		:aria-label="ariaLabel"
		:aria-labelledby="!ariaLabel && caption ? captionId : undefined"
		:aria-describedby="ariaLabel && caption ? captionId : undefined"
		:aria-rowcount="rowCount"
		:aria-colcount="columnCount"
		:aria-busy="loading ? 'true' : undefined"
	>
		<div v-if="caption" :id="captionId" role="caption" :class="styles.caption">
			{{ caption }}
		</div>

		<div role="rowgroup" :class="styles.head">
			<div ref="headerRow" role="row" aria-rowindex="1" :class="styles.row">
				<div
					v-if="selectable"
					role="columnheader"
					aria-colindex="1"
					:class="[styles.header, styles.select]"
				>
					<bo-checkbox
						:model-value="allSelected"
						:indeterminate="someSelected"
						:disabled="loading || !rows.length"
						aria-label="Select all rows"
						@update:model-value="toggleAll"
					/>
				</div>
				<div
					v-for="(column, columnIndex) in columns"
					:key="column.key"
					role="columnheader"
					:aria-colindex="columnIndex + columnOffset + 1"
					:aria-sort="ariaSort(column)"
					:class="[styles.header, styles.align[column.align ?? 'start']]"
				>
					<button
						v-if="column.sortable"
						type="button"
						:class="styles.sort"
						@click="toggleSort(column)"
					>
						{{ column.label }}
						<svg
							:class="styles.sortIcon"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="2"
							stroke-linecap="round"
							stroke-linejoin="round"
							aria-hidden="true"
						>
							<template v-if="sortDirection(column) === 'asc'">
								<path d="m5 12 7-7 7 7" />
								<path d="M12 19V5" />
							</template>
							<template v-else-if="sortDirection(column) === 'desc'">
								<path d="M12 5v14" />
								<path d="m19 12-7 7-7-7" />
							</template>
							<template v-else>
								<path d="m7 15 5 5 5-5" />
								<path d="m7 9 5-5 5 5" />
							</template>
						</svg>
					</button>
					<template v-else>{{ column.label }}</template>
				</div>
				<div
					v-if="hasActions"
					role="columnheader"
					:aria-colindex="columnCount"
					:class="[styles.header, styles.action]"
				>
					{{ actionsLabel }}
				</div>
			</div>
		</div>

		<div ref="body" role="rowgroup" :class="styles.body" :style="{ minHeight: bodyMinHeight }">
			<div v-if="loading" role="row" aria-rowindex="2" :class="styles.row">
				<div role="cell" :aria-colspan="columnCount" :class="[styles.cell, styles.empty]">
					<span role="status" :class="styles.loading">
						<svg
							:class="styles.spinner"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="2"
							stroke-linecap="round"
							stroke-linejoin="round"
							aria-hidden="true"
						>
							<path d="M21 12a9 9 0 1 1-6.219-8.56" />
						</svg>
						<slot name="loading">Loading…</slot>
					</span>
				</div>
			</div>

			<template v-else-if="displayRows.length">
				<div
					v-for="(entry, displayIndex) in displayRows"
					:key="entry.key"
					role="row"
					:aria-rowindex="displayIndex + 2"
					:data-state="isSelected(entry.key) ? 'selected' : undefined"
					:class="styles.row"
				>
					<div v-if="selectable" role="cell" :class="[styles.cell, styles.select]">
						<bo-checkbox
							:model-value="isSelected(entry.key)"
							:aria-label="`Select row ${displayIndex + 1}`"
							@update:model-value="(checked: boolean) => toggleRow(entry.key, checked)"
						/>
					</div>
					<div
						v-for="column in columns"
						:key="column.key"
						role="cell"
						:title="cellTitle(column, entry.row)"
						:class="cellClasses(column)"
					>
						<slot
							:name="`cell-${column.key}`"
							:value="entry.row[column.key]"
							:row="entry.row"
							:index="entry.index"
						>
							<span :class="styles.value">{{ entry.row[column.key] }}</span>
						</slot>
					</div>
					<div v-if="hasActions" role="cell" :class="[styles.cell, styles.action]">
						<slot name="actions" :actions="actions" :row="entry.row" :index="entry.index">
							<div :class="styles.actions">
								<bo-button
									v-for="action in actions"
									:key="action.label"
									:kind="action.kind ?? defaults.actionKind"
									:variant="action.variant ?? defaults.actionVariant"
									:size="defaults.actionSize"
									:prefix-icon="action.icon"
									:aria-label="action.ariaLabel ?? (action.icon ? action.label : undefined)"
									:disabled="action.disabled"
									@click="action.onClick?.(entry.row, entry.index)"
								>
									<template v-if="!action.icon" #default>{{ action.label }}</template>
								</bo-button>
							</div>
						</slot>
					</div>
				</div>
			</template>

			<div v-else role="row" aria-rowindex="2" :class="styles.row">
				<div role="cell" :aria-colspan="columnCount" :class="[styles.cell, styles.empty]">
					<slot name="empty">No results.</slot>
				</div>
			</div>
		</div>

		<div v-if="footer" role="rowgroup" :class="styles.foot">
			<div role="row" :aria-rowindex="rowCount" :class="styles.row">
				<div v-if="selectable" role="cell" :class="[styles.cell, styles.select]"></div>
				<div
					v-for="column in columns"
					:key="column.key"
					role="cell"
					:title="cellTitle(column, footer, 'footer')"
					:class="cellClasses(column)"
				>
					<slot :name="`footer-${column.key}`" :value="footer[column.key]">
						<span :class="styles.value">{{ footer[column.key] }}</span>
					</slot>
				</div>
				<div v-if="hasActions" role="cell" :class="[styles.cell, styles.action]"></div>
			</div>
		</div>
	</div>
</template>

<script setup lang="ts">
import {
	TABLE_MANIFEST,
	generateComponentId,
	generateDataTestId,
	type BoTableAction,
	type BoTableColumn,
	type BoTableProps,
	type BoTableRowKey,
	type BoTableSort,
	type BoTableSortDirection,
} from '@workspace/bamboo-core';
import { computed, ref, useSlots, watch } from 'vue';
import { BoButton } from '#/components/bo-button/index.js';
import { BoCheckbox } from '#/components/bo-checkbox/index.js';
import { sortEntries, toEntries, type BoTableEntry } from '#/components/bo-table/rows.js';

const props = withDefaults(defineProps<BoTableProps>(), {
	id: () => generateComponentId('table'),
	dataTestId: () => generateDataTestId('table'),
	striped: () => TABLE_MANIFEST.defaults.striped,
	bordered: () => TABLE_MANIFEST.defaults.bordered,
	outlined: () => TABLE_MANIFEST.defaults.outlined,
	loading: () => TABLE_MANIFEST.defaults.loading,
	selectable: () => TABLE_MANIFEST.defaults.selectable,
	manualSort: () => TABLE_MANIFEST.defaults.manualSort,
	actions: () => [],
	actionsLabel: () => TABLE_MANIFEST.defaults.actionsLabel,
});

const selected = defineModel<BoTableRowKey[]>('selected', { default: () => [] });
const sort = defineModel<BoTableSort | null>('sort', { default: null });

const slots = defineSlots<{
	default?: () => unknown;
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
const rawSlots = useSlots();

const styles = TABLE_MANIFEST.styles;
const defaults = TABLE_MANIFEST.defaults;

/*
 * When loading starts, the body keeps the height of the rows it replaces and the columns keep their
 * widths, so neither the headers nor the content under the table move. The watcher runs before the
 * DOM update, while the rows are still rendered.
 */
const body = ref<HTMLElement | null>(null);
const headerRow = ref<HTMLElement | null>(null);
const bodyMinHeight = ref<string | undefined>();
const loadingTracks = ref<string | undefined>();
watch(
	() => props.loading,
	(loading) => {
		bodyMinHeight.value = loading && body.value ? `${body.value.offsetHeight}px` : undefined;
		loadingTracks.value = loading ? measuredTracks() : undefined;
	},
	{ flush: 'pre' },
);

/** The current column widths as tracks that can grow, but not shrink, with the table. */
function measuredTracks(): string | undefined {
	const headers = Array.from(headerRow.value?.children ?? []);
	if (!headers.length) {
		return undefined;
	}
	return headers
		.map((header) => {
			const width = Math.round(header.getBoundingClientRect().width * 100) / 100;
			return `minmax(${width}px, ${width}fr)`;
		})
		.join(' ');
}

const captionId = computed(() => `${props.id}-caption`);
const hasActions = computed(() => props.actions.length > 0 || !!slots.actions);
const columnOffset = computed(() => (props.selectable ? 1 : 0));
const columnCount = computed(
	() => props.columns.length + columnOffset.value + (hasActions.value ? 1 : 0),
);
const rowCount = computed(
	() => 1 + (props.loading ? 1 : Math.max(props.rows.length, 1)) + (props.footer ? 1 : 0),
);

const rootClasses = computed(() => [
	styles.base,
	props.striped ? styles.striped : '',
	props.bordered ? styles.bordered : '',
	props.outlined ? styles.outlined : '',
]);

/**
 * Converts a column width to a grid track. A number is a share of the free space, so the
 * proportions hold whether or not the table has a selection or an actions column.
 */
function columnTrack(column: BoTableColumn): string {
	if (typeof column.width === 'number') {
		return `${Math.max(0, column.width)}fr`;
	}
	return column.width || 'auto';
}

const gridTemplateColumns = computed(() => {
	const tracks = props.columns.map(columnTrack);
	if (props.selectable) {
		tracks.unshift('max-content');
	}
	if (hasActions.value) {
		tracks.push('max-content');
	}
	return tracks.length ? tracks.join(' ') : 'auto';
});

function cellClasses(column: BoTableColumn): string[] {
	return [
		styles.cell,
		styles.align[column.align ?? 'start'],
		column.truncate ? styles.truncate : '',
	];
}

/** A truncated text cell shows its full value as a tooltip. */
function cellTitle(
	column: BoTableColumn,
	row: Record<string, unknown>,
	slotPrefix: 'cell' | 'footer' = 'cell',
): string | undefined {
	const value = row[column.key];
	if (!column.truncate || value === undefined || value === null || value === '') {
		return undefined;
	}
	return rawSlots[`${slotPrefix}-${column.key}`] ? undefined : String(value);
}

// Sorting

const entries = computed<BoTableEntry[]>(() => toEntries(props.rows, props.rowKey));

const displayRows = computed<BoTableEntry[]>(() =>
	props.manualSort ? entries.value : sortEntries(entries.value, props.columns, sort.value),
);

function sortDirection(column: BoTableColumn): BoTableSortDirection | undefined {
	return sort.value?.key === column.key ? sort.value.direction : undefined;
}

function ariaSort(column: BoTableColumn): 'ascending' | 'descending' | undefined {
	const direction = sortDirection(column);
	if (!direction) {
		return undefined;
	}
	return direction === 'asc' ? 'ascending' : 'descending';
}

/** Cycles a column through ascending, descending and unsorted. */
function toggleSort(column: BoTableColumn): void {
	const direction = sortDirection(column);
	if (!direction) {
		sort.value = { key: column.key, direction: 'asc' };
	} else if (direction === 'asc') {
		sort.value = { key: column.key, direction: 'desc' };
	} else {
		sort.value = null;
	}
}

// Selection

const selectedKeys = computed(() => new Set(selected.value));
const selectedCount = computed(
	() => entries.value.filter((entry) => selectedKeys.value.has(entry.key)).length,
);
const allSelected = computed(
	() => entries.value.length > 0 && selectedCount.value === entries.value.length,
);
const someSelected = computed(() => selectedCount.value > 0 && !allSelected.value);

function isSelected(key: BoTableRowKey): boolean {
	return props.selectable && selectedKeys.value.has(key);
}

function toggleRow(key: BoTableRowKey, checked: boolean): void {
	const others = selected.value.filter((item) => item !== key);
	selected.value = checked ? [...others, key] : others;
}

function toggleAll(checked: boolean): void {
	const rowKeys = new Set(entries.value.map((entry) => entry.key));
	const others = selected.value.filter((item) => !rowKeys.has(item));
	selected.value = checked ? [...others, ...rowKeys] : others;
}
</script>

<style>
@reference '#/lib.css';
@import '@workspace/bamboo-core/manifests/table.manifest.css';
</style>
