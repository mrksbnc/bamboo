<template>
	<fixture-row title="search, columns, selection, sorting, pages" class="flex-col">
		<bo-data-table
			v-model:selected="selected"
			v-model:sort="sort"
			class="w-full"
			:columns="columns"
			:rows="rows"
			row-key="id"
			selectable
			:page-size="4"
			:actions="actions"
			actions-label=""
			aria-label="Payments"
		>
			<template #cell-status="{ value }"
				><span class="capitalize">{{ value }}</span></template
			>
		</bo-data-table>
	</fixture-row>
	<fixture-row title="second page, hidden column, toolbar slot" class="flex-col">
		<bo-data-table
			class="w-full"
			:columns="columns"
			:rows="rows"
			:page="2"
			:page-size="4"
			:hidden-columns="['amount']"
			aria-label="More payments"
		>
			<template #toolbar><bo-button kind="outline" variant="secondary">Export</bo-button></template>
		</bo-data-table>
	</fixture-row>
	<fixture-row title="no results, no pages" class="flex-col">
		<bo-data-table
			class="w-full"
			search="nothing"
			:columns="columns"
			:rows="rows"
			:page-size="0"
			:column-toggle="false"
			aria-label="No payments"
		/>
	</fixture-row>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import {
	BoButton,
	BoDataTable,
	type BoDataTableColumn,
	type BoTableAction,
} from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const columns: BoDataTableColumn[] = [
	{ key: 'status', label: 'Status', hideable: false },
	{ key: 'email', label: 'Email', sortable: true },
	{ key: 'amount', label: 'Amount', align: 'end', sortable: true },
];
const rows = [
	{ id: 'p1', status: 'success', email: 'ken@example.com', amount: 316 },
	{ id: 'p2', status: 'success', email: 'abe@example.com', amount: 242 },
	{ id: 'p3', status: 'processing', email: 'monserrat@example.com', amount: 837 },
	{ id: 'p4', status: 'success', email: 'silas@example.com', amount: 874 },
	{ id: 'p5', status: 'failed', email: 'carmella@example.com', amount: 721 },
	{ id: 'p6', status: 'pending', email: 'nora@example.com', amount: 100 },
];
const actions: BoTableAction[] = [{ label: 'Open menu', icon: 'more_horizontal' }];
const selected = ref<(string | number)[]>(['p3']);
const sort = ref<{ key: string; direction: 'asc' | 'desc' } | null>({
	key: 'amount',
	direction: 'desc',
});
</script>
