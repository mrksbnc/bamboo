---
title: Radio Group
description: Wählen Sie genau eine Option aus einer kurzen Liste.
category: form
tags: [radio-group, radio, form]
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoRadioGroup, BoRadioGroupItem } from '@mrksbnc/bamboo-vue';

const plan = ref('standard');
const theme = ref('light');

const basicExample = `<bo-radio-group v-model="plan" aria-label="Plan">
  <bo-radio-group-item value="standard" label="Standard" description="For personal projects." />
  <bo-radio-group-item value="team" label="Team" description="For small teams." />
  <bo-radio-group-item value="enterprise" label="Enterprise" disabled />
</bo-radio-group>`;

const horizontalExample = `<bo-radio-group v-model="theme" orientation="horizontal" aria-label="Theme">
  <bo-radio-group-item value="light" label="Light" />
  <bo-radio-group-item value="dark" label="Dark" />
  <bo-radio-group-item value="system" label="System" />
</bo-radio-group>`;
</script>

# Radio Group

`bo-radio-group` enthält einen ausgewählten Wert für seine `bo-radio-group-item`-Kindelemente. Jedes Element ist ein natives Radio-Eingabefeld mit einer Beschriftung und einer optionalen Beschreibung.

## Verwendung {#usage}

Binden Sie den ausgewählten Wert mit `v-model` an die Gruppe und geben Sie jedem Element einen `value`. Wenn Sie `description` setzen, wird die Beschreibung unter der Beschriftung angezeigt und mit dem Eingabefeld verknüpft.

<ExampleFrame :code="basicExample">
  <bo-radio-group v-model="plan" aria-label="Plan">
    <bo-radio-group-item value="standard" label="Standard" description="For personal projects." />
    <bo-radio-group-item value="team" label="Team" description="For small teams." />
    <bo-radio-group-item value="enterprise" label="Enterprise" disabled />
  </bo-radio-group>
</ExampleFrame>

## Ausrichtung und Zustände {#orientation-and-states}

Setzen Sie `orientation="horizontal"`, um die Elemente in einer Reihe anzuordnen. Wenn Sie `disabled` für die Gruppe setzen, ist jedes Element deaktiviert; Sie können auch ein einzelnes Element deaktivieren.

<ExampleFrame :code="horizontalExample">
  <bo-radio-group v-model="theme" orientation="horizontal" aria-label="Theme">
    <bo-radio-group-item value="light" label="Light" />
    <bo-radio-group-item value="dark" label="Dark" />
    <bo-radio-group-item value="system" label="System" />
  </bo-radio-group>
</ExampleFrame>

## Barrierefreiheit {#accessibility}

- Die Gruppe hat die Rolle `radiogroup`. Benennen Sie sie mit `aria-label` oder `aria-labelledby`.
- Die Elemente teilen sich einen `name`, sodass die Tabulatortaste einmal in die Gruppe wechselt und die Pfeiltasten die Auswahl verschieben.
- Wenn ein Element keine sichtbare Beschriftung hat, setzen Sie `aria-label` dafür.

## API-Referenz {#api-reference}

### Props von BoRadioGroup {#boradiogroup-props}

| Prop              | Typ                          | Standardwert        | Beschreibung                                                                |
| ----------------- | ---------------------------- | ------------------- | --------------------------------------------------------------------------- |
| `id`              | `string`                     | Automatisch erzeugt | Die ID der Gruppe.                                                          |
| `dataTestId`      | `string`                     | Automatisch erzeugt | Die Test-ID der Gruppe.                                                     |
| `modelValue`      | `string \| number`           | -                   | Der ausgewählte Wert. Binden Sie ihn mit `v-model`.                         |
| `orientation`     | `'horizontal' \| 'vertical'` | `'vertical'`        | Die Ausrichtung der Elemente.                                               |
| `disabled`        | `boolean`                    | `false`             | Bei `true` ist jedes Element deaktiviert.                                   |
| `required`        | `boolean`                    | `false`             | Bei `true` wird die Gruppe so markiert, dass eine Auswahl erforderlich ist. |
| `name`            | `string`                     | Die ID der Gruppe   | Der Name, den sich die Radio-Eingabefelder teilen.                          |
| `role`            | `string`                     | `radiogroup`        | Die ARIA-Rolle der Gruppe.                                                  |
| `ariaLabel`       | `string`                     | -                   | Der zugängliche Name der Gruppe.                                            |
| `ariaLabelledBy`  | `string`                     | -                   | Die IDs der Elemente, die die Gruppe beschriften.                           |
| `ariaDescribedBy` | `string`                     | -                   | Die IDs der Elemente, die die Gruppe beschreiben.                           |
| `ariaInvalid`     | `boolean \| string`          | -                   | Markiert die Gruppe als ungültig.                                           |

### Props von BoRadioGroupItem {#boradiogroupitem-props}

| Prop              | Typ                | Standardwert        | Beschreibung                                                                                     |
| ----------------- | ------------------ | ------------------- | ------------------------------------------------------------------------------------------------ |
| `id`              | `string`           | Automatisch erzeugt | Die ID des Radio-Eingabefelds.                                                                   |
| `dataTestId`      | `string`           | Automatisch erzeugt | Die Test-ID des Radio-Eingabefelds.                                                              |
| `value`           | `string \| number` | Erforderlich        | Der Wert, den die Gruppe annimmt, wenn Sie das Element auswählen.                                |
| `label`           | `string`           | -                   | Die sichtbare Beschriftung.                                                                      |
| `description`     | `string`           | -                   | Der ergänzende Text unter der Beschriftung. Er beschreibt das Eingabefeld.                       |
| `disabled`        | `boolean`          | `false`             | Bei `true` kann das Element nicht ausgewählt werden.                                             |
| `role`            | `string`           | -                   | Die ARIA-Rolle des Radio-Eingabefelds.                                                           |
| `ariaLabel`       | `string`           | -                   | Der zugängliche Name des Elements. Verwenden Sie ihn, wenn es keine sichtbare Beschriftung gibt. |
| `ariaDescribedBy` | `string`           | -                   | Die IDs weiterer Elemente, die das Element beschreiben.                                          |

### Events {#events}

| Event               | Payload            | Beschreibung                                          |
| ------------------- | ------------------ | ----------------------------------------------------- |
| `update:modelValue` | `string \| number` | Die Gruppe löst es aus, wenn sich die Auswahl ändert. |

### Slots {#slots}

| Komponente         | Slot      | Beschreibung                                                        |
| ------------------ | --------- | ------------------------------------------------------------------- |
| `BoRadioGroup`     | `default` | Die `bo-radio-group-item`-Komponenten.                              |
| `BoRadioGroupItem` | `default` | Der zusätzliche Inhalt unter der Beschriftung und der Beschreibung. |
