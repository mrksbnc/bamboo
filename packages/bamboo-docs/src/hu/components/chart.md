---
title: Chart
description: Reszponzív SVG-diagramok gyakori adatvizualizációkhoz.
category: display
tags:
  - chart
  - data
  - visualization
outline: deep
---

<script setup lang="ts">
import { BoChart } from '@mrksbnc/bamboo-vue';

const lineExample = `<bo-chart
  type="line"
  :labels="['Jan', 'Feb', 'Mar', 'Apr']"
  :series="[{ name: 'Revenue', data: [18, 26, 22, 34] }]"
  title="Monthly revenue"
/>`;

const comparisonExample = `<bo-chart
  type="bar"
  :labels="['Q1', 'Q2', 'Q3', 'Q4']"
  :series="[
    { name: 'Current year', data: [42, 58, 64, 78] },
    { name: 'Previous year', data: [36, 49, 57, 63] }
  ]"
  title="Quarterly comparison"
/>`;

const shareExample = `<bo-chart
  type="donut"
  :labels="['Desktop', 'Mobile', 'Tablet']"
  :series="[{ name: 'Traffic', data: [58, 32, 10] }]"
  title="Traffic sources"
/>`;

const formatExample = `<bo-chart
  type="area"
  :labels="['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']"
  :series="[
    { name: 'Desktop', data: [186, 305, 237, 73, 209, 214] },
    { name: 'Mobile', data: [80, 200, 120, 190, 130, 140] }
  ]"
  :format-value="formatVisits"
  title="Visits"
/>`;
</script>

# Chart

A `bo-chart` gyakori vonal-, terület-, oszlop-, kör- és fánkdiagramokat renderel futásidejű diagramkönyvtár-függőség nélkül. Reszponzív SVG-t használ, és az adatmodell minden diagramtípusnál egységes.

## Vonal- és területdiagram {#line-and-area}

A kategórianeveket a `labels`, az egy vagy több elnevezett adatsort a `series` propban add át. A területdiagramok ugyanazt az adatmodellt használják, mint a vonaldiagramok.

<ExampleFrame :code="lineExample">
  <BoChart
    type="line"
    :labels="['Jan', 'Feb', 'Mar', 'Apr']"
    :series="[{ name: 'Revenue', data: [18, 26, 22, 34] }]"
    title="Monthly revenue"
  />
</ExampleFrame>

## Oszlopok {#bars}

Egy kategória oszlopai egymás mellett állnak. Halmozásukhoz állítsd be a `stacked` propot. A tengely ekkor a legmagasabb halom fölött ér véget.

<ExampleFrame :code="comparisonExample">
  <BoChart
    type="bar"
    :labels="['Q1', 'Q2', 'Q3', 'Q4']"
    :series="[
      { name: 'Current year', data: [42, 58, 64, 78] },
      { name: 'Previous year', data: [36, 49, 57, 63] }
    ]"
    title="Quarterly comparison"
  />
</ExampleFrame>

## Kör- és fánkdiagram {#pie-and-donut}

A kör- és fánkdiagramok az első adatsort használják, és minden értéket a megfelelő címkéhez rendelnek. Rész–egész viszonyok ábrázolására használd őket, kevés kategória esetén.

<ExampleFrame :code="shareExample">
  <BoChart
    type="donut"
    :labels="['Desktop', 'Mobile', 'Tablet']"
    :series="[{ name: 'Traffic', data: [58, 32, 10] }]"
    title="Traffic sources"
  />
</ExampleFrame>

## Elemleírás {#tooltip}

Egy kategória értékeinek leolvasásához vigye a mutatót a diagram fölé. A vonal- és területdiagramok a legközelebbi kategóriát jelölik meg, így nem kell pontosan a vonalra mutatnod. Az elemleírás kikapcsolásához állítsd a `show-tooltip` propot `false` értékre.

A `format-value` proppal mértékegységet adhatsz az értékekhez, vagy rövidítheted a nagy számokat. A beállítás a tengelyre, az elemleírásra és a képernyőolvasóknak szóló táblázatra is vonatkozik.

<ExampleFrame :code="formatExample">
  <BoChart
    type="area"
    :labels="['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']"
    :series="[
      { name: 'Desktop', data: [186, 305, 237, 73, 209, 214] },
      { name: 'Mobile', data: [80, 200, 120, 190, 130, 140] }
    ]"
    :format-value="(value) => `${value} visits`"
    title="Visits"
  />
</ExampleFrame>

## Akadálymentesség {#accessibility}

- A diagram egy ábra (figure). A neve az `aria-label` értéke, ennek hiányában a cím, ha pedig az sincs, a diagram típusa.
- Egy vizuálisan rejtett táblázat minden értéket tartalmaz, így a képernyőolvasóknak nincs szükségük az elemleírásra.
- Ha van elemleírás, a rajzterület fókuszba kerülhet. A nyílbillentyűkkel, valamint a <kbd>Home</kbd> és az <kbd>End</kbd> billentyűvel a kategóriák között lehet mozogni, és a képernyőolvasó bejelenti az értékeket. Az <kbd>Esc</kbd> billentyű bezárja az elemleírást.
- A jelmagyarázat csak színnel különbözteti meg az adatsorokat. Azokat az értékeket, amelyeket az olvasóknak semmiképp sem szabad elmulasztaniuk, a közeli szövegben is add meg.

## API-referencia {#api-reference}

### Propok {#props}

| Prop          | Típus                                           | Alapértelmezett        | Leírás                                                                                                 |
| ------------- | ----------------------------------------------- | ---------------------- | ------------------------------------------------------------------------------------------------------ |
| `id`          | `string`                                        | Automatikusan generált | A gyökérelem azonosítója.                                                                              |
| `dataTestId`  | `string`                                        | Automatikusan generált | Teszt azonosító attribútum.                                                                            |
| `type`        | `'line' \| 'area' \| 'bar' \| 'pie' \| 'donut'` | `'line'`               | A vizualizáció típusa.                                                                                 |
| `title`       | `string`                                        | -                      | Opcionális, látható diagramcím.                                                                        |
| `labels`      | `string[]`                                      | `[]`                   | Kategóriacímkék.                                                                                       |
| `series`      | `BoChartSeries[]`                               | `[]`                   | Elnevezett numerikus adatsorok.                                                                        |
| `height`      | `number`                                        | `320`                  | Az SVG magassága képpontban, legalább `180`.                                                           |
| `showLegend`  | `boolean`                                       | `true`                 | Megjeleníti a vizuális jelmagyarázatot.                                                                |
| `showGrid`    | `boolean`                                       | `true`                 | Megjeleníti a derékszögű koordináta-rendszer rácsvonalait.                                             |
| `showTooltip` | `boolean`                                       | `true`                 | Megjeleníti a mutató alatti kategória értékeit.                                                        |
| `formatValue` | `(value: number) => string`                     | -                      | Visszaadja egy érték szövegét a tengelyen, az elemleírásban és a képernyőolvasóknak szóló táblázatban. |
| `stacked`     | `boolean`                                       | `false`                | Csoportosítás helyett halmozza az oszlopdiagram adatsorait.                                            |
| `ariaLabel`   | `string`                                        | Cím                    | Az akadálymentes nevet felülíró érték.                                                                 |

### Adatsorok {#series}

```ts
interface BoChartSeries {
	name: string;
	data: number[];
	color?: string;
}
```

### Slotok {#slots}

| Név       | Propok             | Leírás                                                                                             |
| --------- | ------------------ | -------------------------------------------------------------------------------------------------- |
| `tooltip` | `{ label, items }` | Az elemleírás tartalma. Minden elem rendelkezik `name`, `value`, `text` és `color` tulajdonsággal. |
