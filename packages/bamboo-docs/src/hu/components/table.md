---
title: Table
description: Adatsorok megjelenítése igazított oszlopokban, rendezéssel, kijelöléssel, sorműveletekkel, valamint üres és betöltési állapottal.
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

A `bo-table` komponenssel adatsorokat jeleníthetsz meg oszlopokban. Leírja az oszlopokat és átadja a sorokat, a táblázat pedig rendereli a fejlécet, a törzset és egy opcionális láblécet. A fejlécek 40 px magasak, a cellák belső margója 8 px, minden sor alatt szegély van, rámutatáskor pedig a sor visszafogott hátteret kap.

Keresőmezővel, lapozással és oszlopmenüvel rendelkező táblázathoz használd a [`bo-data-table`](./data-table) komponenst.

A táblázat ARIA-táblázatszerepkörökkel (`table`, `rowgroup`, `row`, `columnheader` és `cell`) ellátott `div` elemekből épül fel. Egyetlen CSS-rácsból áll: a táblázat határozza meg az oszlopsávokat, és minden sor subgridet használ, így a fejlécek, a cellák és a láblécellák mindig egy vonalba kerülnek.

## Alapvető használat {#basic-usage}

Add át a `columns` és a `rows` propot. Az egyes oszlopok `key` értéke annak a sortulajdonságnak a neve, amelyet az oszlop megjelenít. A táblázat leírásához adj meg egy `caption` értéket. A felirat a táblázat alatt jelenik meg, és ez adja a táblázat akadálymentes nevét. Ha nem szeretnél látható feliratot, állítsd be helyette az `aria-label` attribútumot.

<ExampleFrame :code="basicExample">
<bo-table
  :columns="columns"
  :rows="rows"
  caption="A list of your recent invoices."
/>
</ExampleFrame>

## Csíkozás és szegélyek {#stripes-and-borders}

A `striped` beállításával a táblázattörzs minden második sora visszafogott hátteret kap, így széles táblázatban is könnyebb követni egy sort. A `bordered` beállításával függőleges szegélyek választják el a cellákat. Az `outlined` beállításával lekerekített szegélyt rajzolhatsz a táblázat köré. Mindhármat kombinálhatod.

<ExampleFrame :code="appearanceExample">
  <div class="grid w-full gap-6">
    <bo-table :columns="columns" :rows="rows" striped outlined aria-label="Invoices, striped" />
    <bo-table :columns="columns" :rows="rows" bordered outlined aria-label="Invoices, bordered" />
  </div>
</ExampleFrame>

## Oszlopok {#columns}

Minden oszlop egy `key` és egy `label` értéket, valamint a következő opcionális mezőket fogadja:

- `align`: a fejlécet és a cellákat a `start`, a `center` vagy az `end` pozícióhoz igazítja. Számokhoz használd az `end` értéket.
- `width`: az oszlop szélességét állítja be. A karakterlánc egy CSS-rácssáv, például `'100px'`, `'auto'`, `'minmax(8rem, 1fr)'` vagy `'2fr'`. A szám a szabad hely relatív része, így a `20` és a `80` értékű oszlopok egy a négyhez arányban osztoznak rajta. Ha nem állítasz be szélességet, az oszlop a tartalmához igazodik, és a fennmaradó helyen a többi `auto` oszloppal osztozik.
- `sortable`, `compare` és `truncate`: lásd a [Rendezés és kijelölés](#sorting-and-selection) és a [Hosszú tartalom](#long-content) szakaszt.

Az oldal példáinak oszlopai így néznek ki:

```ts
const columns = [
	{ key: 'invoice', label: 'Invoice', width: '100px' },
	{ key: 'status', label: 'Status' },
	{ key: 'method', label: 'Method' },
	{ key: 'amount', label: 'Amount', align: 'end' },
];
```

A cellák tartalma nem tördelődik. Ha az oszlopok nem férnek el, a táblázat vízszintesen görgethető.

## Cellaslotok {#cell-slots}

Egy oszlop egyéni tartalmának rendereléséhez használd a `cell-{key}` slotot. A slot megkapja a cella értékét (`value`), a sort (`row`) és a sor indexét (`index`) a `rows` tömbben.

<ExampleFrame :code="cellsExample">
<bo-table :columns="columns" :rows="rows" aria-label="Invoices">
  <template #cell-status="{ value }">
    <bo-badge :label="String(value)" :variant="statusVariant(String(value))" />
  </template>
</bo-table>
</ExampleFrame>

## Lábléc {#footer}

Láblécsor hozzáadásához add át a `footer` propot oszlopkulcsok szerint megadott értékekkel, például egy összeggel. Az érték nélküli oszlopok üresek maradnak. Egyéni lábléctartalom rendereléséhez használd a `footer-{key}` slotot.

<ExampleFrame :code="footerExample">
<bo-table
  :columns="columns"
  :rows="rows"
  :footer="{ invoice: 'Total', amount: '$1,750.00' }"
  caption="A list of your recent invoices."
/>
</ExampleFrame>

## Sorműveletek {#row-actions}

Az `actions` prop átadásával minden sor végére műveletoszlopot adhatsz. Minden művelet gombként jelenik meg, alapértelmezés szerint kis ghost gombként. Ha a műveletnek van `icon` értéke, a gomb csak az ikont jeleníti meg, és a `label` értéket használja akadálymentes névként. Az adatokat törlő műveletekhez állítsd be a `variant: 'destructive'` értéket, más gombstílushoz pedig a `kind` mezőt. Amikor valaki a gombra kattint, az `onClick` függvény megkapja a sort és annak indexét a `rows` tömbben.

<ExampleFrame :code="actionsExample">
  <div class="grid w-full justify-items-start gap-3">
  <bo-table :columns="columns" :rows="rows" :actions="actions" aria-label="Invoices" />
  <p>{{ actionMessage }}</p>
  </div>
</ExampleFrame>

Ha saját tartalmat szeretnél renderelni a műveletoszlopban, használd az `actions` slotot. A slot megkapja az `actions`, a `row` és az `index` értéket. Ha a slotot használod, a táblázat akkor is rendereli a műveletoszlopot, ha az `actions` üres.

## Rendezés és kijelölés {#sorting-and-selection}

Állítsd be egy oszlopon a `sortable: true` értéket, hogy a fejléce rendezőgombbá váljon. Kattintásra a táblázat a sorokat növekvő, majd csökkenő sorrendbe rendezi, végül visszaállítja az eredeti sorrendet. A rendezési állapotot a `v-model:sort` direktívával kösd; értéke `{ key, direction }` vagy `null`. A táblázat a számokat értékük szerint, a többi értéket szövegként hasonlítja össze. Ha egy oszlopot másképp szeretnél rendezni, adj meg neki egy `compare` függvényt. Ha az adatokat saját magad rendezed, például szerveren, állítsd be a `manualSort` propot, hogy a táblázat megtartsa a `rows` sorrendjét.

A `selectable` prop beállításával jelölőnégyzet-oszlopot adhatsz a táblázathoz. A fejlécben lévő jelölőnégyzet az összes sort kijelöli, vagy törli a kijelölésüket. A kijelölt sorok kulcsait a `v-model:selected` direktívával kösd. A `rowKey` propban add meg a sort azonosító sortulajdonságot; ha nem adod meg, a táblázat a sor `rows` tömbbeli indexét használja. A kijelölt sorok visszafogott hátteret kapnak.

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

## Hosszú tartalom {#long-content}

Ha egy oszlopon beállítod a `truncate: true` értéket, a hosszú értékek az oszlop kiszélesítése helyett három ponttal végződnek, a teljes érték pedig elemleírásként jelenik meg. Adj az oszlopnak zsugorodni képes szélességet, például `'minmax(0, 1fr)'`.

<ExampleFrame :code="truncateExample">
<bo-table :columns="truncateColumns" :rows="longRows" aria-label="Customers" />
</ExampleFrame>

## Üres állapot {#empty-state}

Ha a `rows` üres, a táblázat egyetlen, az összes oszlopon átívelő sort jelenít meg a `No results.` szöveggel. Más üzenet megjelenítéséhez használd az `empty` slotot.

<ExampleFrame :code="emptyExample">
<bo-table :columns="columns" :rows="emptyRows" aria-label="Invoices">
  <template #empty>No invoices match this filter.</template>
</bo-table>
</ExampleFrame>

## Betöltési állapot {#loading-state}

Ha beállítod a `loading` propot, a táblázat a törzs sorai helyett egy betöltési sort jelenít meg, és beállítja az `aria-busy="true"` attribútumot. A törzs megtartja a lecserélt sorok magasságát, az oszlopok pedig a szélességüket, így sem a fejlécek, sem a táblázat alatti tartalom nem mozdul el. A `Loading…` szöveg módosításához használd a `loading` slotot.

<ExampleFrame :code="loadingExample">
  <div class="grid w-full justify-items-start gap-3">
  <bo-table :columns="columns" :rows="rows" :loading="loading" outlined aria-label="Invoices" />
  <bo-button kind="outline" @click="loading = !loading">Toggle loading</bo-button>
  </div>
</ExampleFrame>

## Vízszintes görgetés {#horizontal-scrolling}

A táblázat kitölti a tárolóját. Ha az oszlopok szélesebbek a tárolónál, a táblázat vízszintesen görgethető, és a fejléc, a törzs és a lábléc együtt görög.

<ExampleFrame :code="overflowExample">
<div style="max-width: 320px">
  <bo-table :columns="columns" :rows="rows" outlined aria-label="Invoices" />
</div>
</ExampleFrame>

## Akadálymentesség {#accessibility}

- Adj minden táblázatnak nevet a `caption` proppal vagy az `aria-label` attribútummal.
- A rendezőgombok valódi gombok, a rendezett oszlop fejlécén pedig `aria-sort` attribútum van.
- A kijelölő jelölőnégyzetek neve `Select all rows`, illetve `Select row 1`, `Select row 2` és így tovább.
- A csak ikont tartalmazó műveletgombok a művelet `label` vagy `ariaLabel` értékét használják névként. Ha több sorban is ugyanaz a művelet szerepel, foglald bele a sort az `ariaLabel` értékébe, hogy minden gombnak egyedi neve legyen.

## API-referencia {#api-reference}

### Propok {#props}

| Prop           | Típus                           | Alapértelmezett        | Leírás                                                                                                                                 |
| -------------- | ------------------------------- | ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `id`           | `string`                        | Automatikusan generált | A táblázat azonosítója.                                                                                                                |
| `dataTestId`   | `string`                        | Automatikusan generált | A táblázat teszt azonosítója.                                                                                                          |
| `columns`      | `BoTableColumn[]`               | Kötelező               | Az oszlopok megjelenítési sorrendben.                                                                                                  |
| `rows`         | `Record<string, unknown>[]`     | Kötelező               | A sorok. Minden sor az oszlopkulcsok alatt tárolja az értékeit.                                                                        |
| `caption`      | `string`                        | -                      | A táblázat alatti felirat. Egyben a táblázat nevét is adja.                                                                            |
| `footer`       | `Record<string, unknown>`       | -                      | A láblécsor értékei oszlopkulcsok szerint.                                                                                             |
| `striped`      | `boolean`                       | `false`                | Ha `true`, a törzs minden második sora visszafogott hátteret kap.                                                                      |
| `bordered`     | `boolean`                       | `false`                | Ha `true`, a cellákat függőleges szegélyek választják el.                                                                              |
| `outlined`     | `boolean`                       | `false`                | Ha `true`, a táblázat körül lekerekített szegély van.                                                                                  |
| `loading`      | `boolean`                       | `false`                | Ha `true`, a táblázat betöltési sort jelenít meg, és beállítja az `aria-busy` attribútumot.                                            |
| `selectable`   | `boolean`                       | `false`                | Ha `true`, minden sor egy kijelölő jelölőnégyzettel kezdődik.                                                                          |
| `rowKey`       | `string \| (row, index) => key` | -                      | A sort a `selected` listában azonosító sortulajdonság, vagy egy függvény, amely visszaadja a kulcsot. Az alapértelmezett a sor indexe. |
| `selected`     | `(string \| number)[]`          | `[]`                   | A kijelölt sorok kulcsai. Kösd a `v-model:selected` direktívával.                                                                      |
| `sort`         | `BoTableSort \| null`           | `null`                 | A rendezett oszlop és a rendezés iránya. Kösd a `v-model:sort` direktívával.                                                           |
| `manualSort`   | `boolean`                       | `false`                | Ha `true`, a táblázat nem rendezi át a `rows` elemeit, amikor a rendezés megváltozik.                                                  |
| `ariaLabel`    | `HTMLAttributes['aria-label']`  | -                      | A táblázat akadálymentes neve.                                                                                                         |
| `actions`      | `BoTableAction[]`               | `[]`                   | A műveletoszlopban minden sorban megjelenő gombok.                                                                                     |
| `actionsLabel` | `string`                        | `'Actions'`            | A műveletoszlop fejlécszövege.                                                                                                         |

### Események {#events}

| Esemény           | Átadott érték          | Leírás                                         |
| ----------------- | ---------------------- | ---------------------------------------------- |
| `update:sort`     | `BoTableSort \| null`  | A rendezés egy fejlécgombbal megváltozott.     |
| `update:selected` | `(string \| number)[]` | A kijelölés egy jelölőnégyzettel megváltozott. |

### `BoTableColumn` {#botablecolumn}

| Mező       | Típus                          | Alapértelmezett | Leírás                                                                                |
| ---------- | ------------------------------ | --------------- | ------------------------------------------------------------------------------------- |
| `key`      | `string`                       | Kötelező        | Az oszlop által megjelenített sortulajdonság.                                         |
| `label`    | `string`                       | Kötelező        | A fejléc szövege.                                                                     |
| `align`    | `'start' \| 'center' \| 'end'` | `'start'`       | A fejléc és a cellák igazítása.                                                       |
| `width`    | `number \| string`             | `'auto'`        | A szélesség: egy rácssáv, vagy egy szám, amely a szabad hely egy részét jelöli.       |
| `sortable` | `boolean`                      | `false`         | Ha `true`, a fejléc e szerint az oszlop szerint rendezi a sorokat.                    |
| `compare`  | `(a, b) => number`             | -               | Az a függvény, amely e szerint az oszlop szerinti rendezéskor összehasonlít két sort. |
| `truncate` | `boolean`                      | `false`         | Ha `true`, a hosszú értékek három ponttal végződnek.                                  |

### `BoTableAction` {#botableaction}

| Mező        | Típus                  | Alapértelmezett | Leírás                                                                     |
| ----------- | ---------------------- | --------------- | -------------------------------------------------------------------------- |
| `label`     | `string`               | Kötelező        | A gomb szövege, vagy az ikongomb akadálymentes neve.                       |
| `ariaLabel` | `string`               | -               | Az akadálymentes név, ha el kell térnie a `label` értékétől.               |
| `icon`      | `Icon`                 | -               | Az ikon. Ha beállítod, a gomb csak az ikont jeleníti meg.                  |
| `variant`   | `BoButtonVariant`      | `'secondary'`   | A gomb színváltozata.                                                      |
| `kind`      | `BoButtonKind`         | `'ghost'`       | A gomb fajtája.                                                            |
| `disabled`  | `boolean`              | `false`         | Ha `true`, a gomb letiltott.                                               |
| `onClick`   | `(row, index) => void` | -               | Az a függvény, amely a sorral és annak a `rows` tömbbeli indexével fut le. |

### Slotok {#slots}

| Név            | Propok                    | Leírás                                    |
| -------------- | ------------------------- | ----------------------------------------- |
| `cell-{key}`   | `{ value, row, index }`   | Egy cella tartalma a `key` oszlopban.     |
| `footer-{key}` | `{ value }`               | Az adott oszlop láblécellájának tartalma. |
| `actions`      | `{ actions, row, index }` | Egy sor műveletcellájának tartalma.       |
| `empty`        | -                         | Az üres sor üzenete.                      |
| `loading`      | -                         | A betöltési sor szövege.                  |
