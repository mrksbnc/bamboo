---
title: Select
description: Wählen Sie einen Wert aus einer Liste von Optionen.
category: form
tags: [select, combobox, listbox, form]
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoButton, BoSelect, BoSelectOption } from '@mrksbnc/bamboo-vue';

const fruits = [
	{ value: 'apple', label: 'Apple' },
	{ value: 'banana', label: 'Banana' },
	{ value: 'blueberry', label: 'Blueberry' },
	{ value: 'grapes', label: 'Grapes', disabled: true },
];
const fruit = ref('banana');
const plan = ref('pro');
const open = ref(false);
const empty = ref();

const basicExample = `<bo-select v-model="fruit" :options="fruits" label="Fruit" />`;

const slotExample = `<bo-select v-model="plan" label="Plan" placeholder="Choose a plan">
  <bo-select-option value="free" label="Free" />
  <bo-select-option value="pro" label="Pro" description="Unlimited projects" />
  <bo-select-option value="team" label="Team" description="Shared workspaces" disabled />
</bo-select>`;

const openExample = `<bo-select v-model="fruit" v-model:open="open" :options="fruits" aria-label="Fruit" />
<bo-button kind="outline" @click="open = !open">Toggle list</bo-button>`;

const statesExample = `<bo-select v-model="empty" :options="fruits" label="Fruit" required error="Choose a fruit." />
<bo-select v-model="fruit" :options="fruits" label="Fruit" hint="You can change this later." />
<bo-select v-model="fruit" :options="fruits" label="Fruit" disabled />`;

const sizesExample = `<bo-select v-model="fruit" :options="fruits" size="sm" aria-label="Small" />
<bo-select v-model="fruit" :options="fruits" aria-label="Default" />
<bo-select v-model="fruit" :options="fruits" size="lg" aria-label="Large" />`;
</script>

# Select

`bo-select` zeigt einen Auslöser, der wie ein Eingabefeld aussieht. Wenn Sie ihn öffnen, listet er Optionen auf, und Sie wählen einen Wert. Verwenden Sie die Komponente, wenn es mehr Optionen gibt, als in eine Radio-Gruppe passen.

## Verwendung {#usage}

Übergeben Sie die Optionen als Array an `options` und binden Sie den ausgewählten Wert mit `v-model`. Solange nichts ausgewählt ist, zeigt der Auslöser `placeholder`.

<ExampleFrame :code="basicExample">
  <bo-select v-model="fruit" :options="fruits" label="Fruit" />
</ExampleFrame>

## Optionen im Standard-Slot {#options-in-the-default-slot}

Wenn Sie `options` nicht setzen, rendert das Select die `bo-select-option`-Komponenten in seinem Standard-Slot. Der Auslöser zeigt die Beschriftung der ausgewählten Option auch dann, wenn die Liste geschlossen ist.

<ExampleFrame :code="slotExample">
  <bo-select v-model="plan" label="Plan" placeholder="Choose a plan">
    <bo-select-option value="free" label="Free" />
    <bo-select-option value="pro" label="Pro" description="Unlimited projects" />
    <bo-select-option value="team" label="Team" description="Shared workspaces" disabled />
  </bo-select>
</ExampleFrame>

## Geöffneter Zustand {#open-state}

Binden Sie `v-model:open`, um die Liste aus Ihrem eigenen Code zu öffnen oder zu schließen oder um auf das Öffnen zu reagieren. Wenn Sie es nicht binden, verwaltet das Select den geöffneten Zustand selbst.

<ExampleFrame :code="openExample">
  <div class="flex h-56 items-start gap-3">
    <bo-select v-model="fruit" v-model:open="open" :options="fruits" aria-label="Fruit" />
    <bo-button kind="outline" @click="open = !open">Toggle list</bo-button>
  </div>
</ExampleFrame>

## Validierung und Zustände {#validation-and-states}

Wenn Sie `error` setzen, erhält der Auslöser einen Rahmen in der Destructive-Farbe und `aria-invalid="true"`, und die Meldung ersetzt `hint`. Wenn Sie `required` setzen, zeigt die Beschriftung eine Pflichtfeldmarkierung. Wenn Sie `disabled` setzen, kann das Select weder den Fokus erhalten noch geöffnet werden.

<ExampleFrame :code="statesExample">
  <div class="flex flex-wrap items-start gap-6">
    <bo-select v-model="empty" :options="fruits" label="Fruit" required error="Choose a fruit." />
    <bo-select v-model="fruit" :options="fruits" label="Fruit" hint="You can change this later." />
    <bo-select v-model="fruit" :options="fruits" label="Fruit" disabled />
  </div>
</ExampleFrame>

## Größen {#sizes}

Der Auslöser ist standardmäßig 2,25rem hoch, wie ein Eingabefeld. Setzen Sie `size` auf `sm` für 2rem oder auf `lg` für 2,5rem. Wenn Sie `full-width` setzen, füllt der Auslöser seinen Container.

<ExampleFrame :code="sizesExample">
  <div class="flex flex-wrap items-center gap-3">
    <bo-select v-model="fruit" :options="fruits" size="sm" aria-label="Small" />
    <bo-select v-model="fruit" :options="fruits" aria-label="Default" />
    <bo-select v-model="fruit" :options="fruits" size="lg" aria-label="Large" />
  </div>
</ExampleFrame>

## Barrierefreiheit {#accessibility}

- Der Auslöser ist ein Button mit der Rolle `combobox`. Er setzt `aria-expanded`, `aria-controls` und, solange die Liste geöffnet ist, `aria-activedescendant` auf die hervorgehobene Option.
- Die Liste hat die Rolle `listbox`, und jede Option hat die Rolle `option` mit `aria-selected`.
- Der Fokus bleibt auf dem Auslöser. Drücken Sie die Eingabetaste, die Leertaste, die Nach-unten-Taste oder die Nach-oben-Taste, um die Liste zu öffnen, die Nach-oben- und die Nach-unten-Taste, um sich zu bewegen, Pos1 und Ende, um zur ersten oder letzten Option zu springen, die Eingabetaste oder die Leertaste, um eine Option zu wählen, und die Esc-Taste oder die Tabulatortaste, um die Liste zu schließen.
- Wenn es kein sichtbares `label` gibt, setzen Sie `aria-label` oder `aria-labelledby`.
- Wenn Sie `name` setzen, sendet ein verborgenes Eingabefeld den ausgewählten Wert mit seinem Formular.

## API-Referenz {#api-reference}

### Props von BoSelect {#boselect-props}

| Prop              | Typ                         | Standardwert         | Beschreibung                                                                                    |
| ----------------- | --------------------------- | -------------------- | ----------------------------------------------------------------------------------------------- |
| `id`              | `string`                    | Automatisch erzeugt  | Die ID des Auslösers, damit ein `label` darauf verweisen kann.                                  |
| `dataTestId`      | `string`                    | Automatisch erzeugt  | Die Test-ID des Wurzelelements.                                                                 |
| `modelValue`      | `string \| number`          | -                    | Der ausgewählte Wert. Binden Sie ihn mit `v-model`.                                             |
| `open`            | `boolean`                   | `false`              | Bei `true` ist die Liste geöffnet. Binden Sie den Wert mit `v-model:open`.                      |
| `options`         | `BoSelectOptionItem[]`      | -                    | Die Optionen. Wenn Sie sie nicht setzen, rendert das Select seinen Standard-Slot.               |
| `placeholder`     | `string`                    | `'Select an option'` | Der Text, den der Auslöser zeigt, solange nichts ausgewählt ist.                                |
| `label`           | `string`                    | -                    | Die sichtbare Beschriftung über dem Auslöser.                                                   |
| `description`     | `string`                    | -                    | Der ergänzende Text zwischen der Beschriftung und dem Auslöser.                                 |
| `hint`            | `string`                    | -                    | Der Hilfetext unter dem Auslöser. Er ist ausgeblendet, solange `error` gesetzt ist.             |
| `error`           | `string`                    | -                    | Der Fehlertext unter dem Auslöser. Wenn er gesetzt ist, wird das Select als ungültig markiert.  |
| `required`        | `boolean`                   | `false`              | Bei `true` ist das Select erforderlich und die Beschriftung zeigt eine Pflichtfeldmarkierung.   |
| `disabled`        | `boolean`                   | `false`              | Bei `true` kann das Select weder den Fokus erhalten noch geöffnet werden.                       |
| `name`            | `string`                    | -                    | Der Name des verborgenen Eingabefelds, das den ausgewählten Wert sendet.                        |
| `size`            | `'sm' \| 'default' \| 'lg'` | `'default'`          | Die Höhe des Auslösers.                                                                         |
| `fullWidth`       | `boolean`                   | `false`              | Bei `true` füllt der Auslöser die Breite seines Containers.                                     |
| `role`            | `string`                    | `'combobox'`         | Die ARIA-Rolle des Auslösers.                                                                   |
| `ariaLabel`       | `string`                    | -                    | Der zugängliche Name des Selects. Verwenden Sie ihn, wenn es keine sichtbare Beschriftung gibt. |
| `ariaLabelledBy`  | `string`                    | -                    | Die IDs der Elemente, die das Select beschriften.                                               |
| `ariaDescribedBy` | `string`                    | -                    | Die IDs weiterer Elemente, die das Select beschreiben.                                          |
| `ariaInvalid`     | `boolean \| string`         | -                    | Markiert das Select ohne Fehlermeldung als ungültig.                                            |

### Props von BoSelectOption {#boselectoption-props}

`BoSelectOptionItem`, der Typ jedes Eintrags in `options`, hat dieselben Felder.

| Prop          | Typ                | Standardwert        | Beschreibung                                                                   |
| ------------- | ------------------ | ------------------- | ------------------------------------------------------------------------------ |
| `value`       | `string \| number` | Erforderlich        | Der Wert, den das Model annimmt, wenn Sie die Option wählen.                   |
| `label`       | `string`           | Erforderlich        | Der sichtbare Text. Der Auslöser zeigt ihn, solange die Option ausgewählt ist. |
| `description` | `string`           | -                   | Der ergänzende Text unter der Beschriftung.                                    |
| `disabled`    | `boolean`          | `false`             | Bei `true` kann die Option weder hervorgehoben noch gewählt werden.            |
| `id`          | `string`           | Automatisch erzeugt | Die ID des Optionselements.                                                    |
| `dataTestId`  | `string`           | Automatisch erzeugt | Die Test-ID des Optionselements.                                               |

### Events {#events}

| Event               | Payload            | Beschreibung                                                      |
| ------------------- | ------------------ | ----------------------------------------------------------------- |
| `update:modelValue` | `string \| number` | Das Select löst es aus, wenn Sie eine Option wählen.              |
| `update:open`       | `boolean`          | Das Select löst es aus, wenn sich die Liste öffnet oder schließt. |

### Slots {#slots}

| Name      | Beschreibung                                                                                   |
| --------- | ---------------------------------------------------------------------------------------------- |
| `default` | Die `bo-select-option`-Komponenten. Der Slot wird verwendet, wenn `options` nicht gesetzt ist. |
