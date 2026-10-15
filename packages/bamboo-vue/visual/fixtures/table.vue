<template>
	<fixture-row title="default: alignments, widths and badge cell slot" class="flex-col">
		<bo-table :columns="columns" :rows="rows" caption="Invoices">
			<template #cell-status="{ value }">
				<bo-badge
					:label="String(value)"
					size="sm"
					shape="pill"
					:variant="statusVariant(String(value))"
				/>
			</template>
		</bo-table>
	</fixture-row>
	<fixture-row title="striped" class="flex-col">
		<bo-table :columns="columns" :rows="rows" caption="Striped invoices" striped />
	</fixture-row>
	<fixture-row title="bordered" class="flex-col">
		<bo-table :columns="columns" :rows="rows" caption="Bordered invoices" bordered />
	</fixture-row>
	<fixture-row title="striped and bordered with row actions" class="flex-col">
		<bo-table
			:columns="columns"
			:rows="rows"
			:actions="actions"
			actions-label="Invoice actions"
			caption="Invoices with actions"
			striped
			bordered
		/>
	</fixture-row>
	<fixture-row title="actions slot" class="flex-col">
		<bo-table :columns="columns" :rows="rows.slice(0, 3)" caption="Invoices with action slot">
			<template #actions="{ row }">
				<bo-button size="sm" kind="outline" :aria-label="`Inspect ${String(row.invoice)}`">
					Inspect
				</bo-button>
			</template>
		</bo-table>
	</fixture-row>
	<fixture-row title="long cell value" class="flex-col">
		<bo-table :columns="columns" :rows="longRows" caption="Long values" bordered />
	</fixture-row>
	<fixture-row title="empty (default text)" class="flex-col">
		<bo-table :columns="columns" :rows="[]" caption="No invoices" />
	</fixture-row>
	<fixture-row title="empty (custom slot) with actions column" class="flex-col">
		<bo-table :columns="columns" :rows="[]" :actions="actions" caption="Filtered invoices">
			<template #empty>No invoices match this filter.</template>
		</bo-table>
	</fixture-row>
	<fixture-row title="wide table (scrolls horizontally)" class="flex-col">
		<bo-table :columns="wideColumns" :rows="wideRows" caption="Customers" striped bordered />
	</fixture-row>
</template>

<script setup lang="ts">
import type { BoBadgeVariant, BoTableAction, BoTableColumn } from '@workspace/bamboo-core';
import { BoBadge, BoButton, BoTable } from '../../src/index.js';
import FixtureRow from '../fixture-row.vue';

const columns: BoTableColumn[] = [
	{ key: 'invoice', label: 'Invoice', align: 'start', width: 20 },
	{ key: 'customer', label: 'Customer', align: 'start' },
	{ key: 'status', label: 'Status', align: 'center', width: 18 },
	{ key: 'method', label: 'Method', align: 'start', width: 18 },
	{ key: 'amount', label: 'Amount', align: 'end', width: 16 },
];

const rows: Record<string, unknown>[] = [
	{
		invoice: 'INV-001',
		customer: 'Olivia Martin',
		status: 'Paid',
		method: 'Credit card',
		amount: '$250.00',
	},
	{
		invoice: 'INV-002',
		customer: 'Jackson Lee',
		status: 'Pending',
		method: 'PayPal',
		amount: '$150.00',
	},
	{
		invoice: 'INV-003',
		customer: 'Isabella Nguyen',
		status: 'Unpaid',
		method: 'Bank transfer',
		amount: '$350.00',
	},
	{
		invoice: 'INV-004',
		customer: 'William Kim',
		status: 'Paid',
		method: 'Credit card',
		amount: '$450.00',
	},
	{
		invoice: 'INV-005',
		customer: 'Sofia Davis',
		status: 'Refunded',
		method: 'PayPal',
		amount: '$550.00',
	},
];

const longRows: Record<string, unknown>[] = [
	{
		invoice: 'INV-006',
		customer:
			'Northwind Traders International Holdings, Procurement and Accounts Payable Department (EMEA region, Frankfurt office)',
		status: 'Pending',
		method: 'Wire transfer with a very long reference number 0042-7781-2290-5531',
		amount: '$12,345,678.90',
	},
	{
		invoice: 'INV-007',
		customer: 'Supercalifragilisticexpialidocious-Corporation-Limited',
		status: 'Paid',
		method: 'Card',
		amount: '$1.00',
	},
];

const actions: BoTableAction[] = [
	{ label: 'View invoice' },
	{ label: 'Download PDF', kind: 'outline' },
	{ label: 'Refund', disabled: true },
	{ label: 'Delete', variant: 'destructive' },
];

const wideColumns: BoTableColumn[] = [
	{ key: 'id', label: 'ID', align: 'start', width: 8 },
	{ key: 'name', label: 'Name', align: 'start', width: 18 },
	{ key: 'email', label: 'Email', align: 'start', width: 24 },
	{ key: 'company', label: 'Company', align: 'start', width: 20 },
	{ key: 'country', label: 'Country', align: 'start', width: 14 },
	{ key: 'plan', label: 'Plan', align: 'center', width: 12 },
	{ key: 'seats', label: 'Seats', align: 'end', width: 10 },
	{ key: 'signedUp', label: 'Signed up', align: 'end', width: 14 },
	{ key: 'mrr', label: 'MRR', align: 'end', width: 12 },
];

const wideRows: Record<string, unknown>[] = [
	{
		id: 'C-1001',
		name: 'Ava Thompson',
		email: 'ava.thompson@example.com',
		company: 'Acme Corporation',
		country: 'United States',
		plan: 'Pro',
		seats: 12,
		signedUp: '2026-01-04',
		mrr: '$1,188.00',
	},
	{
		id: 'C-1002',
		name: 'Lucas Schneider',
		email: 'lucas.schneider@example.de',
		company: 'Globex GmbH',
		country: 'Germany',
		plan: 'Team',
		seats: 48,
		signedUp: '2025-11-19',
		mrr: '$3,840.00',
	},
	{
		id: 'C-1003',
		name: 'Mei Tanaka',
		email: 'mei.tanaka@example.jp',
		company: 'Initech KK',
		country: 'Japan',
		plan: 'Free',
		seats: 1,
		signedUp: '2026-03-02',
		mrr: '$0.00',
	},
];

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
