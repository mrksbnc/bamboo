---
title: Date Picker
description: Dátum vagy dátumtartomány kiválasztása egy kompakt felugró panelből.
category: form
tags:
  - date-picker
  - date
  - calendar
outline: deep
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoButton, BoDatePicker, BoDateRangePicker, BoRangeCalendar } from '@mrksbnc/bamboo-vue';

const date = ref<Date | undefined>();
const controlledDate = ref<Date | undefined>();
const pickerOpen = ref(false);
const localeDate = ref<Date | undefined>(new Date(2026, 2, 12));
const range = ref<{ start?: Date; end?: Date }>({});
const limitedRange = ref<{ start?: Date; end?: Date }>({});

const today = new Date();
const minDate = new Date(today);
minDate.setDate(today.getDate() - 2);
const maxDate = new Date(today);
maxDate.setDate(today.getDate() + 30);

const basicExample = `<bo-date-picker v-model="date" placeholder="Pick a date" />`;

const openExample = `<bo-button kind="outline" class="min-w-44" @click="pickerOpen = !pickerOpen">
  {{ pickerOpen ? 'Close' : 'Open' }} the calendar
</bo-button>
<bo-date-picker v-model="controlledDate" v-model:open="pickerOpen" />`;

const stateExample = `<bo-date-picker disabled placeholder="Unavailable" />
<bo-date-picker v-model="localeDate" locale="de-DE" />`;

const rangeExample = `<bo-date-range-picker v-model="range" placeholder="Pick a date range" />`;

const rangeCalendarExample = `<bo-range-calendar
  v-model="limitedRange"
  :min-date="minDate"
  :max-date="maxDate"
/>`;
</script>

# Date Picker

Egy dátumhoz a `bo-date-picker`, dátumtartományhoz a `bo-date-range-picker` komponenst használd egy kompakt mezőben. Ha a tartománynaptárnak láthatónak kell maradnia, a `bo-range-calendar` komponenst használd. Mindegyik komponens `Date` értékekkel dolgozik, nem formázott karakterláncokkal.

## Használat {#usage}

A `v-model` típusa `Date | undefined`. A kiváltó elem egy select kiváltó eleméhez hasonlít: naptárikont és a kiválasztott dátumot jeleníti meg a megadott területi beállításnak megfelelően, vagy halvány színnel a helykitöltő szöveget. Egy dátum kiválasztása bezárja a felugró panelt. A naptár a kiválasztott dátum hónapjánál nyílik meg.

<ExampleFrame :code="basicExample">
  <bo-date-picker v-model="date" placeholder="Pick a date" />
</ExampleFrame>

## Nyitott állapot {#open-state}

Kösd hozzá a `v-model:open` direktívát, ha a naptárat saját kódból szeretnéd megnyitni vagy bezárni, illetve reagálni szeretnél arra, amikor a felhasználó megnyitja.

<ExampleFrame :code="openExample">
  <div class="flex flex-wrap items-center gap-3">
    <bo-button kind="outline" class="min-w-44" @click="pickerOpen = !pickerOpen">
      {{ pickerOpen ? 'Close' : 'Open' }} the calendar
    </bo-button>
    <bo-date-picker v-model="controlledDate" v-model:open="pickerOpen" />
  </div>
</ExampleFrame>

## Letiltott állapot és területi beállítás {#disabled-and-locale}

Ha beállítod a `disabled` propot, a dátumválasztó nem nyitható meg. A `locale` határozza meg a hét napjainak nevét, a hónapfeliratokat és a kiváltó elemben megjelenő érték formátumát.

<ExampleFrame :code="stateExample">
  <div class="flex flex-wrap items-center gap-3">
    <bo-date-picker disabled placeholder="Unavailable" />
    <bo-date-picker v-model="localeDate" locale="de-DE" />
  </div>
</ExampleFrame>

## Dátumtartomány {#date-range}

A `bo-date-range-picker` a tartományt `{ start?: Date; end?: Date }` formában modellezi. A felugró panel két hónapot jelenít meg. Az első kattintás a kezdetet, a második a véget állítja be. Ha a második dátum korábbi a kezdetnél, új tartomány kezdődik. A kezdet és a vég közötti napok ki vannak emelve.

<ExampleFrame :code="rangeExample">
  <bo-date-range-picker v-model="range" placeholder="Pick a date range" />
</ExampleFrame>

## Tartománynaptár {#range-calendar}

A `bo-range-calendar` a tartománynaptárat beágyazva jeleníti meg. Támogatja a `minDate` és a `maxDate` propot, a `numberOfMonths` pedig azt adja meg, hány hónapot jeleníts meg egymás mellett.

<ExampleFrame :code="rangeCalendarExample">
  <bo-range-calendar
    v-model="limitedRange"
    :min-date="minDate"
    :max-date="maxDate"
  />
</ExampleFrame>

:::warning
A `bo-date-picker` és a `bo-date-range-picker` nem támogatja a `minDate` és a `maxDate` propot. Ha korlátokra van szükség, használd a `bo-range-calendar` komponenst, vagy egy [`Popover`](./popover) elemen belül a [`Calendar`](./calendar) komponenst.
:::

## Használati irányelvek {#usage-guidance}

- A modellt `Date` értékekként tárold, és csak megjelenítéskor vagy beküldéskor formázza.
- Állítsd be a `locale` propot, ha az alkalmazás területi beállítása nem `en-US`.
- Használd a [`Calendar`](./calendar) komponenst, ha egy dátumot egy folyamatosan látható naptárból kell kiválasztani.

## API-referencia {#api-reference}

### `BoDatePicker` propok {#bodatepicker-props}

| Prop          | Típus     | Alapértelmezett        | Leírás                                                                                    |
| ------------- | --------- | ---------------------- | ----------------------------------------------------------------------------------------- |
| `id`          | `string`  | Automatikusan generált | A gyökérelem azonosítója.                                                                 |
| `dataTestId`  | `string`  | Automatikusan generált | A gyökérelem teszt azonosítója.                                                           |
| `modelValue`  | `Date`    | `undefined`            | A kiválasztott dátum. A `v-model` direktívával kösd hozzá.                                |
| `open`        | `boolean` | `false`                | Ha `true`, a naptár felugró panelje nyitva van. A `v-model:open` direktívával kösd hozzá. |
| `placeholder` | `string`  | `Select date`          | A kiváltó elemben megjelenő szöveg, ha nincs kiválasztott dátum.                          |
| `disabled`    | `boolean` | `false`                | Ha `true`, a dátumválasztó nem nyitható meg.                                              |
| `locale`      | `string`  | `en-US`                | A kiváltó elem értékéhez és a naptár felirataihoz használt területi beállítás.            |

### `BoDatePicker` események {#bodatepicker-events}

| Esemény             | Adat                | Leírás                                                              |
| ------------------- | ------------------- | ------------------------------------------------------------------- |
| `update:modelValue` | `Date \| undefined` | A kiválasztott dátum megváltozásakor kibocsátott esemény.           |
| `update:open`       | `boolean`           | A felugró panel megnyitásakor vagy bezárásakor kibocsátott esemény. |

### `BoDateRangePicker` propok {#bodaterangepicker-props}

| Prop          | Típus                          | Alapértelmezett        | Leírás                                                                                    |
| ------------- | ------------------------------ | ---------------------- | ----------------------------------------------------------------------------------------- |
| `id`          | `string`                       | Automatikusan generált | A gyökérelem azonosítója.                                                                 |
| `dataTestId`  | `string`                       | Automatikusan generált | A gyökérelem teszt azonosítója.                                                           |
| `modelValue`  | `{ start?: Date; end?: Date }` | `{}`                   | A kiválasztott tartomány. A `v-model` direktívával kösd hozzá.                            |
| `open`        | `boolean`                      | `false`                | Ha `true`, a naptár felugró panelje nyitva van. A `v-model:open` direktívával kösd hozzá. |
| `placeholder` | `string`                       | `Select date range`    | A kiváltó elemben megjelenő szöveg, ha nincs teljes tartomány kiválasztva.                |
| `disabled`    | `boolean`                      | `false`                | Ha `true`, a dátumválasztó nem nyitható meg.                                              |
| `locale`      | `string`                       | `en-US`                | A kiváltó elem értékéhez és a naptár felirataihoz használt területi beállítás.            |

### `BoDateRangePicker` események {#bodaterangepicker-events}

| Esemény             | Adat                           | Leírás                                                              |
| ------------------- | ------------------------------ | ------------------------------------------------------------------- |
| `update:modelValue` | `{ start?: Date; end?: Date }` | Bármelyik határ megváltozásakor kibocsátott esemény.                |
| `update:open`       | `boolean`                      | A felugró panel megnyitásakor vagy bezárásakor kibocsátott esemény. |

### `BoRangeCalendar` propok {#borangecalendar-props}

| Prop             | Típus                          | Alapértelmezett        | Leírás                                                                            |
| ---------------- | ------------------------------ | ---------------------- | --------------------------------------------------------------------------------- |
| `id`             | `string`                       | Automatikusan generált | A gyökérelem azonosítója. A napgombok azonosító-előtagként használják.            |
| `dataTestId`     | `string`                       | Automatikusan generált | A gyökérelem teszt azonosítója.                                                   |
| `modelValue`     | `{ start?: Date; end?: Date }` | `{}`                   | A kiválasztott tartomány. A `v-model` direktívával kösd hozzá.                    |
| `numberOfMonths` | `number`                       | `2`                    | Az egymás mellett megjelenített hónapok száma.                                    |
| `minDate`        | `Date`                         | -                      | A legkorábbi kiválasztható dátum.                                                 |
| `maxDate`        | `Date`                         | -                      | A legkésőbbi kiválasztható dátum.                                                 |
| `locale`         | `string`                       | `en-US`                | A hónapfeliratokhoz, a napnevekhez és a napcímkékhez használt területi beállítás. |

### `BoRangeCalendar` események {#borangecalendar-events}

| Esemény             | Adat                           | Leírás                                               |
| ------------------- | ------------------------------ | ---------------------------------------------------- |
| `update:modelValue` | `{ start?: Date; end?: Date }` | Bármelyik határ megváltozásakor kibocsátott esemény. |
