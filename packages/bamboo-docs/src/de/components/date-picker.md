---
title: Date Picker
description: Wählen Sie ein Datum oder einen Datumsbereich in einem kompakten Popover aus.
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

const openExample = `<bo-button kind="outline" @click="pickerOpen = !pickerOpen">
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

Verwenden Sie `bo-date-picker` für ein einzelnes Datum und `bo-date-range-picker` für einen Datumsbereich in einem kompakten Feld. Verwenden Sie `bo-range-calendar`, wenn der Bereichskalender sichtbar bleiben soll. Jede Komponente arbeitet mit `Date`-Werten, nicht mit formatierten Strings.

## Verwendung {#usage}

`v-model` ist `Date | undefined`. Der Auslöser sieht aus wie der Auslöser eines Select-Felds: Er zeigt ein Kalendersymbol und das ausgewählte Datum im konfigurierten Gebietsschema an oder den Platzhalter in einer gedämpften Farbe. Die Auswahl eines Datums schließt das Popover. Der Kalender öffnet sich im Monat des ausgewählten Datums.

<ExampleFrame :code="basicExample">
  <bo-date-picker v-model="date" placeholder="Pick a date" />
</ExampleFrame>

## Geöffneter Zustand {#open-state}

Binden Sie `v-model:open`, um den Kalender aus Ihrem eigenen Code zu öffnen oder zu schließen oder um darauf zu reagieren, wenn Nutzer ihn öffnen.

<ExampleFrame :code="openExample">
  <div class="flex flex-wrap items-center gap-3">
    <bo-button kind="outline" @click="pickerOpen = !pickerOpen">
      {{ pickerOpen ? 'Close' : 'Open' }} the calendar
    </bo-button>
    <bo-date-picker v-model="controlledDate" v-model:open="pickerOpen" />
  </div>
</ExampleFrame>

## Deaktiviert und Gebietsschema {#disabled-and-locale}

Wenn Sie `disabled` setzen, lässt sich der Picker nicht öffnen. `locale` legt die Namen der Wochentage, die Monatsüberschriften und das Format des Werts im Auslöser fest.

<ExampleFrame :code="stateExample">
  <div class="flex flex-wrap items-center gap-3">
    <bo-date-picker disabled placeholder="Unavailable" />
    <bo-date-picker v-model="localeDate" locale="de-DE" />
  </div>
</ExampleFrame>

## Datumsbereich {#date-range}

`bo-date-range-picker` bildet einen Bereich als `{ start?: Date; end?: Date }` ab. Das Popover zeigt zwei Monate an. Der erste Klick legt den Anfang fest, der zweite Klick das Ende. Wenn das zweite Datum vor dem Anfang liegt, beginnt es einen neuen Bereich. Die Tage zwischen Anfang und Ende sind hervorgehoben.

<ExampleFrame :code="rangeExample">
  <bo-date-range-picker v-model="range" placeholder="Pick a date range" />
</ExampleFrame>

## Bereichskalender {#range-calendar}

`bo-range-calendar` zeigt den Bereichskalender inline an. Die Komponente unterstützt `minDate` und `maxDate`, und `numberOfMonths` legt fest, wie viele Monate sie nebeneinander anzeigt.

<ExampleFrame :code="rangeCalendarExample">
  <bo-range-calendar
    v-model="limitedRange"
    :min-date="minDate"
    :max-date="maxDate"
  />
</ExampleFrame>

:::warning
`bo-date-picker` und `bo-date-range-picker` unterstützen weder `minDate` noch `maxDate`. Wenn Sie Grenzen benötigen, verwenden Sie `bo-range-calendar` oder [`Calendar`](./calendar) in einem [`Popover`](./popover).
:::

## Hinweise zur Verwendung {#usage-guidance}

- Belassen Sie das Model als `Date`-Werte, und formatieren Sie es erst, wenn Sie es anzeigen oder absenden.
- Setzen Sie `locale`, wenn das Gebietsschema der Anwendung nicht `en-US` ist.
- Verwenden Sie [`Calendar`](./calendar), wenn ein einzelnes Datum in einem dauerhaft sichtbaren Kalender ausgewählt werden soll.

## API-Referenz {#api-reference}

### Props von `BoDatePicker` {#bodatepicker-props}

| Prop          | Typ       | Standardwert        | Beschreibung                                                                     |
| ------------- | --------- | ------------------- | -------------------------------------------------------------------------------- |
| `id`          | `string`  | Automatisch erzeugt | Die ID des Wurzelelements.                                                       |
| `dataTestId`  | `string`  | Automatisch erzeugt | Die Test-ID des Wurzelelements.                                                  |
| `modelValue`  | `Date`    | `undefined`         | Das ausgewählte Datum. Binden Sie es mit `v-model`.                              |
| `open`        | `boolean` | `false`             | Bei `true` ist das Kalender-Popover geöffnet. Binden Sie es mit `v-model:open`.  |
| `placeholder` | `string`  | `Select date`       | Der Text im Auslöser, wenn kein Datum ausgewählt ist.                            |
| `disabled`    | `boolean` | `false`             | Bei `true` lässt sich der Picker nicht öffnen.                                   |
| `locale`      | `string`  | `en-US`             | Das Gebietsschema für den Wert im Auslöser und die Beschriftungen des Kalenders. |

### Events von `BoDatePicker` {#bodatepicker-events}

| Event               | Payload             | Beschreibung                                                |
| ------------------- | ------------------- | ----------------------------------------------------------- |
| `update:modelValue` | `Date \| undefined` | Wird ausgelöst, wenn sich das ausgewählte Datum ändert.     |
| `update:open`       | `boolean`           | Wird ausgelöst, wenn sich das Popover öffnet oder schließt. |

### Props von `BoDateRangePicker` {#bodaterangepicker-props}

| Prop          | Typ                            | Standardwert        | Beschreibung                                                                     |
| ------------- | ------------------------------ | ------------------- | -------------------------------------------------------------------------------- |
| `id`          | `string`                       | Automatisch erzeugt | Die ID des Wurzelelements.                                                       |
| `dataTestId`  | `string`                       | Automatisch erzeugt | Die Test-ID des Wurzelelements.                                                  |
| `modelValue`  | `{ start?: Date; end?: Date }` | `{}`                | Der ausgewählte Bereich. Binden Sie ihn mit `v-model`.                           |
| `open`        | `boolean`                      | `false`             | Bei `true` ist das Kalender-Popover geöffnet. Binden Sie es mit `v-model:open`.  |
| `placeholder` | `string`                       | `Select date range` | Der Text im Auslöser, wenn kein vollständiger Bereich ausgewählt ist.            |
| `disabled`    | `boolean`                      | `false`             | Bei `true` lässt sich der Picker nicht öffnen.                                   |
| `locale`      | `string`                       | `en-US`             | Das Gebietsschema für den Wert im Auslöser und die Beschriftungen des Kalenders. |

### Events von `BoDateRangePicker` {#bodaterangepicker-events}

| Event               | Payload                        | Beschreibung                                                |
| ------------------- | ------------------------------ | ----------------------------------------------------------- |
| `update:modelValue` | `{ start?: Date; end?: Date }` | Wird ausgelöst, wenn sich eine der beiden Grenzen ändert.   |
| `update:open`       | `boolean`                      | Wird ausgelöst, wenn sich das Popover öffnet oder schließt. |

### Props von `BoRangeCalendar` {#borangecalendar-props}

| Prop             | Typ                            | Standardwert        | Beschreibung                                                                                             |
| ---------------- | ------------------------------ | ------------------- | -------------------------------------------------------------------------------------------------------- |
| `id`             | `string`                       | Automatisch erzeugt | Die ID des Wurzelelements. Die Tagesschaltflächen verwenden sie als ID-Präfix.                           |
| `dataTestId`     | `string`                       | Automatisch erzeugt | Die Test-ID des Wurzelelements.                                                                          |
| `modelValue`     | `{ start?: Date; end?: Date }` | `{}`                | Der ausgewählte Bereich. Binden Sie ihn mit `v-model`.                                                   |
| `numberOfMonths` | `number`                       | `2`                 | Die Anzahl der nebeneinander angezeigten Monate.                                                         |
| `minDate`        | `Date`                         | -                   | Das früheste auswählbare Datum.                                                                          |
| `maxDate`        | `Date`                         | -                   | Das späteste auswählbare Datum.                                                                          |
| `locale`         | `string`                       | `en-US`             | Das Gebietsschema für die Monatsüberschriften, die Namen der Wochentage und die Beschriftungen der Tage. |

### Events von `BoRangeCalendar` {#borangecalendar-events}

| Event               | Payload                        | Beschreibung                                              |
| ------------------- | ------------------------------ | --------------------------------------------------------- |
| `update:modelValue` | `{ start?: Date; end?: Date }` | Wird ausgelöst, wenn sich eine der beiden Grenzen ändert. |
