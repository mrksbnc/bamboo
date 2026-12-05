---
title: Slider
description: Wählen Sie eine Zahl aus einem Bereich, indem Sie einen Griff entlang einer Schiene ziehen.
category: form
tags: [slider, range, input, accessibility]
outline: deep
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoSlider } from '@mrksbnc/bamboo-vue';

const volume = ref(50);
const reserved = ref(35);
const level = ref(60);

const example = `<label for="volume" class="text-sm font-medium">Volume {{ volume }}%</label>
<bo-slider id="volume" v-model="volume" :step="5" />`;

const disabledExample = `<bo-slider v-model="reserved" disabled aria-label="Reserved capacity" />`;

const verticalExample = `<div class="h-48">
  <bo-slider v-model="level" orientation="vertical" aria-label="Level" />
</div>`;
</script>

# Slider

`bo-slider` umschließt ein natives Bereichseingabefeld. Die Komponente zeichnet eine Schiene mit einem gefüllten Bereich vom Minimum bis zum Griff.

## Verwendung {#usage}

Binden Sie den Wert mit `v-model`, und setzen Sie `min`, `max` und `step`, um den Bereich zu beschreiben. Die `id` wird auf das native Eingabefeld gesetzt, sodass ein `label` mit passendem `for` den Slider benennt.

<ExampleFrame :code="example">
  <div class="grid w-full max-w-lg gap-3">
    <label for="volume" class="text-sm font-medium">Volume {{ volume }}%</label>
    <bo-slider id="volume" v-model="volume" :step="5" />
  </div>
</ExampleFrame>

## Deaktiviert {#disabled}

Wenn Sie `disabled` setzen, wird der Slider abgeblendet und kann weder den Fokus erhalten noch geändert werden. Er zeigt seinen Wert weiterhin an.

<ExampleFrame :code="disabledExample">
  <div class="w-full max-w-lg">
    <bo-slider v-model="reserved" disabled aria-label="Reserved capacity" />
  </div>
</ExampleFrame>

## Vertikal {#vertical}

Wenn Sie `orientation="vertical"` setzen, füllt der Slider die Höhe seines Containers aus, mindestens jedoch 11 rem. Das Minimum befindet sich unten.

<ExampleFrame :code="verticalExample">
  <div class="h-48">
    <bo-slider v-model="level" orientation="vertical" aria-label="Level" />
  </div>
</ExampleFrame>

## Barrierefreiheit {#accessibility}

- Das native Eingabefeld hat die Rolle `slider`. Die Pfeiltasten ändern den Wert um einen Schritt, und Pos1 und Ende springen zu den Grenzen.
- Benennen Sie den Slider mit einem sichtbaren `label`, mit `aria-labelledby` oder mit `aria-label`.
- Wenn der genaue Wert wichtig ist, zeigen Sie ihn als Text an, oder kombinieren Sie den Slider mit einem Zahlenfeld, damit Nutzer den Wert nicht durch Ziehen erreichen müssen.

## API-Referenz {#api-reference}

### Props {#props}

| Prop              | Typ                          | Standardwert        | Beschreibung                                                                                          |
| ----------------- | ---------------------------- | ------------------- | ----------------------------------------------------------------------------------------------------- |
| `id`              | `string`                     | Automatisch erzeugt | Die ID des nativen Bereichseingabefelds.                                                              |
| `dataTestId`      | `string`                     | Automatisch erzeugt | Die Test-ID des Wurzelelements.                                                                       |
| `modelValue`      | `number`                     | `0`                 | Der aktuelle Wert. Binden Sie ihn mit `v-model`.                                                      |
| `min`             | `number`                     | `0`                 | Der niedrigste Wert.                                                                                  |
| `max`             | `number`                     | `100`               | Der höchste Wert.                                                                                     |
| `step`            | `number`                     | `1`                 | Der Betrag, um den sich der Wert bei jedem Schritt ändert.                                            |
| `disabled`        | `boolean`                    | `false`             | Bei `true` kann der Slider weder den Fokus erhalten noch geändert werden.                             |
| `orientation`     | `'horizontal' \| 'vertical'` | `'horizontal'`      | Die Richtung der Schiene.                                                                             |
| `name`            | `string`                     | -                   | Der Name, den der Slider mit seinem Formular übermittelt.                                             |
| `ariaLabel`       | `string`                     | -                   | Der zugängliche Name des Sliders. Verwenden Sie ihn, wenn keine sichtbare Beschriftung vorhanden ist. |
| `ariaLabelledBy`  | `string`                     | -                   | Die IDs der Elemente, die den Slider beschriften.                                                     |
| `ariaDescribedBy` | `string`                     | -                   | Die IDs der Elemente, die den Slider beschreiben.                                                     |
| `inputMode`       | `string`                     | -                   | Das Attribut `inputmode` des nativen Eingabefelds.                                                    |

### Events {#events}

| Event               | Payload  | Beschreibung                                         |
| ------------------- | -------- | ---------------------------------------------------- |
| `update:modelValue` | `number` | Der Slider löst es bei jeder Änderung des Werts aus. |
