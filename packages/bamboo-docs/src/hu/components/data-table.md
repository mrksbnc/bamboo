---
title: Data Table
description: Adatsorok keresése, rendezése, kijelölése és lapozása.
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

A `bo-data-table` komponenst olyan rekordlistákhoz használd, amelyekben a felhasználók keresnek, rendeznek, kijelölnek vagy lapoznak. Egy [`bo-table`](./table) köré eszköztárat és lapozógombokat helyez. Ha csak néhány sort szeretnél megjeleníteni ezek nélkül, használd a `bo-table` komponenst.

## Alapvető használat {#basic-usage}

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

Lapozáskor az adattábla megtartja a magasságát, így a lapozógombok a kevesebb sort tartalmazó oldalon is a helyükön maradnak. Ha az oszlopokat is a helyükön szeretnéd tartani, adj meg minden oszlopnak egy `width` értéket.

## Cellák és műveletek {#cells-and-actions}

A `cell-{key}`, a `footer-{key}`, az `actions`, az `empty` és a `loading` slot, valamint az `actions` prop ugyanúgy működik, mint a `bo-table` esetében. A keresés a sorok értékeit hasonlítja össze, nem a slotok tartalmát.

<ExampleFrame :code="cellExample">
  <bo-data-table class="w-full" :columns="columns" :rows="rows" :page-size="3" :column-toggle="false" aria-label="Invoices">
    <template #cell-status="{ value }"><bo-badge :label="String(value)" :variant="statusVariant(String(value))" /></template>
    <template #cell-amount="{ value }">{{ Number(value).toFixed(2) }} €</template>
  </bo-data-table>
</ExampleFrame>

## Adatok szerverről {#data-from-a-server}

Ha az adatok keresését, rendezését és lapozását egy szerver végzi, állítsd be a `manual` propot. Az aktuális oldal sorait a `rows`, az összes sor számát a `total` propban add át, és töltsön be új sorokat, amikor a `search`, a `sort` vagy a `page` értéke megváltozik.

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

## Akadálymentesség {#accessibility}

- Adj nevet a táblázatnak a `caption` proppal vagy az `aria-label` attribútummal.
- A keresőmező nevét a `search` címke adja. Az oldal és a kijelölt sorok számának változását a képernyőolvasók bejelentik.
- Az oszlopmenü jelölőnégyzet-elemekből álló menü. Az utolsó látható oszlop nem rejthető el.
- Magáról a táblázatról a [Table](./table#accessibility) oldalon olvashatsz.

## API-referencia {#api-reference}

### Propok {#props}

| Prop                     | Típus                           | Alapértelmezett        | Leírás                                                                                         |
| ------------------------ | ------------------------------- | ---------------------- | ---------------------------------------------------------------------------------------------- |
| `columns`                | `BoDataTableColumn[]`           | Kötelező               | Az oszlopok megjelenítési sorrendben.                                                          |
| `rows`                   | `Record<string, unknown>[]`     | Kötelező               | A sorok. Minden sor az oszlopkulcsok alatt tárolja az értékeit.                                |
| `rowKey`                 | `string \| (row, index) => key` | -                      | Azonosítja a sort a `selected` listában. Alapértelmezés szerint a sor indexe a `rows` tömbben. |
| `searchable`             | `boolean`                       | `true`                 | Megjeleníti a keresőmezőt.                                                                     |
| `v-model:search`         | `string`                        | `''`                   | A keresett szöveg.                                                                             |
| `filter`                 | `(row, search) => boolean`      | Minden szó             | Eldönti, mely sorok egyeznek.                                                                  |
| `columnToggle`           | `boolean`                       | `true`                 | Megjeleníti az oszlopmenüt.                                                                    |
| `v-model:hidden-columns` | `string[]`                      | `[]`                   | A rejtett oszlopok kulcsai.                                                                    |
| `pageSize`               | `number`                        | `10`                   | Az egy oldalon megjelenő sorok száma. A `0` az összes sort megjeleníti.                        |
| `v-model:page`           | `number`                        | `1`                    | Az aktuális oldal. Új keresés vagy rendezési sorrend esetén az értéke `1` lesz.                |
| `v-model:sort`           | `BoTableSort \| null`           | `null`                 | A rendezett oszlop és a rendezés iránya.                                                       |
| `selectable`             | `boolean`                       | `false`                | Minden sorhoz jelölőnégyzetet ad, és megjeleníti a kijelölt sorok számát.                      |
| `v-model:selected`       | `(string \| number)[]`          | `[]`                   | Az összes oldalon kijelölt sorok kulcsai.                                                      |
| `manual`                 | `boolean`                       | `false`                | A keresést, a rendezést és a lapozást az alkalmazásra bízza.                                   |
| `total`                  | `number`                        | -                      | Az összes oldal sorainak száma `manual` esetén.                                                |
| `labels`                 | `BoDataTableLabels`             | Angol                  | A keresőmező, a menü, a gombok és az állapot szövegei.                                         |
| `loading`                | `boolean`                       | `false`                | Betöltési sort jelenít meg.                                                                    |
| `caption`                | `string`                        | -                      | A táblázat alatti felirat.                                                                     |
| `footer`                 | `Record<string, unknown>`       | -                      | A láblécsor értékei.                                                                           |
| `striped`                | `boolean`                       | `false`                | Minden második sornak visszafogott hátteret ad.                                                |
| `bordered`               | `boolean`                       | `false`                | Függőleges szegélyekkel választja el a cellákat.                                               |
| `actions`                | `BoTableAction[]`               | `[]`                   | A műveletek oszlopában minden sorban megjelenő gombok.                                         |
| `actionsLabel`           | `string`                        | `'Actions'`            | A műveletek oszlopának fejlécszövege.                                                          |
| `ariaLabel`              | `string`                        | -                      | A táblázat akadálymentes neve.                                                                 |
| `id`                     | `string`                        | Automatikusan generált | Az elem azonosítója.                                                                           |
| `dataTestId`             | `string`                        | Automatikusan generált | Az elem teszt azonosítója.                                                                     |

### `BoDataTableColumn` {#bodatatablecolumn}

Egy [`BoTableColumn`](./table#botablecolumn), a következő mezőkkel kiegészítve:

| Mező         | Típus     | Alapértelmezett | Leírás                                                    |
| ------------ | --------- | --------------- | --------------------------------------------------------- |
| `hideable`   | `boolean` | `true`          | Ha `false`, az oszlopmenü nem listázza az oszlopot.       |
| `searchable` | `boolean` | `true`          | Ha `false`, a keresés figyelmen kívül hagyja az oszlopot. |

### Slotok {#slots}

| Név            | Propok                    | Leírás                                          |
| -------------- | ------------------------- | ----------------------------------------------- |
| `toolbar`      | `{ search, selected }`    | A keresőmező és az oszlopmenü közötti tartalom. |
| `cell-{key}`   | `{ value, row, index }`   | Egy cella tartalma a `key` oszlopban.           |
| `footer-{key}` | `{ value }`               | Az adott oszlop láblécellájának tartalma.       |
| `actions`      | `{ actions, row, index }` | Egy sor műveletcellájának tartalma.             |
| `empty`        | -                         | Az üzenet, ha egyetlen sor sem egyezik.         |
| `loading`      | -                         | A betöltési sor szövege.                        |
