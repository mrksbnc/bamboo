---
title: Data Table
description: Zeige Datenzeilen zum Durchsuchen, Sortieren, Auswählen und Paginieren an.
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

Verwende `bo-data-table` für eine Liste von Datensätzen, die Benutzer durchsuchen, sortieren, auswählen oder seitenweise durchblättern. Die Komponente ordnet eine Toolbar und Seiten-Buttons um eine [`bo-table`](./table) an. Um wenige Zeilen ohne diese Teile anzuzeigen, verwende `bo-table`.

## Grundlegende Verwendung {#basic-usage}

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

Wenn sich die Seite ändert, behält die Datentabelle ihre Höhe, sodass die Schaltflächen zum Blättern auf einer Seite mit weniger Zeilen an ihrem Platz bleiben. Damit auch die Spalten an ihrem Platz bleiben, gib jeder Spalte eine `width`.

## Zellen und Aktionen {#cells-and-actions}

Die Slots `cell-{key}`, `footer-{key}`, `actions`, `empty` und `loading` sowie die Prop `actions` funktionieren wie die von `bo-table`. Die Suche vergleicht die Werte der Zeilen, nicht den Inhalt der Slots.

<ExampleFrame :code="cellExample">
  <bo-data-table class="w-full" :columns="columns" :rows="rows" :page-size="3" :column-toggle="false" aria-label="Invoices">
    <template #cell-status="{ value }"><bo-badge :label="String(value)" :variant="statusVariant(String(value))" /></template>
    <template #cell-amount="{ value }">{{ Number(value).toFixed(2) }} €</template>
  </bo-data-table>
</ExampleFrame>

## Daten von einem Server {#data-from-a-server}

Setze `manual`, wenn ein Server die Daten durchsucht, sortiert und paginiert. Übergib die Zeilen der aktuellen Seite als `rows` und die Anzahl aller Zeilen als `total`, und lade neue Zeilen, wenn sich `search`, `sort` oder `page` ändert.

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

## Barrierefreiheit {#accessibility}

- Gib der Tabelle mit `caption` oder `aria-label` einen Namen.
- Das Suchfeld erhält seinen Namen durch die Beschriftung `search`. Die Seite und die Anzahl der ausgewählten Zeilen werden angekündigt, wenn sie sich ändern.
- Das Spaltenmenü ist ein Menü aus Checkbox-Elementen. Die letzte sichtbare Spalte lässt sich nicht ausblenden.
- Informationen zur Tabelle selbst findest du unter [Table](./table#accessibility).

## API-Referenz {#api-reference}

### Props {#props}

| Prop                     | Typ                             | Standardwert        | Beschreibung                                                                       |
| ------------------------ | ------------------------------- | ------------------- | ---------------------------------------------------------------------------------- |
| `columns`                | `BoDataTableColumn[]`           | Erforderlich        | Die Spalten in Anzeigereihenfolge.                                                 |
| `rows`                   | `Record<string, unknown>[]`     | Erforderlich        | Die Zeilen. Jede Zeile enthält ihre Werte unter den Spaltenschlüsseln.             |
| `rowKey`                 | `string \| (row, index) => key` | -                   | Identifiziert eine Zeile in `selected`. Standardmäßig ist es der Index in `rows`.  |
| `searchable`             | `boolean`                       | `true`              | Zeigt das Suchfeld an.                                                             |
| `v-model:search`         | `string`                        | `''`                | Der Suchtext.                                                                      |
| `filter`                 | `(row, search) => boolean`      | Jedes Wort          | Entscheidet, welche Zeilen übereinstimmen.                                         |
| `columnToggle`           | `boolean`                       | `true`              | Zeigt das Spaltenmenü an.                                                          |
| `v-model:hidden-columns` | `string[]`                      | `[]`                | Die Schlüssel der ausgeblendeten Spalten.                                          |
| `pageSize`               | `number`                        | `10`                | Die Anzahl der Zeilen pro Seite. `0` zeigt alle Zeilen.                            |
| `v-model:page`           | `number`                        | `1`                 | Die aktuelle Seite. Eine neue Suche oder Sortierreihenfolge setzt sie auf `1`.     |
| `v-model:sort`           | `BoTableSort \| null`           | `null`              | Die sortierte Spalte und die Richtung.                                             |
| `selectable`             | `boolean`                       | `false`             | Fügt jeder Zeile eine Checkbox hinzu und zeigt die Anzahl der ausgewählten Zeilen. |
| `v-model:selected`       | `(string \| number)[]`          | `[]`                | Die Schlüssel der ausgewählten Zeilen auf allen Seiten.                            |
| `manual`                 | `boolean`                       | `false`             | Überlässt dir das Durchsuchen, Sortieren und Paginieren.                           |
| `total`                  | `number`                        | -                   | Die Anzahl der Zeilen auf allen Seiten, mit `manual`.                              |
| `labels`                 | `BoDataTableLabels`             | Englisch            | Die Texte des Suchfelds, des Menüs, der Buttons und des Status.                    |
| `loading`                | `boolean`                       | `false`             | Zeigt eine Ladezeile an.                                                           |
| `caption`                | `string`                        | -                   | Die Tabellenbeschriftung unter der Tabelle.                                        |
| `footer`                 | `Record<string, unknown>`       | -                   | Die Werte der Fußzeile.                                                            |
| `striped`                | `boolean`                       | `false`             | Gibt jeder zweiten Zeile einen gedämpften Hintergrund.                             |
| `bordered`               | `boolean`                       | `false`             | Trennt die Zellen durch vertikale Rahmen.                                          |
| `actions`                | `BoTableAction[]`               | `[]`                | Die Buttons in der Aktionsspalte jeder Zeile.                                      |
| `actionsLabel`           | `string`                        | `'Actions'`         | Der Kopftext der Aktionsspalte.                                                    |
| `ariaLabel`              | `string`                        | -                   | Der zugängliche Name der Tabelle.                                                  |
| `id`                     | `string`                        | Automatisch erzeugt | Die ID des Elements.                                                               |
| `dataTestId`             | `string`                        | Automatisch erzeugt | Die Test-ID des Elements.                                                          |

### `BoDataTableColumn` {#bodatatablecolumn}

Eine [`BoTableColumn`](./table#botablecolumn) mit diesen Feldern:

| Feld         | Typ       | Standardwert | Beschreibung                                             |
| ------------ | --------- | ------------ | -------------------------------------------------------- |
| `hideable`   | `boolean` | `true`       | Bei `false` listet das Spaltenmenü die Spalte nicht auf. |
| `searchable` | `boolean` | `true`       | Bei `false` ignoriert die Suche die Spalte.              |

### Slots {#slots}

| Name           | Props                     | Beschreibung                                      |
| -------------- | ------------------------- | ------------------------------------------------- |
| `toolbar`      | `{ search, selected }`    | Inhalt zwischen dem Suchfeld und dem Spaltenmenü. |
| `cell-{key}`   | `{ value, row, index }`   | Der Inhalt einer Zelle in der Spalte `key`.       |
| `footer-{key}` | `{ value }`               | Der Inhalt der Fußzeilenzelle in dieser Spalte.   |
| `actions`      | `{ actions, row, index }` | Der Inhalt der Aktionszelle einer Zeile.          |
| `empty`        | -                         | Die Meldung, wenn keine Zeile übereinstimmt.      |
| `loading`      | -                         | Der Text der Ladezeile.                           |
