---
title: Calendar
description: Wählen Sie ein Datum aus einem Monatsraster aus.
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

Verwenden Sie `bo-calendar`, wenn das Datumsraster sichtbar bleiben soll. Für ein kompaktes Feld verwenden Sie [`Date picker`](./date-picker).

## Verwendung {#usage}

Binden Sie ein `Date` mit `v-model`. Wenn kein Datum ausgewählt ist, öffnet sich der Kalender im aktuellen Monat.

<ExampleFrame :code="basicExample">
  <bo-calendar v-model="selectedDate" />
</ExampleFrame>

## Anfangsmonat {#initial-month}

Der Kalender öffnet sich im Monat des ausgewählten Datums. Wenn sich das Model auf ein Datum in einem anderen Monat ändert, wechselt der Kalender zu diesem Monat.

<ExampleFrame :code="presetExample">
  <bo-calendar v-model="presetDate" />
</ExampleFrame>

## Datumsgrenzen {#date-limits}

Setzen Sie `min-date`, `max-date` oder `disabled-dates`, um die Auswahl einzuschränken. An den Grenzen sind die Navigations-Buttons deaktiviert. Wenn das heutige Datum außerhalb der Grenzen liegt und kein Datum ausgewählt ist, öffnet sich der Kalender im nächstgelegenen zulässigen Monat.

<ExampleFrame :code="constrainedExample">
  <bo-calendar v-model="limitedDate" :min-date="minDate" :max-date="maxDate" />
</ExampleFrame>

## Tastatur {#keyboard}

Das Monatsraster hat einen einzigen Tabstopp: das ausgewählte Datum, das heutige Datum oder das erste verfügbare Datum.

| Taste                           | Aktion                                                                |
| ------------------------------- | --------------------------------------------------------------------- |
| Pfeiltasten                     | Verschieben den Fokus um einen Tag oder eine Woche.                   |
| `Home` / `End`                  | Setzen den Fokus auf den ersten oder letzten Tag der Woche.           |
| `PageUp` / `PageDown`           | Setzen den Fokus auf denselben Tag im vorherigen oder nächsten Monat. |
| `Shift` + `PageUp` / `PageDown` | Setzen den Fokus auf denselben Tag im vorherigen oder nächsten Jahr.  |
| `Enter` / `Space`               | Wählen das fokussierte Datum aus.                                     |

## Datumsangaben und Zeitzonen {#dates-and-time-zones}

Der Kalender arbeitet mit lokalen Kalendertagen. Tages-IDs haben die Form `<id>-YYYY-MM-DD` und verwenden das lokale Datum, sodass sie in jeder Zeitzone dem Tag entsprechen, den der Benutzer sieht.

## API {#api}

### Props {#props}

| Prop            | Typ       | Standardwert        | Beschreibung                                                                                  |
| --------------- | --------- | ------------------- | --------------------------------------------------------------------------------------------- |
| `id`            | `string`  | Automatisch erzeugt | Die ID des Wurzelelements. Die Tages-Buttons verwenden sie als ID-Präfix.                     |
| `dataTestId`    | `string`  | Automatisch erzeugt | Die Test-ID des Wurzelelements.                                                               |
| `modelValue`    | `Date`    | `undefined`         | Das ausgewählte Datum. Binden Sie es mit `v-model`.                                           |
| `minDate`       | `Date`    | -                   | Das früheste Datum, das ausgewählt werden kann.                                               |
| `maxDate`       | `Date`    | -                   | Das späteste Datum, das ausgewählt werden kann.                                               |
| `disabledDates` | `Date[]`  | -                   | Die Datumsangaben, die nicht ausgewählt werden können.                                        |
| `disabled`      | `boolean` | `false`             | Bei `true` kann im Kalender weder navigiert noch ein Datum ausgewählt werden.                 |
| `locale`        | `string`  | `en-US`             | Das Gebietsschema für die Monatsüberschrift, die Wochentagsnamen und die Tagesbeschriftungen. |

### Events {#events}

| Event               | Payload | Beschreibung                                                                  |
| ------------------- | ------- | ----------------------------------------------------------------------------- |
| `update:modelValue` | `Date`  | Das Event, das ausgelöst wird, wenn sich das ausgewählte Datum ändert.        |
| `select`            | `Date`  | Das Event, das ausgelöst wird, nachdem der Benutzer ein Datum ausgewählt hat. |
