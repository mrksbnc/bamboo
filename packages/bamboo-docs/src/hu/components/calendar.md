---
title: Calendar
description: Dátum kiválasztása egy havi rácsból.
category: form
tags: [calendar, date]
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoCalendar } from '@mrksbnc/bamboo-vue';

const selectedDate = ref<Date | undefined>();
const limitedDate = ref<Date | undefined>();
const presetDate = ref<Date | undefined>(new Date(2025, 11, 24));

const minDate = new Date();
const maxDate = new Date();
maxDate.setDate(maxDate.getDate() + 14);

const basicExample = `<bo-calendar v-model="selectedDate" />`;
const presetExample = `<bo-calendar v-model="presetDate" />`;
const constrainedExample = `<bo-calendar
  v-model="limitedDate"
  :min-date="minDate"
  :max-date="maxDate"
/>`;
</script>

# Calendar

Akkor használja a `bo-calendar` komponenst, ha a dátumrácsnak láthatónak kell maradnia. Kompakt mezőhöz használja a [`Date picker`](./date-picker) komponenst.

## Használat {#usage}

Kössön egy `Date` értéket a `v-model` direktívával. Ha nincs kiválasztott dátum, a naptár az aktuális hónapnál nyílik meg.

<ExampleFrame :code="basicExample">
  <bo-calendar v-model="selectedDate" />
</ExampleFrame>

## Kezdő hónap {#initial-month}

A naptár a kiválasztott dátum hónapjánál nyílik meg. Ha a modell értéke egy másik hónapba eső dátumra változik, a naptár arra a hónapra vált.

<ExampleFrame :code="presetExample">
  <bo-calendar v-model="presetDate" />
</ExampleFrame>

## Dátumkorlátok {#date-limits}

A kiválasztás korlátozásához állítsa be a `min-date`, a `max-date` vagy a `disabled-dates` propot. A határokon a navigációs gombok letiltott állapotba kerülnek. Ha a mai nap kívül esik a határokon, és nincs kiválasztott dátum, a naptár a legközelebbi engedélyezett hónapnál nyílik meg.

<ExampleFrame :code="constrainedExample">
  <bo-calendar v-model="limitedDate" :min-date="minDate" :max-date="maxDate" />
</ExampleFrame>

## Billentyűzet {#keyboard}

A havi rács a Tab billentyűvel egyetlen ponton érhető el: a kiválasztott dátumon, a mai napon vagy az első elérhető dátumon.

| Billentyű                       | Művelet                                                         |
| ------------------------------- | --------------------------------------------------------------- |
| Nyílbillentyűk                  | Egy nappal vagy egy héttel arrébb viszi a fókuszt.              |
| `Home` / `End`                  | A hét első vagy utolsó napjára viszi a fókuszt.                 |
| `PageUp` / `PageDown`           | Az előző vagy a következő hónap azonos napjára viszi a fókuszt. |
| `Shift` + `PageUp` / `PageDown` | Az előző vagy a következő év azonos napjára viszi a fókuszt.    |
| `Enter` / `Space`               | Kiválasztja a fókuszban lévő dátumot.                           |

## Dátumok és időzónák {#dates-and-time-zones}

A naptár helyi naptári napokkal dolgozik. A napok azonosítója `<id>-YYYY-MM-DD` formátumú, és a helyi dátumot használja, így minden időzónában megegyezik azzal a nappal, amelyet a felhasználó lát.

## API {#api}

### Propok {#props}

| Prop            | Típus     | Alapértelmezett        | Leírás                                                                                       |
| --------------- | --------- | ---------------------- | -------------------------------------------------------------------------------------------- |
| `id`            | `string`  | Automatikusan generált | A gyökérelem azonosítója. A napgombok azonosító-előtagként használják.                       |
| `dataTestId`    | `string`  | Automatikusan generált | A gyökérelem teszt azonosítója.                                                              |
| `modelValue`    | `Date`    | `undefined`            | A kiválasztott dátum. Kösse a `v-model` direktívával.                                        |
| `minDate`       | `Date`    | -                      | A legkorábbi kiválasztható dátum.                                                            |
| `maxDate`       | `Date`    | -                      | A legkésőbbi kiválasztható dátum.                                                            |
| `disabledDates` | `Date[]`  | -                      | A nem kiválasztható dátumok.                                                                 |
| `disabled`      | `boolean` | `false`                | Ha `true`, a naptárban nem lehet navigálni, és dátumot sem lehet kiválasztani.               |
| `locale`        | `string`  | `en-US`                | A hónapfelirathoz, a hét napjainak nevéhez és a napok címkéihez használt területi beállítás. |

### Események {#events}

| Esemény             | Átadott érték | Leírás                                                                                      |
| ------------------- | ------------- | ------------------------------------------------------------------------------------------- |
| `update:modelValue` | `Date`        | A kiválasztott dátum változásakor kibocsátott esemény.                                      |
| `select`            | `Date`        | Az esemény, amelyet a komponens azután bocsát ki, hogy a felhasználó kiválaszt egy dátumot. |
