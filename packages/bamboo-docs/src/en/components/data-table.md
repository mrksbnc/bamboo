---
title: Data Table
description: Search, sort, select and paginate rows of data.
category: display
tags:
  - table
  - data
  - pagination
  - search
outline: deep
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoBadge, BoDataTable } from '@mrksbnc/bamboo-vue';

const selected = ref<(string | number)[]>(['INV002']);

const columns = [
  { key: 'invoice', label: 'Invoice', hideable: false, width: 1 },
  { key: 'status', label: 'Status', width: 1 },
  { key: 'method', label: 'Method', sortable: true, width: 1.5 },
  { key: 'amount', label: 'Amount', align: 'end' as const, sortable: true, width: 1 },
];
const rows: Record<string, unknown>[] = [
  { invoice: 'INV001', status: 'Paid', method: 'Credit Card', amount: 250 },
  { invoice: 'INV002', status: 'Pending', method: 'PayPal', amount: 150 },
  { invoice: 'INV003', status: 'Unpaid', method: 'Bank Transfer', amount: 350 },
  { invoice: 'INV004', status: 'Paid', method: 'Credit Card', amount: 450 },
  { invoice: 'INV005', status: 'Paid', method: 'PayPal', amount: 550 },
  { invoice: 'INV006', status: 'Pending', method: 'Bank Transfer', amount: 200 },
  { invoice: 'INV007', status: 'Unpaid', method: 'Credit Card', amount: 300 },
];

function statusVariant(status: string) {
  return status === 'Paid' ? 'success' : status === 'Pending' ? 'warning' : 'destructive';
}

const basicExample = `<bo-data-table
  v-model:selected="selected"
  :columns="[
    { key: 'invoice', label: 'Invoice', hideable: false, width: 1 },
    { key: 'status', label: 'Status', width: 1 },
    { key: 'method', label: 'Method', sortable: true, width: 1.5 },
    { key: 'amount', label: 'Amount', align: 'end', sortable: true, width: 1 },
  ]"
  :rows="rows"
  row-key="invoice"
  selectable
  :page-size="5"
  aria-label="Invoices"
/>`;

const cellExample = `<bo-data-table
  :columns="columns"
  :rows="rows"
  :page-size="3"
  :column-toggle="false"
  aria-label="Invoices"
>
  <template #cell-status="{ value }">
    <bo-badge :label="value" :variant="statusVariant(value)" />
  </template>
  <template #cell-amount="{ value }">
    {{ value.toFixed(2) }} €
  </template>
</bo-data-table>`;
</script>

# Data Table

Use `bo-data-table` for a list of records that people search, sort, select or page through. It puts a toolbar and page buttons around a [`bo-table`](./table). To show a few rows without these parts, use `bo-table`.

## Basic usage

<ExampleFrame :code="basicExample">
  <bo-data-table
    v-model:selected="selected"
    class="w-full"
    :columns="columns"
    :rows="rows"
    row-key="invoice"
    selectable
    :page-size="5"
    aria-label="Invoices"
  />
</ExampleFrame>

When the page changes, the data table keeps its height, so the pagination buttons stay in place on a page with fewer rows. To keep the columns in place too, give each column a `width`.

## Cells and actions

The `cell-{key}`, `footer-{key}`, `actions`, `empty` and `loading` slots and the `actions` prop work like those of `bo-table`. The search compares the values of the rows, not the content of the slots.

<ExampleFrame :code="cellExample">
  <bo-data-table class="w-full" :columns="columns" :rows="rows" :page-size="3" :column-toggle="false" aria-label="Invoices">
    <template #cell-status="{ value }"><bo-badge :label="String(value)" :variant="statusVariant(String(value))" /></template>
    <template #cell-amount="{ value }">{{ Number(value).toFixed(2) }} €</template>
  </bo-data-table>
</ExampleFrame>

## Data from a server

Set `manual` if a server searches, sorts and paginates the data. Pass the rows of the current page as `rows` and the number of all rows as `total`, and load new rows when `search`, `sort` or `page` changes.

```vue
<bo-data-table
	v-model:page="page"
	v-model:search="search"
	v-model:sort="sort"
	:columns="columns"
	:rows="result.rows"
	:total="result.total"
	:loading="loading"
	manual
	aria-label="Invoices"
/>
```

## Accessibility

- Give the table a name with `caption` or `aria-label`.
- The search field is named by the `search` label. The page and the number of selected rows are announced when they change.
- The columns menu is a menu of checkbox items. The last visible column can't be hidden.
- See [Table](./table#accessibility) for the table itself.

## API reference

### Props

| Prop                     | Type                            | Default       | Description                                                          |
| ------------------------ | ------------------------------- | ------------- | -------------------------------------------------------------------- |
| `columns`                | `BoDataTableColumn[]`           | Required      | The columns, in display order.                                       |
| `rows`                   | `Record<string, unknown>[]`     | Required      | The rows. Each row holds its values under the column keys.           |
| `rowKey`                 | `string \| (row, index) => key` | -             | Identifies a row in `selected`. The default is the index in `rows`.  |
| `searchable`             | `boolean`                       | `true`        | Shows the search field.                                              |
| `v-model:search`         | `string`                        | `''`          | The search text.                                                     |
| `filter`                 | `(row, search) => boolean`      | Every word    | Decides which rows match.                                            |
| `columnToggle`           | `boolean`                       | `true`        | Shows the columns menu.                                              |
| `v-model:hidden-columns` | `string[]`                      | `[]`          | The keys of the hidden columns.                                      |
| `pageSize`               | `number`                        | `10`          | The number of rows on a page. `0` shows all rows.                    |
| `v-model:page`           | `number`                        | `1`           | The current page. A new search or sort order sets it to `1`.         |
| `v-model:sort`           | `BoTableSort \| null`           | `null`        | The sorted column and direction.                                     |
| `selectable`             | `boolean`                       | `false`       | Adds a checkbox to every row and shows the number of selected rows.  |
| `v-model:selected`       | `(string \| number)[]`          | `[]`          | The keys of the selected rows on all pages.                          |
| `manual`                 | `boolean`                       | `false`       | Leaves searching, sorting and paginating to you.                     |
| `total`                  | `number`                        | -             | The number of rows on all pages, with `manual`.                      |
| `labels`                 | `BoDataTableLabels`             | English       | The texts of the search field, the menu, the buttons and the status. |
| `loading`                | `boolean`                       | `false`       | Shows a loading row.                                                 |
| `caption`                | `string`                        | -             | The caption below the table.                                         |
| `footer`                 | `Record<string, unknown>`       | -             | The values of the footer row.                                        |
| `striped`                | `boolean`                       | `false`       | Gives every other row a muted background.                            |
| `bordered`               | `boolean`                       | `false`       | Separates the cells with vertical borders.                           |
| `actions`                | `BoTableAction[]`               | `[]`          | The buttons in the actions column of every row.                      |
| `actionsLabel`           | `string`                        | `'Actions'`   | The header text of the actions column.                               |
| `ariaLabel`              | `string`                        | -             | The accessible name of the table.                                    |
| `id`                     | `string`                        | Autogenerated | The id of the element.                                               |
| `dataTestId`             | `string`                        | Autogenerated | The data test id of the element.                                     |

### `BoDataTableColumn`

A [`BoTableColumn`](./table#botablecolumn) with these fields:

| Field        | Type      | Default | Description                                           |
| ------------ | --------- | ------- | ----------------------------------------------------- |
| `hideable`   | `boolean` | `true`  | If `false`, the columns menu doesn't list the column. |
| `searchable` | `boolean` | `true`  | If `false`, the search ignores the column.            |

### Slots

| Name           | Props                     | Description                                            |
| -------------- | ------------------------- | ------------------------------------------------------ |
| `toolbar`      | `{ search, selected }`    | Content between the search field and the columns menu. |
| `cell-{key}`   | `{ value, row, index }`   | The content of a cell in the `key` column.             |
| `footer-{key}` | `{ value }`               | The content of the footer cell in that column.         |
| `actions`      | `{ actions, row, index }` | The content of a row's actions cell.                   |
| `empty`        | -                         | The message if no row matches.                         |
| `loading`      | -                         | The text of the loading row.                           |
