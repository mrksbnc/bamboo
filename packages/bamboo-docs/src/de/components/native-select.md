---
title: Native Select
description: Wählen Sie mit dem integrierten Select des Browsers eine Option aus.
category: form
tags: [native-select, select, form]
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoNativeSelect } from '@mrksbnc/bamboo-vue';

const fruits = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'blueberry', label: 'Blueberry' },
  { value: 'grapes', label: 'Grapes', disabled: true },
];
const fruit = ref();
const city = ref('budapest');
const size = ref('m');
const example = `<div class="grid gap-2">
  <bo-native-select v-model="fruit" :options="fruits" label="Fruit" placeholder="Select a fruit" />
  <span class="text-sm text-bo-muted-foreground">Selected: {{ fruit ?? 'nothing' }}</span>
</div>`;
const slotExample = `<bo-native-select v-model="city" label="City">
  <optgroup label="Hungary">
    <option value="budapest">Budapest</option>
    <option value="debrecen">Debrecen</option>
  </optgroup>
  <optgroup label="Austria">
    <option value="vienna">Vienna</option>
  </optgroup>
</bo-native-select>`;
const stateExample = `<div class="grid w-full max-w-xs gap-4">
  <bo-native-select
    v-model="size"
    :options="[{ value: 's', label: 'Small' }, { value: 'm', label: 'Medium' }]"
    size="sm"
    aria-label="Size"
  />
  <bo-native-select
    :options="fruits"
    label="Fruit"
    placeholder="Select a fruit"
    error="Choose a fruit."
    full-width
  />
  <bo-native-select
    :options="fruits"
    label="Disabled"
    placeholder="Select a fruit"
    disabled
    full-width
  />
</div>`;
</script>

# Native Select

Verwenden Sie `bo-native-select`, wenn Sie die browsereigene Optionsliste verwenden möchten, zum Beispiel auf Mobilgeräten oder in langen Formularen. Das geschlossene Steuerelement ist 36 px hoch (32 px in der kleinen Größe) und hat einen Radius von 8 px, ein Chevron am Ende und einen Fokusrahmen von 2 px. Wenn Sie benutzerdefinierte Optionsinhalte oder eine Suche benötigen, verwenden Sie `bo-select`.

## Verwendung {#usage}

Übergeben Sie `options` als Objekte der Form `{ value, label, disabled? }`. Das Model erhält den ursprünglichen Wert der Option, sodass Zahlen Zahlen bleiben. Wenn Sie `placeholder` setzen, erscheint der Platzhalter in abgeschwächtem Text, solange nichts ausgewählt ist.

<ExampleFrame :code="example">
  <div class="grid gap-2">
    <bo-native-select v-model="fruit" :options="fruits" label="Fruit" placeholder="Select a fruit" />
    <span class="text-sm text-bo-muted-foreground">Selected: {{ fruit ?? 'nothing' }}</span>
  </div>
</ExampleFrame>

## Optionen im Slot {#options-in-the-slot}

Sie können `<option>`- und `<optgroup>`-Elemente über den Standard-Slot übergeben. Sie werden nach den `options` gerendert.

<ExampleFrame :code="slotExample">
  <bo-native-select v-model="city" label="City">
    <optgroup label="Hungary">
      <option value="budapest">Budapest</option>
      <option value="debrecen">Debrecen</option>
    </optgroup>
    <optgroup label="Austria">
      <option value="vienna">Vienna</option>
    </optgroup>
  </bo-native-select>
</ExampleFrame>

## Größe, Fehler und deaktivierter Zustand {#size-errors-and-disabled-state}

Das Steuerelement ist so breit wie seine längste Option. Wenn Sie `full-width` setzen, füllt es seinen Container. Wenn Sie `error` setzen, rendert es den Rahmen für ungültige Eingaben und setzt `aria-invalid="true"`.

<ExampleFrame :code="stateExample">
  <div class="grid w-full max-w-xs gap-4">
    <bo-native-select v-model="size" :options="[{ value: 's', label: 'Small' }, { value: 'm', label: 'Medium' }]" size="sm" aria-label="Size" />
    <bo-native-select :options="fruits" label="Fruit" placeholder="Select a fruit" error="Choose a fruit." full-width />
    <bo-native-select :options="fruits" label="Disabled" placeholder="Select a fruit" disabled full-width />
  </div>
</ExampleFrame>

## API {#api}

### Props {#props}

| Prop                                               | Typ                      | Standardwert        | Beschreibung                                                                                                  |
| -------------------------------------------------- | ------------------------ | ------------------- | ------------------------------------------------------------------------------------------------------------- |
| `id` / `dataTestId`                                | `string`                 | Automatisch erzeugt | Die ID des `<select>` und die Test-ID des Wurzelelements.                                                     |
| `modelValue`                                       | `string \| number`       | `undefined`         | Der ausgewählte Wert, gebunden mit `v-model`.                                                                 |
| `options`                                          | `BoNativeSelectOption[]` | `[]`                | Die zu rendernden Optionen als Objekte der Form `{ value, label, disabled? }`.                                |
| `placeholder`                                      | `string`                 | -                   | Der Text, der angezeigt wird, solange nichts ausgewählt ist.                                                  |
| `size`                                             | `sm \| default`          | `'default'`         | Die Höhe des Steuerelements: 32 px oder 36 px.                                                                |
| `fullWidth`                                        | `boolean`                | `false`             | Bei `true` füllt das Steuerelement seinen Container.                                                          |
| `label`                                            | `string`                 | -                   | Die sichtbare Beschriftung.                                                                                   |
| `description` / `hint`                             | `string`                 | -                   | Der ergänzende Text unter dem Steuerelement.                                                                  |
| `error`                                            | `string`                 | -                   | Die Fehlermeldung. Wenn Sie sie setzen, ist das Steuerelement ungültig, und die Meldung ersetzt andere Texte. |
| `required`                                         | `boolean`                | `false`             | Bei `true` muss der Benutzer einen Wert auswählen, und die Beschriftung zeigt eine Markierung an.             |
| `disabled`                                         | `boolean`                | `false`             | Bei `true` lässt sich das Steuerelement weder fokussieren noch ändern und wird abgeblendet.                   |
| `name` / `autocomplete`                            | `string`                 | -                   | Der Formularname und der Hinweis für das automatische Ausfüllen.                                              |
| `autofocus`                                        | `boolean`                | `false`             | Bei `true` erhält das Steuerelement beim Einbinden den Fokus.                                                 |
| `ariaLabel` / `ariaLabelledBy` / `ariaDescribedBy` | `string`                 | -                   | Der zugängliche Name und die Beschreibung.                                                                    |
| `ariaInvalid`                                      | `boolean \| string`      | -                   | Der ungültige Zustand. Bei `true` oder `'true'` rendert das Steuerelement den Rahmen für ungültige Eingaben.  |

### Events, Slots und Methoden {#events-slots-and-methods}

| Name                        | Art                     | Beschreibung                                       |
| --------------------------- | ----------------------- | -------------------------------------------------- |
| `update:modelValue`         | Event                   | Der ausgewählte Wert hat sich geändert.            |
| `focus` / `blur` / `change` | Event                   | Das native Select hat das Event ausgelöst.         |
| `default`                   | Slot                    | Zusätzliche `<option>`- und `<optgroup>`-Elemente. |
| `focus`                     | bereitgestellte Methode | Verschiebt den Fokus auf das native Select.        |
