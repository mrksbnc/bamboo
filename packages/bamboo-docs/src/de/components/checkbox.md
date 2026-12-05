---
title: Checkbox
description: Ein binäres Formularelement mit den Zuständen aktiviert, nicht aktiviert und unbestimmt.
category: form
tags: [checkbox, form, input, validation]
---

<script setup lang="ts">
import { computed, reactive, ref } from 'vue';
import { BoCheckbox } from '@mrksbnc/bamboo-vue';

const accepted = ref(false);
const items = reactive([
	{ label: 'Inbox', checked: true },
	{ label: 'Drafts', checked: false },
]);
const allChecked = computed(() => items.every((item) => item.checked));
const someChecked = computed(() => !allChecked.value && items.some((item) => item.checked));

function checkAll(value: boolean): void {
	items.forEach((item) => {
		item.checked = value;
	});
}

const basicExample = `<bo-checkbox v-model="accepted" label="Accept the terms" />`;

const indeterminateExample = `<bo-checkbox
  :model-value="allChecked"
  :indeterminate="someChecked"
  label="Select all"
  @update:model-value="checkAll"
/>
<bo-checkbox v-for="item in items" :key="item.label" v-model="item.checked" :label="item.label" />`;

const statesExample = `<bo-checkbox label="Accept the terms" required />
<bo-checkbox label="Subscribe" hint="We send at most one email a week." />
<bo-checkbox label="Accept the terms" required error="You must accept the terms." />
<bo-checkbox label="Disabled" disabled />`;

const sizesExample = `<bo-checkbox size="sm" :model-value="true" label="Small" />
<bo-checkbox :model-value="true" label="Default" />
<bo-checkbox size="lg" :model-value="true" label="Large" />`;
</script>

# Checkbox

`bo-checkbox` umschließt eine native Checkbox mit einer Beschriftung, einem Hilfetext, einer Markierung für Pflichtfelder und einem unbestimmten Zustand.

## Verwendung {#usage}

Binden Sie den aktivierten Zustand mit `v-model`. Das Model ist standardmäßig `false`.

<ExampleFrame :code="basicExample">
  <bo-checkbox v-model="accepted" label="Accept the terms" />
</ExampleFrame>

## Unbestimmter Zustand {#indeterminate-state}

Wenn Sie `indeterminate` setzen, zeigt die Checkbox ein Minuszeichen an, und das native Eingabefeld meldet den gemischten Zustand an assistive Technologien. Der gemischte Zustand hat Vorrang vor dem aktivierten Zustand und bleibt synchron, wenn sich das Model ändert. Ein Klick hebt ihn auf und löst `update:indeterminate` aus, sodass Sie ihn auch mit `v-model:indeterminate` binden können.

Ein typischer Anwendungsfall ist eine Checkbox, die alle Elemente einer Liste auswählt:

<ExampleFrame :code="indeterminateExample">
  <div class="grid gap-3">
    <bo-checkbox
      :model-value="allChecked"
      :indeterminate="someChecked"
      label="Select all"
      @update:model-value="checkAll"
    />
    <bo-checkbox v-for="item in items" :key="item.label" v-model="item.checked" :label="item.label" />
  </div>
</ExampleFrame>

## Validierung und Zustände {#validation-and-states}

Wenn Sie `required` setzen, ist das native Eingabefeld erforderlich, und die Beschriftung zeigt ein rotes Sternchen an. Wenn Sie `error` setzen, erhält das Kästchen einen Rahmen in der Farbe `destructive`, das Eingabefeld erhält `aria-invalid="true"`, und die Meldung ersetzt `hint`. Wenn Sie `disabled` setzen, werden das Kästchen und die Beschriftung abgeblendet.

<ExampleFrame :code="statesExample">
  <div class="grid gap-4">
    <bo-checkbox label="Accept the terms" required />
    <bo-checkbox label="Subscribe" hint="We send at most one email a week." />
    <bo-checkbox label="Accept the terms" required error="You must accept the terms." />
    <bo-checkbox label="Disabled" disabled />
  </div>
</ExampleFrame>

## Größen {#sizes}

Das Kästchen ist standardmäßig 1 rem groß. Setzen Sie `size` auf `sm` für 0,875 rem oder auf `lg` für 1,25 rem.

<ExampleFrame :code="sizesExample">
  <div class="flex flex-wrap items-center gap-6">
    <bo-checkbox size="sm" :model-value="true" label="Small" />
    <bo-checkbox :model-value="true" label="Default" />
    <bo-checkbox size="lg" :model-value="true" label="Large" />
  </div>
</ExampleFrame>

Wenn `label` nicht ausreicht, platzieren Sie Ihren eigenen Beschriftungsinhalt im Default-Slot.

## Barrierefreiheit {#accessibility}

- Das Bedienelement ist eine native Checkbox in einem `label`, daher schaltet ein Klick auf die Beschriftung sie um.
- Wenn keine sichtbare Beschriftung vorhanden ist, setzen Sie `aria-label`. Bamboo setzt es nur auf das Eingabefeld.
- Der Hinweis oder der Fehler ist über `aria-describedby` mit dem Eingabefeld verknüpft, zusammen mit allen IDs, die Sie in `ariaDescribedBy` übergeben.
- Die Markierung für Pflichtfelder ist für assistive Technologien ausgeblendet, weil das native Attribut `required` dies bereits ansagt.

## API-Referenz {#api-reference}

### Props {#props}

| Prop              | Typ                         | Standardwert        | Beschreibung                                                                                               |
| ----------------- | --------------------------- | ------------------- | ---------------------------------------------------------------------------------------------------------- |
| `id`              | `string`                    | Automatisch erzeugt | Die ID des nativen Eingabefelds.                                                                           |
| `dataTestId`      | `string`                    | Automatisch erzeugt | Die Test-ID des nativen Eingabefelds.                                                                      |
| `modelValue`      | `boolean`                   | `false`             | Der aktivierte Zustand. Binden Sie ihn mit `v-model`.                                                      |
| `indeterminate`   | `boolean`                   | `false`             | Bei `true` zeigt die Checkbox den gemischten Zustand an. Binden Sie ihn mit `v-model:indeterminate`.       |
| `label`           | `string`                    | -                   | Der sichtbare Beschriftungstext.                                                                           |
| `size`            | `'sm' \| 'default' \| 'lg'` | `'default'`         | Die Größe des Kästchens.                                                                                   |
| `required`        | `boolean`                   | `false`             | Bei `true` ist die Checkbox erforderlich, und die Beschriftung zeigt eine Markierung für Pflichtfelder an. |
| `hint`            | `string`                    | -                   | Der Hilfetext unter der Checkbox. Er ist ausgeblendet, solange `error` gesetzt ist.                        |
| `error`           | `string`                    | -                   | Der Fehlertext unter der Checkbox. Wenn er gesetzt ist, wird die Checkbox als ungültig markiert.           |
| `disabled`        | `boolean`                   | `false`             | Bei `true` kann die Checkbox weder den Fokus erhalten noch geändert werden.                                |
| `name`            | `string`                    | -                   | Der Name, den die Checkbox mit ihrem Formular übermittelt.                                                 |
| `value`           | `string`                    | -                   | Der Wert, den die Checkbox im aktivierten Zustand mit ihrem Formular übermittelt.                          |
| `role`            | `string`                    | -                   | Die ARIA-Rolle des nativen Eingabefelds.                                                                   |
| `ariaLabel`       | `string`                    | -                   | Der zugängliche Name der Checkbox. Verwenden Sie ihn, wenn keine sichtbare Beschriftung vorhanden ist.     |
| `ariaDescribedBy` | `string`                    | -                   | Die IDs zusätzlicher Elemente, die die Checkbox beschreiben.                                               |
| `ariaInvalid`     | `boolean \| string`         | -                   | Markiert die Checkbox ohne Fehlermeldung als ungültig.                                                     |

### Events {#events}

| Event                  | Payload   | Beschreibung                                                                         |
| ---------------------- | --------- | ------------------------------------------------------------------------------------ |
| `update:modelValue`    | `boolean` | Die Checkbox löst es aus, wenn sich der aktivierte Zustand ändert.                   |
| `update:indeterminate` | `boolean` | Die Checkbox löst es mit `false` aus, wenn ein Klick den gemischten Zustand aufhebt. |

### Slots {#slots}

| Name      | Beschreibung                                         |
| --------- | ---------------------------------------------------- |
| `default` | Der eigene Inhalt neben dem Kästchen, unter `label`. |
