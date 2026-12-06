---
title: Table
description: Zeige Datenzeilen in ausgerichteten Spalten an, mit Sortierung, Auswahl, Zeilenaktionen sowie Leer- und Ladezuständen.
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

Verwende `bo-table`, um Datenzeilen in Spalten anzuzeigen. Du beschreibst die Spalten und übergibst die Zeilen; die Tabelle rendert die Kopfzeile, den Tabellenkörper und eine optionale Fußzeile. Sie hat 40px hohe Kopfzeilen, 8px Innenabstand in den Zellen, einen Rahmen unter jeder Zeile und beim Darüberfahren einen gedämpften Hintergrund.

Für eine Tabelle mit Suchfeld, Seiten und einem Spaltenmenü verwendest du [`bo-data-table`](./data-table).

Die Tabelle besteht aus `div`-Elementen mit ARIA-Tabellenrollen (`table`, `rowgroup`, `row`, `columnheader` und `cell`). Sie ist ein einziges CSS-Grid: Die Tabelle legt die Spalten-Tracks fest, und jede Zeile verwendet ein Subgrid, sodass Spaltenköpfe, Zellen und Fußzeilenzellen immer bündig sind.

## Grundlegende Verwendung {#basic-usage}

Übergib `columns` und `rows`. Der `key` jeder Spalte benennt die Zeileneigenschaft, die die Spalte anzeigt. Füge eine `caption` hinzu, um die Tabelle zu beschreiben. Die Tabellenbeschriftung wird unter der Tabelle angezeigt und gibt ihr ihren zugänglichen Namen. Wenn du keine sichtbare Tabellenbeschriftung möchtest, setze stattdessen `aria-label`.

<ExampleFrame :code="basicExample">
<bo-table
  :columns="columns"
  :rows="rows"
  caption="A list of your recent invoices."
/>
</ExampleFrame>

## Streifen und Rahmen {#stripes-and-borders}

Setze `striped`, damit jede zweite Zeile im Tabellenkörper einen gedämpften Hintergrund erhält. So können Benutzer einer Zeile in einer breiten Tabelle leichter folgen. Setze `bordered`, um die Zellen durch senkrechte Linien zu trennen. Setze `outlined`, um einen abgerundeten Rahmen um die Tabelle zu zeichnen. Du kannst alle drei kombinieren.

<ExampleFrame :code="appearanceExample">
  <div class="grid w-full gap-6">
    <bo-table :columns="columns" :rows="rows" striped outlined aria-label="Invoices, striped" />
    <bo-table :columns="columns" :rows="rows" bordered outlined aria-label="Invoices, bordered" />
  </div>
</ExampleFrame>

## Spalten {#columns}

Jede Spalte nimmt einen `key`, ein `label` und diese optionalen Felder an:

- `align`: richtet den Spaltenkopf und die Zellen an `start`, `center` oder `end` aus. Verwende `end` für Zahlen.
- `width`: legt die Spaltenbreite fest. Ein String ist ein CSS-Grid-Track, etwa `'100px'`, `'auto'`, `'minmax(8rem, 1fr)'` oder `'2fr'`. Eine Zahl ist ein relativer Anteil am freien Platz, sodass Spalten mit `20` und `80` ihn im Verhältnis eins zu vier aufteilen. Wenn du keine Breite festlegst, passt sich die Spalte ihrem Inhalt an und teilt den verbleibenden Platz mit den anderen `auto`-Spalten.
- `sortable`, `compare` und `truncate`: siehe [Sortierung und Auswahl](#sorting-and-selection) und [Langer Inhalt](#long-content).

Die Spalten der Beispiele auf dieser Seite sehen so aus:

```ts
const columns = [
	{ key: 'invoice', label: 'Invoice', width: '100px' },
	{ key: 'status', label: 'Status' },
	{ key: 'method', label: 'Method' },
	{ key: 'amount', label: 'Amount', align: 'end' },
];
```

Zellen brechen nicht um. Wenn die Spalten nicht passen, scrollt die Tabelle seitlich.

## Zellen-Slots {#cell-slots}

Um eigenen Inhalt in einer Spalte zu rendern, verwende den Slot `cell-{key}`. Er erhält den Zellenwert `value`, die Zeile `row` und den `index` der Zeile in `rows`.

<ExampleFrame :code="cellsExample">
<bo-table :columns="columns" :rows="rows" aria-label="Invoices">
  <template #cell-status="{ value }">
    <bo-badge :label="String(value)" :variant="statusVariant(String(value))" />
  </template>
</bo-table>
</ExampleFrame>

## Fußzeile {#footer}

Um eine Fußzeile hinzuzufügen, übergib `footer` mit Werten, die nach Spaltenschlüssel zugeordnet sind, zum Beispiel eine Summe. Spalten ohne Wert bleiben leer. Um eigenen Fußzeileninhalt zu rendern, verwende den Slot `footer-{key}`.

<ExampleFrame :code="footerExample">
<bo-table
  :columns="columns"
  :rows="rows"
  :footer="{ invoice: 'Total', amount: '$1,750.00' }"
  caption="A list of your recent invoices."
/>
</ExampleFrame>

## Zeilenaktionen {#row-actions}

Übergib `actions`, um am Ende jeder Zeile eine Aktionsspalte hinzuzufügen. Jede Aktion wird als Button gerendert. Standardmäßig ist das ein kleiner Ghost-Button. Wenn die Aktion ein `icon` hat, zeigt der Button nur das Icon und verwendet `label` als zugänglichen Namen. Setze `variant: 'destructive'` für Aktionen, die Daten löschen, und `kind` für einen anderen Button-Stil. Wenn jemand auf den Button klickt, erhält `onClick` die Zeile und ihren Index in `rows`.

<ExampleFrame :code="actionsExample">
  <div class="grid w-full justify-items-start gap-3">
  <bo-table :columns="columns" :rows="rows" :actions="actions" aria-label="Invoices" />
  <p>{{ actionMessage }}</p>
  </div>
</ExampleFrame>

Um eigenen Inhalt in der Aktionsspalte zu rendern, verwende den Slot `actions`. Er erhält `actions`, `row` und `index`. Wenn du den Slot verwendest, rendert die Tabelle die Aktionsspalte auch dann, wenn `actions` leer ist.

## Sortierung und Auswahl {#sorting-and-selection}

Setze `sortable: true` für eine Spalte, um ihren Spaltenkopf zu einem Sortier-Button zu machen. Klicks darauf sortieren die Zeilen erst aufsteigend, dann absteigend und stellen dann die ursprüngliche Reihenfolge wieder her. Binde den Sortierzustand mit `v-model:sort`; sein Wert ist `{ key, direction }` oder `null`. Die Tabelle vergleicht Zahlen nach ihrem Wert und andere Werte als Text. Um eine Spalte anders zu sortieren, gib ihr eine `compare`-Funktion. Wenn du die Daten selbst sortierst, zum Beispiel auf einem Server, setze `manualSort`, damit die Tabelle die Reihenfolge von `rows` beibehält.

Setze `selectable`, um eine Checkbox-Spalte hinzuzufügen. Die Checkbox im Spaltenkopf wählt alle Zeilen aus oder hebt die Auswahl auf. Binde die Schlüssel der ausgewählten Zeilen mit `v-model:selected`. Setze `rowKey` auf die Zeileneigenschaft, die eine Zeile identifiziert; andernfalls verwendet die Tabelle den Index der Zeile in `rows`. Ausgewählte Zeilen haben einen gedämpften Hintergrund.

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

## Langer Inhalt {#long-content}

Wenn du `truncate: true` für eine Spalte setzt, enden lange Werte mit einem Auslassungszeichen, statt die Spalte zu verbreitern, und der vollständige Wert wird als Tooltip angezeigt. Gib der Spalte eine Breite, die schrumpfen kann, etwa `'minmax(0, 1fr)'`.

<ExampleFrame :code="truncateExample">
<bo-table :columns="truncateColumns" :rows="longRows" aria-label="Customers" />
</ExampleFrame>

## Leerer Zustand {#empty-state}

Wenn `rows` leer ist, zeigt die Tabelle eine Zeile mit `No results.` über alle Spalten. Um eine andere Meldung anzuzeigen, verwende den Slot `empty`.

<ExampleFrame :code="emptyExample">
<bo-table :columns="columns" :rows="emptyRows" aria-label="Invoices">
  <template #empty>No invoices match this filter.</template>
</bo-table>
</ExampleFrame>

## Ladezustand {#loading-state}

Wenn du `loading` setzt, zeigt die Tabelle statt der Zeilen des Tabellenkörpers eine Ladezeile an und setzt `aria-busy="true"`. Der Tabellenkörper behält die Höhe der Zeilen, die er ersetzt, und die Spalten behalten ihre Breite, sodass sich weder die Spaltenköpfe noch der Inhalt unter der Tabelle verschieben. Um den Text `Loading…` zu ändern, verwende den Slot `loading`.

<ExampleFrame :code="loadingExample">
  <div class="grid w-full justify-items-start gap-3">
  <bo-table :columns="columns" :rows="rows" :loading="loading" outlined aria-label="Invoices" />
  <bo-button kind="outline" @click="loading = !loading">Toggle loading</bo-button>
  </div>
</ExampleFrame>

## Horizontales Scrollen {#horizontal-scrolling}

Die Tabelle füllt ihren Container. Wenn die Spalten breiter als der Container sind, scrollt die Tabelle seitlich, und Kopfzeile, Tabellenkörper und Fußzeile scrollen gemeinsam.

<ExampleFrame :code="overflowExample">
<div style="max-width: 320px">
  <bo-table :columns="columns" :rows="rows" outlined aria-label="Invoices" />
</div>
</ExampleFrame>

## Barrierefreiheit {#accessibility}

- Gib jeder Tabelle mit `caption` oder `aria-label` einen Namen.
- Sortier-Buttons sind echte Buttons, und der Kopf der sortierten Spalte hat `aria-sort`.
- Die Auswahl-Checkboxen heißen `Select all rows` sowie `Select row 1`, `Select row 2` und so weiter.
- Aktions-Buttons, die nur ein Icon zeigen, verwenden das `label` oder `ariaLabel` der Aktion als Namen. Wenn mehrere Zeilen dieselbe Aktion haben, nimm die Zeile in `ariaLabel` auf, damit jeder Button einen eindeutigen Namen hat.

## API-Referenz {#api-reference}

### Props {#props}

| Prop           | Typ                             | Standardwert        | Beschreibung                                                                                                                                               |
| -------------- | ------------------------------- | ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `id`           | `string`                        | Automatisch erzeugt | Die ID der Tabelle.                                                                                                                                        |
| `dataTestId`   | `string`                        | Automatisch erzeugt | Die Test-ID der Tabelle.                                                                                                                                   |
| `columns`      | `BoTableColumn[]`               | Erforderlich        | Die Spalten in Anzeigereihenfolge.                                                                                                                         |
| `rows`         | `Record<string, unknown>[]`     | Erforderlich        | Die Zeilen. Jede Zeile enthält ihre Werte unter den Spaltenschlüsseln.                                                                                     |
| `caption`      | `string`                        | -                   | Die Tabellenbeschriftung unter der Tabelle. Sie benennt auch die Tabelle.                                                                                  |
| `footer`       | `Record<string, unknown>`       | -                   | Die Werte der Fußzeile, nach Spaltenschlüssel zugeordnet.                                                                                                  |
| `striped`      | `boolean`                       | `false`             | Bei `true` hat jede zweite Zeile im Tabellenkörper einen gedämpften Hintergrund.                                                                           |
| `bordered`     | `boolean`                       | `false`             | Bei `true` sind die Zellen durch vertikale Rahmen getrennt.                                                                                                |
| `outlined`     | `boolean`                       | `false`             | Bei `true` hat die Tabelle einen abgerundeten Rahmen.                                                                                                      |
| `loading`      | `boolean`                       | `false`             | Bei `true` zeigt die Tabelle eine Ladezeile an und setzt `aria-busy`.                                                                                      |
| `selectable`   | `boolean`                       | `false`             | Bei `true` beginnt jede Zeile mit einer Auswahl-Checkbox.                                                                                                  |
| `rowKey`       | `string \| (row, index) => key` | -                   | Die Zeileneigenschaft, die eine Zeile in `selected` identifiziert, oder eine Funktion, die den Schlüssel zurückgibt. Standardmäßig ist es der Zeilenindex. |
| `selected`     | `(string \| number)[]`          | `[]`                | Die Schlüssel der ausgewählten Zeilen. Binde sie mit `v-model:selected`.                                                                                   |
| `sort`         | `BoTableSort \| null`           | `null`              | Die sortierte Spalte und die Richtung. Binde sie mit `v-model:sort`.                                                                                       |
| `manualSort`   | `boolean`                       | `false`             | Bei `true` ordnet die Tabelle `rows` nicht neu, wenn sich die Sortierung ändert.                                                                           |
| `ariaLabel`    | `HTMLAttributes['aria-label']`  | -                   | Der zugängliche Name der Tabelle.                                                                                                                          |
| `actions`      | `BoTableAction[]`               | `[]`                | Die Buttons in der Aktionsspalte jeder Zeile.                                                                                                              |
| `actionsLabel` | `string`                        | `'Actions'`         | Der Kopftext der Aktionsspalte.                                                                                                                            |

### Events {#events}

| Event             | Payload                | Beschreibung                                                       |
| ----------------- | ---------------------- | ------------------------------------------------------------------ |
| `update:sort`     | `BoTableSort \| null`  | Die Sortierung hat sich über einen Button im Spaltenkopf geändert. |
| `update:selected` | `(string \| number)[]` | Die Auswahl hat sich über eine Checkbox geändert.                  |

### `BoTableColumn` {#botablecolumn}

| Feld       | Typ                            | Standardwert | Beschreibung                                                                |
| ---------- | ------------------------------ | ------------ | --------------------------------------------------------------------------- |
| `key`      | `string`                       | Erforderlich | Die Zeileneigenschaft, die die Spalte anzeigt.                              |
| `label`    | `string`                       | Erforderlich | Der Kopftext.                                                               |
| `align`    | `'start' \| 'center' \| 'end'` | `'start'`    | Die Ausrichtung des Spaltenkopfs und der Zellen.                            |
| `width`    | `number \| string`             | `'auto'`     | Die Breite: ein Grid-Track oder eine Zahl für einen Anteil am freien Platz. |
| `sortable` | `boolean`                      | `false`      | Bei `true` sortiert der Spaltenkopf die Zeilen nach dieser Spalte.          |
| `compare`  | `(a, b) => number`             | -            | Die Funktion, die beim Sortieren nach dieser Spalte zwei Zeilen vergleicht. |
| `truncate` | `boolean`                      | `false`      | Bei `true` enden lange Werte mit einem Auslassungszeichen.                  |

### `BoTableAction` {#botableaction}

| Feld        | Typ                    | Standardwert  | Beschreibung                                                               |
| ----------- | ---------------------- | ------------- | -------------------------------------------------------------------------- |
| `label`     | `string`               | Erforderlich  | Der Button-Text oder der zugängliche Name eines Icon-Buttons.              |
| `ariaLabel` | `string`               | -             | Der zugängliche Name, falls er von `label` abweichen muss.                 |
| `icon`      | `Icon`                 | -             | Das Icon. Wenn du es setzt, zeigt der Button nur das Icon.                 |
| `variant`   | `BoButtonVariant`      | `'secondary'` | Die Farbvariante des Buttons.                                              |
| `kind`      | `BoButtonKind`         | `'ghost'`     | Die Art des Buttons.                                                       |
| `disabled`  | `boolean`              | `false`       | Bei `true` ist der Button deaktiviert.                                     |
| `onClick`   | `(row, index) => void` | -             | Die Funktion, die mit der Zeile und ihrem Index in `rows` ausgeführt wird. |

### Slots {#slots}

| Name           | Props                     | Beschreibung                                    |
| -------------- | ------------------------- | ----------------------------------------------- |
| `cell-{key}`   | `{ value, row, index }`   | Der Inhalt einer Zelle in der Spalte `key`.     |
| `footer-{key}` | `{ value }`               | Der Inhalt der Fußzeilenzelle in dieser Spalte. |
| `actions`      | `{ actions, row, index }` | Der Inhalt der Aktionszelle einer Zeile.        |
| `empty`        | -                         | Die Meldung der leeren Zeile.                   |
| `loading`      | -                         | Der Text der Ladezeile.                         |
