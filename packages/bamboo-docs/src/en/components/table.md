---
title: Table
description: Show rows of data in aligned columns, with sorting, selection, row actions, and empty and loading states.
category: display
tags:
  - table
  - data
  - slots
outline: deep
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoBadge, BoButton, BoTable } from '@mrksbnc/bamboo-vue';

const columns = [
  { key: 'invoice', label: 'Invoice', width: '100px' },
  { key: 'status', label: 'Status' },
  { key: 'method', label: 'Method' },
  { key: 'amount', label: 'Amount', align: 'end' as const },
];
const rows: Record<string, unknown>[] = [
  { invoice: 'INV001', status: 'Paid', method: 'Credit Card', amount: '$250.00' },
  { invoice: 'INV002', status: 'Pending', method: 'PayPal', amount: '$150.00' },
  { invoice: 'INV003', status: 'Unpaid', method: 'Bank Transfer', amount: '$350.00' },
  { invoice: 'INV004', status: 'Paid', method: 'Credit Card', amount: '$450.00' },
  { invoice: 'INV005', status: 'Paid', method: 'PayPal', amount: '$550.00' },
];
const sortableColumns = [
  { key: 'invoice', label: 'Invoice', sortable: true },
  { key: 'status', label: 'Status' },
  { key: 'method', label: 'Method', sortable: true },
  { key: 'amount', label: 'Amount', align: 'end' as const, sortable: true },
];
const truncateColumns = [
  { key: 'invoice', label: 'Invoice' },
  { key: 'customer', label: 'Customer', width: 'minmax(0, 1fr)', truncate: true },
  { key: 'amount', label: 'Amount', align: 'end' as const },
];
const longRows: Record<string, unknown>[] = [
  {
    invoice: 'INV006',
    customer: 'Northwind Traders International Holdings, Procurement and Accounts Payable Department',
    amount: '$12,345.00',
  },
  { invoice: 'INV007', customer: 'Contoso Ltd.', amount: '$1.00' },
];
const emptyRows: Record<string, unknown>[] = [];

const actionMessage = ref('No action yet.');
const actions = [
  {
    label: 'Edit invoice',
    icon: 'edit_2' as const,
    onClick: (row: Record<string, unknown>) => {
      actionMessage.value = `Editing ${String(row.invoice)}.`;
    },
  },
  {
    label: 'Delete invoice',
    icon: 'trash_2' as const,
    variant: 'destructive' as const,
    onClick: (row: Record<string, unknown>) => {
      actionMessage.value = `Deleted ${String(row.invoice)}.`;
    },
  },
];

const sort = ref<{ key: string; direction: 'asc' | 'desc' } | null>({
  key: 'amount',
  direction: 'desc',
});
const selected = ref<(string | number)[]>(['INV002']);
const loading = ref(false);

function statusVariant(status: string) {
  return status === 'Paid' ? 'success' : status === 'Pending' ? 'warning' : 'destructive';
}

const basicExample = `<bo-table
  :columns="columns"
  :rows="rows"
  caption="A list of your recent invoices."
/>`;

const cellsExample = `<bo-table :columns="columns" :rows="rows" aria-label="Invoices">
  <template #cell-status="{ value }">
    <bo-badge :label="String(value)" :variant="statusVariant(String(value))" />
  </template>
</bo-table>`;

const footerExample = `<bo-table
  :columns="columns"
  :rows="rows"
  :footer="{ invoice: 'Total', amount: '$1,750.00' }"
  caption="A list of your recent invoices."
/>`;

const actionsExample = `<bo-table :columns="columns" :rows="rows" :actions="actions" aria-label="Invoices" />
<p>{{ actionMessage }}</p>`;

const dataTableExample = `<bo-table
  v-model:sort="sort"
  v-model:selected="selected"
  :columns="sortableColumns"
  :rows="rows"
  row-key="invoice"
  selectable
  outlined
  aria-label="Invoices"
/>
<p>Selected: {{ selected.join(', ') || 'none' }}</p>`;

const truncateExample = `<bo-table :columns="truncateColumns" :rows="longRows" aria-label="Customers" />`;

const emptyExample = `<bo-table :columns="columns" :rows="emptyRows" aria-label="Invoices">
  <template #empty>No invoices match this filter.</template>
</bo-table>`;

const loadingExample = `<bo-table :columns="columns" :rows="rows" :loading="loading" outlined aria-label="Invoices" />
<bo-button kind="outline" @click="loading = !loading">Toggle loading</bo-button>`;

const overflowExample = `<div style="max-width: 320px">
  <bo-table :columns="columns" :rows="rows" outlined aria-label="Invoices" />
</div>`;


const appearanceExample = `<div class="grid w-full gap-6">
  <bo-table :columns="columns" :rows="rows" striped outlined aria-label="Invoices, striped" />
  <bo-table :columns="columns" :rows="rows" bordered outlined aria-label="Invoices, bordered" />
</div>`;
</script>

# Table

Use `bo-table` to show rows of data in columns. You describe the columns and pass the rows; the table renders the header, the body and an optional footer. It has 40px headers, 8px cell padding, a border under each row and a muted background on hover.

For a table with a search field, pages and a columns menu, use [`bo-data-table`](./data-table).

The table is built from `div` elements with ARIA table roles (`table`, `rowgroup`, `row`, `columnheader` and `cell`). It's one CSS grid: the table sets the column tracks, and every row uses a subgrid, so headers, cells and footer cells always line up.

## Basic usage

Pass `columns` and `rows`. Each column's `key` names the row property that the column shows. Add a `caption` to describe the table. The caption is shown below the table and gives it its accessible name. If you don't want a visible caption, set `aria-label` instead.

<ExampleFrame :code="basicExample">
<bo-table
  :columns="columns"
  :rows="rows"
  caption="A list of your recent invoices."
/>
</ExampleFrame>

## Stripes and borders

Set `striped` to give every other body row a muted background, which helps people follow a row across a wide table. Set `bordered` to separate the cells with vertical borders. Set `outlined` to draw a rounded border around the table. You can combine all three.

<ExampleFrame :code="appearanceExample">
  <div class="grid w-full gap-6">
    <bo-table :columns="columns" :rows="rows" striped outlined aria-label="Invoices, striped" />
    <bo-table :columns="columns" :rows="rows" bordered outlined aria-label="Invoices, bordered" />
  </div>
</ExampleFrame>

## Columns

Each column takes a `key`, a `label`, and these optional fields:

- `align`: aligns the header and the cells to the `start`, `center` or `end`. Use `end` for numbers.
- `width`: sets the column width. A string is a CSS grid track, such as `'100px'`, `'auto'`, `'minmax(8rem, 1fr)'` or `'2fr'`. A number is a relative share of the free space, so columns with `20` and `80` split it one to four. If you don't set a width, the column fits its content and shares the remaining space with the other `auto` columns.
- `sortable`, `compare` and `truncate`: see [Sorting and selection](#sorting-and-selection) and [Long content](#long-content).

The columns of the examples on this page look like this:

```ts
const columns = [
	{ key: 'invoice', label: 'Invoice', width: '100px' },
	{ key: 'status', label: 'Status' },
	{ key: 'method', label: 'Method' },
	{ key: 'amount', label: 'Amount', align: 'end' },
];
```

Cells don't wrap. If the columns don't fit, the table scrolls sideways.

## Cell slots

To render custom content in a column, use the `cell-{key}` slot. It receives the cell `value`, the `row` and the row's `index` in `rows`.

<ExampleFrame :code="cellsExample">
<bo-table :columns="columns" :rows="rows" aria-label="Invoices">
  <template #cell-status="{ value }">
    <bo-badge :label="String(value)" :variant="statusVariant(String(value))" />
  </template>
</bo-table>
</ExampleFrame>

## Footer

To add a footer row, pass `footer` with values keyed by column key, for example a total. Columns without a value stay empty. To render custom footer content, use the `footer-{key}` slot.

<ExampleFrame :code="footerExample">
<bo-table
  :columns="columns"
  :rows="rows"
  :footer="{ invoice: 'Total', amount: '$1,750.00' }"
  caption="A list of your recent invoices."
/>
</ExampleFrame>

## Row actions

Pass `actions` to add an actions column at the end of every row. Each action renders as a button. By default, it's a small ghost button. If the action has an `icon`, the button shows only the icon and uses `label` as its accessible name. Set `variant: 'destructive'` for actions that delete data, and `kind` for another button style. When someone clicks the button, `onClick` receives the row and its index in `rows`.

<ExampleFrame :code="actionsExample">
  <div class="grid w-full justify-items-start gap-3">
  <bo-table :columns="columns" :rows="rows" :actions="actions" aria-label="Invoices" />
  <p>{{ actionMessage }}</p>
  </div>
</ExampleFrame>

To render your own content in the actions column, use the `actions` slot. It receives `actions`, `row` and `index`. If you use the slot, the table renders the actions column even when `actions` is empty.

## Sorting and selection

Set `sortable: true` on a column to make its header a sort button. Clicking it sorts the rows ascending, then descending, then back to their original order. Bind the sort state with `v-model:sort`; its value is `{ key, direction }` or `null`. The table compares numbers by value and other values as text. To sort a column another way, give it a `compare` function. If you sort the data yourself, for example on a server, set `manualSort` so that the table keeps the order of `rows`.

Set `selectable` to add a checkbox column. The header checkbox selects or clears every row. Bind the selected row keys with `v-model:selected`. Set `rowKey` to the row property that identifies a row; if you don't, the table uses the row's index in `rows`. Selected rows have a muted background.

<ExampleFrame :code="dataTableExample">
  <div class="grid w-full justify-items-start gap-3">
  <bo-table
    v-model:sort="sort"
    v-model:selected="selected"
    :columns="sortableColumns"
    :rows="rows"
    row-key="invoice"
    selectable
    outlined
    aria-label="Invoices"
  />
  <p>Selected: {{ selected.join(', ') || 'none' }}</p>
  </div>
</ExampleFrame>

## Long content

If you set `truncate: true` on a column, long values end with an ellipsis instead of widening the column, and the full value is shown as a tooltip. Give the column a width that can shrink, such as `'minmax(0, 1fr)'`.

<ExampleFrame :code="truncateExample">
<bo-table :columns="truncateColumns" :rows="longRows" aria-label="Customers" />
</ExampleFrame>

## Empty state

If `rows` is empty, the table shows one row with `No results.` across all columns. To show another message, use the `empty` slot.

<ExampleFrame :code="emptyExample">
<bo-table :columns="columns" :rows="emptyRows" aria-label="Invoices">
  <template #empty>No invoices match this filter.</template>
</bo-table>
</ExampleFrame>

## Loading state

If you set `loading`, the table shows a loading row instead of the body rows and sets `aria-busy="true"`. The body keeps the height of the rows it replaces and the columns keep their widths, so the headers and the content under the table don't move. To change the `Loading…` text, use the `loading` slot.

<ExampleFrame :code="loadingExample">
  <div class="grid w-full justify-items-start gap-3">
  <bo-table :columns="columns" :rows="rows" :loading="loading" outlined aria-label="Invoices" />
  <bo-button kind="outline" @click="loading = !loading">Toggle loading</bo-button>
  </div>
</ExampleFrame>

## Horizontal scrolling

The table fills its container. If the columns are wider than the container, the table scrolls sideways, and the header, body and footer scroll together.

<ExampleFrame :code="overflowExample">
<div style="max-width: 320px">
  <bo-table :columns="columns" :rows="rows" outlined aria-label="Invoices" />
</div>
</ExampleFrame>

## Accessibility

- Give every table a name with `caption` or `aria-label`.
- Sort buttons are real buttons, and the sorted column header has `aria-sort`.
- Selection checkboxes are named `Select all rows` and `Select row 1`, `Select row 2`, and so on.
- Icon-only action buttons use the action's `label` or `ariaLabel` as their name. If several rows have the same action, include the row in `ariaLabel` so that each button has a unique name.

## API reference

### Props

| Prop           | Type                            | Default       | Description                                                                                                             |
| -------------- | ------------------------------- | ------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `id`           | `string`                        | Autogenerated | The id of the table.                                                                                                    |
| `dataTestId`   | `string`                        | Autogenerated | The data test id of the table.                                                                                          |
| `columns`      | `BoTableColumn[]`               | Required      | The columns, in display order.                                                                                          |
| `rows`         | `Record<string, unknown>[]`     | Required      | The rows. Each row holds its values under the column keys.                                                              |
| `caption`      | `string`                        | -             | The caption below the table. It also names the table.                                                                   |
| `footer`       | `Record<string, unknown>`       | -             | The values of the footer row, keyed by column key.                                                                      |
| `striped`      | `boolean`                       | `false`       | If `true`, every other body row has a muted background.                                                                 |
| `bordered`     | `boolean`                       | `false`       | If `true`, the cells are separated by vertical borders.                                                                 |
| `outlined`     | `boolean`                       | `false`       | If `true`, the table has a rounded border around it.                                                                    |
| `loading`      | `boolean`                       | `false`       | If `true`, the table shows a loading row and sets `aria-busy`.                                                          |
| `selectable`   | `boolean`                       | `false`       | If `true`, every row starts with a selection checkbox.                                                                  |
| `rowKey`       | `string \| (row, index) => key` | -             | The row property that identifies a row in `selected`, or a function that returns the key. The default is the row index. |
| `selected`     | `(string \| number)[]`          | `[]`          | The keys of the selected rows. Bind it with `v-model:selected`.                                                         |
| `sort`         | `BoTableSort \| null`           | `null`        | The sorted column and direction. Bind it with `v-model:sort`.                                                           |
| `manualSort`   | `boolean`                       | `false`       | If `true`, the table doesn't reorder `rows` when the sort changes.                                                      |
| `ariaLabel`    | `HTMLAttributes['aria-label']`  | -             | The accessible name of the table.                                                                                       |
| `actions`      | `BoTableAction[]`               | `[]`          | The buttons in the actions column of every row.                                                                         |
| `actionsLabel` | `string`                        | `'Actions'`   | The header text of the actions column.                                                                                  |

### Events

| Event             | Payload                | Description                               |
| ----------------- | ---------------------- | ----------------------------------------- |
| `update:sort`     | `BoTableSort \| null`  | The sort changed through a header button. |
| `update:selected` | `(string \| number)[]` | The selection changed through a checkbox. |

### `BoTableColumn`

| Field      | Type                           | Default   | Description                                                         |
| ---------- | ------------------------------ | --------- | ------------------------------------------------------------------- |
| `key`      | `string`                       | Required  | The row property that the column shows.                             |
| `label`    | `string`                       | Required  | The header text.                                                    |
| `align`    | `'start' \| 'center' \| 'end'` | `'start'` | The alignment of the header and the cells.                          |
| `width`    | `number \| string`             | `'auto'`  | The width: a grid track, or a number for a share of the free space. |
| `sortable` | `boolean`                      | `false`   | If `true`, the header sorts the rows by this column.                |
| `compare`  | `(a, b) => number`             | -         | The function that compares two rows when sorting by this column.    |
| `truncate` | `boolean`                      | `false`   | If `true`, long values end with an ellipsis.                        |

### `BoTableAction`

| Field       | Type                   | Default       | Description                                                  |
| ----------- | ---------------------- | ------------- | ------------------------------------------------------------ |
| `label`     | `string`               | Required      | The button text, or the accessible name of an icon button.   |
| `ariaLabel` | `string`               | -             | The accessible name, if it must differ from `label`.         |
| `icon`      | `Icon`                 | -             | The icon. If you set it, the button shows only the icon.     |
| `variant`   | `BoButtonVariant`      | `'secondary'` | The color variant of the button.                             |
| `kind`      | `BoButtonKind`         | `'ghost'`     | The kind of the button.                                      |
| `disabled`  | `boolean`              | `false`       | If `true`, the button is disabled.                           |
| `onClick`   | `(row, index) => void` | -             | The function that runs with the row and its index in `rows`. |

### Slots

| Name           | Props                     | Description                                    |
| -------------- | ------------------------- | ---------------------------------------------- |
| `cell-{key}`   | `{ value, row, index }`   | The content of a cell in the `key` column.     |
| `footer-{key}` | `{ value }`               | The content of the footer cell in that column. |
| `actions`      | `{ actions, row, index }` | The content of a row's actions cell.           |
| `empty`        | -                         | The message of the empty row.                  |
| `loading`      | -                         | The text of the loading row.                   |
