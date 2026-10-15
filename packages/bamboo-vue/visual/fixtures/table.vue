<template>
	<fixture-row title="basic" class="flex-col">
		<bo-table data-fixture-case="basic" :columns="columns" :rows="rows" aria-label="Invoices" />
	</fixture-row>
	<fixture-row title="caption and badge cell slot" class="flex-col">
		<bo-table
			data-fixture-case="caption"
			:columns="columns"
			:rows="rows"
			caption="A list of your recent invoices."
		>
			<template #cell-status="{ value }">
				<bo-badge :label="String(value)" :variant="statusVariant(String(value))" />
			</template>
		</bo-table>
	</fixture-row>
	<fixture-row title="footer" class="flex-col">
		<bo-table
			data-fixture-case="footer"
			:columns="columns"
			:rows="rows"
			:footer="{ invoice: 'Total', amount: '$1,750.00' }"
			caption="A list of your recent invoices."
		/>
	</fixture-row>
	<fixture-row
		title="actions column (ghost icon buttons, destructive, text button)"
		class="flex-col"
	>
		<bo-table
			data-fixture-case="actions"
			:columns="columns"
			:rows="rows.slice(0, 3)"
			:actions="actions"
			actions-label="Actions"
			aria-label="Invoices with actions"
		/>
	</fixture-row>
	<fixture-row title="selectable, one row selected, sortable headers, outlined" class="flex-col">
		<bo-table
			v-model:selected="selected"
			v-model:sort="sort"
			data-fixture-case="selectable"
			:columns="sortableColumns"
			:rows="rows"
			row-key="invoice"
			:actions="menuAction"
			selectable
			outlined
			aria-label="Selectable invoices"
		/>
	</fixture-row>
	<fixture-row title="long content truncation" class="flex-col">
		<bo-table
			data-fixture-case="truncate"
			:columns="truncateColumns"
			:rows="longRows"
			aria-label="Long values"
		/>
	</fixture-row>
	<fixture-row title="striped and bordered" class="flex-col">
		<bo-table
			data-fixture-case="striped"
			:columns="columns"
			:rows="rows"
			aria-label="Striped invoices"
			striped
			bordered
		/>
	</fixture-row>
	<fixture-row title="empty state" class="flex-col">
		<bo-table
			data-fixture-case="empty"
			:columns="columns"
			:rows="[]"
			:actions="actions"
			aria-label="No invoices"
		/>
	</fixture-row>
	<fixture-row title="loading state" class="flex-col">
		<bo-table
			data-fixture-case="loading"
			:columns="columns"
			:rows="rows"
			aria-label="Loading invoices"
			loading
			outlined
		/>
	</fixture-row>
	<fixture-row title="horizontal overflow in a 320px container" class="flex-col">
		<div style="width: 320px">
			<bo-table
				data-fixture-case="narrow"
				:columns="columns"
				:rows="rows.slice(0, 3)"
				caption="Scroll sideways to see every column."
				outlined
			/>
		</div>
	</fixture-row>
</template>

<script setup lang="ts">
import type {
	BoBadgeVariant,
	BoTableAction,
	BoTableColumn,
	BoTableRowKey,
	BoTableSort,
} from '@workspace/bamboo-core';
import { ref } from 'vue';
import { BoBadge, BoTable } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const columns: BoTableColumn[] = [
	{ key: 'invoice', label: 'Invoice', width: '100px' },
	{ key: 'status', label: 'Status' },
	{ key: 'method', label: 'Method' },
	{ key: 'amount', label: 'Amount', align: 'end' },
];

const sortableColumns: BoTableColumn[] = [
	{ key: 'invoice', label: 'Invoice', sortable: true },
	{ key: 'status', label: 'Status' },
	{ key: 'method', label: 'Method', sortable: true },
	{ key: 'amount', label: 'Amount', align: 'end', sortable: true },
];

const truncateColumns: BoTableColumn[] = [
	{ key: 'invoice', label: 'Invoice' },
	{ key: 'customer', label: 'Customer', width: 'minmax(0, 1fr)', truncate: true },
	{ key: 'method', label: 'Method', width: 'minmax(0, 12rem)', truncate: true },
	{ key: 'amount', label: 'Amount', align: 'end' },
];

const rows: Record<string, unknown>[] = [
	{ invoice: 'INV001', status: 'Paid', method: 'Credit Card', amount: '$250.00' },
	{ invoice: 'INV002', status: 'Pending', method: 'PayPal', amount: '$150.00' },
	{ invoice: 'INV003', status: 'Unpaid', method: 'Bank Transfer', amount: '$350.00' },
	{ invoice: 'INV004', status: 'Paid', method: 'Credit Card', amount: '$450.00' },
	{ invoice: 'INV005', status: 'Paid', method: 'PayPal', amount: '$550.00' },
];

const longRows: Record<string, unknown>[] = [
	{
		invoice: 'INV006',
		customer:
			'Northwind Traders International Holdings, Procurement and Accounts Payable Department (EMEA region, Frankfurt office)',
		method: 'Wire transfer with a very long reference number 0042-7781-2290-5531',
		amount: '$12,345,678.90',
	},
	{
		invoice: 'INV007',
		customer: 'Supercalifragilisticexpialidocious-Corporation-Limited',
		method: 'Card',
		amount: '$1.00',
	},
];

const actions: BoTableAction[] = [
	{ label: 'Edit invoice', icon: 'edit_2' },
	{ label: 'Delete invoice', icon: 'trash_2', variant: 'destructive' },
	{ label: 'Refund', disabled: true },
];

const menuAction: BoTableAction[] = [{ label: 'Open menu', icon: 'more_horizontal' }];

const selected = ref<BoTableRowKey[]>(['INV002']);
const sort = ref<BoTableSort | null>({ key: 'amount', direction: 'desc' });

function statusVariant(status: string): BoBadgeVariant {
	switch (status) {
		case 'Paid':
			return 'success';
		case 'Pending':
			return 'warning';
		case 'Unpaid':
			return 'destructive';
		default:
			return 'secondary';
	}
}
</script>
