---
title: Toggle Group
description: Koordiniere zusammengehörige Bedienelemente mit gedrücktem Zustand.
category: form
tags: [toggle-group, toggle, selection]
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoIcon, BoToggleGroup, BoToggleGroupItem } from '@mrksbnc/bamboo-vue';

const format = ref('list');
const filters = ref<string[]>(['open']);

const singleExample = `<div class="grid w-48 justify-items-start gap-2">
  <bo-toggle-group v-model="format" variant="outline" aria-label="View format">
    <bo-toggle-group-item value="list">List</bo-toggle-group-item>
    <bo-toggle-group-item value="grid">Grid</bo-toggle-group-item>
  </bo-toggle-group>
  <span class="min-h-5 text-sm text-bo-muted-foreground">{{ format || 'No format selected' }}</span>
</div>`;

const multipleExample = `<div class="grid w-48 justify-items-start gap-2">
  <bo-toggle-group v-model="filters" multiple aria-label="Filters">
    <bo-toggle-group-item value="open">Open</bo-toggle-group-item>
    <bo-toggle-group-item value="assigned">Assigned</bo-toggle-group-item>
  </bo-toggle-group>
  <span class="min-h-5 text-sm text-bo-muted-foreground">{{ filters.join(', ') }}</span>
</div>`;

const iconExample = `<bo-toggle-group size="sm" variant="outline" default-value="center" aria-label="Text alignment">
  <bo-toggle-group-item value="left" aria-label="Align left">
    <bo-icon icon="align_left" aria-hidden="true" />
  </bo-toggle-group-item>
  <bo-toggle-group-item value="center" aria-label="Align center">
    <bo-icon icon="align_center" aria-hidden="true" />
  </bo-toggle-group-item>
  <bo-toggle-group-item value="right" aria-label="Align right">
    <bo-icon icon="align_right" aria-hidden="true" />
  </bo-toggle-group-item>
</bo-toggle-group>`;

const verticalExample = `<bo-toggle-group orientation="vertical" variant="outline" default-value="light" aria-label="Theme">
  <bo-toggle-group-item value="light">Light</bo-toggle-group-item>
  <bo-toggle-group-item value="dark">Dark</bo-toggle-group-item>
  <bo-toggle-group-item value="system">System preference</bo-toggle-group-item>
</bo-toggle-group>`;

const variantsExample = `<div class="grid justify-items-start gap-3">
  <bo-toggle-group default-value="bold" aria-label="Text style">
    <bo-toggle-group-item value="bold">Bold</bo-toggle-group-item>
    <bo-toggle-group-item value="italic">Italic</bo-toggle-group-item>
    <bo-toggle-group-item value="underline">Underline</bo-toggle-group-item>
  </bo-toggle-group>
  <bo-toggle-group variant="outline" default-value="bold" aria-label="Text style (outline)">
    <bo-toggle-group-item value="bold">Bold</bo-toggle-group-item>
    <bo-toggle-group-item value="italic">Italic</bo-toggle-group-item>
    <bo-toggle-group-item value="underline">Underline</bo-toggle-group-item>
  </bo-toggle-group>
</div>`;

const sizesExample = `<div class="grid justify-items-start gap-3">
  <bo-toggle-group size="sm" variant="outline" default-value="day" aria-label="Range (small)">
    <bo-toggle-group-item value="day">Day</bo-toggle-group-item>
    <bo-toggle-group-item value="week">Week</bo-toggle-group-item>
    <bo-toggle-group-item value="month">Month</bo-toggle-group-item>
  </bo-toggle-group>
  <bo-toggle-group variant="outline" default-value="day" aria-label="Range">
    <bo-toggle-group-item value="day">Day</bo-toggle-group-item>
    <bo-toggle-group-item value="week">Week</bo-toggle-group-item>
    <bo-toggle-group-item value="month">Month</bo-toggle-group-item>
  </bo-toggle-group>
  <bo-toggle-group size="lg" variant="outline" default-value="day" aria-label="Range (large)">
    <bo-toggle-group-item value="day">Day</bo-toggle-group-item>
    <bo-toggle-group-item value="week">Week</bo-toggle-group-item>
    <bo-toggle-group-item value="month">Month</bo-toggle-group-item>
  </bo-toggle-group>
</div>`;
</script>

# Toggle Group

Verwende `bo-toggle-group`, wenn sich zusammengehörige Toggles eine Auswahl teilen. Verwende für jede Option ein `bo-toggle-group-item`. Die Elemente sind miteinander verbunden: Sie teilen sich Rahmen, und nur die äußeren Ecken sind abgerundet.

## Verwendung {#usage}

Verwende `v-model`, um den ausgewählten Wert zu binden. Wenn du `modelValue` übergibst, mit `v-model` oder einer einseitigen `:model-value`-Bindung, verwaltet die übergeordnete Komponente die Auswahl. Andernfalls legst du mit `defaultValue` die anfängliche Auswahl fest.

<ExampleFrame :code="singleExample">
  <div class="grid w-48 justify-items-start gap-2">
    <bo-toggle-group v-model="format" variant="outline" aria-label="View format">
      <bo-toggle-group-item value="list">List</bo-toggle-group-item>
      <bo-toggle-group-item value="grid">Grid</bo-toggle-group-item>
    </bo-toggle-group>
    <span class="min-h-5 text-sm text-bo-muted-foreground">{{ format || 'No format selected' }}</span>
  </div>
</ExampleFrame>

## Mehrfachauswahl {#multiple-selection}

Wenn du `multiple` setzt, enthält `v-model` ein `string[]`.

<ExampleFrame :code="multipleExample">
  <div class="grid w-48 justify-items-start gap-2">
    <bo-toggle-group v-model="filters" multiple aria-label="Filters">
      <bo-toggle-group-item value="open">Open</bo-toggle-group-item>
      <bo-toggle-group-item value="assigned">Assigned</bo-toggle-group-item>
    </bo-toggle-group>
    <span class="min-h-5 text-sm text-bo-muted-foreground">{{ filters.join(', ') }}</span>
  </div>
</ExampleFrame>

## Elemente mit Symbolen {#icon-items}

Ein Element kann nur ein Symbol enthalten. Gib jedem solchen Element mit `ariaLabel` einen zugänglichen Namen.

<ExampleFrame :code="iconExample">
  <bo-toggle-group size="sm" variant="outline" default-value="center" aria-label="Text alignment">
    <bo-toggle-group-item value="left" aria-label="Align left">
      <bo-icon icon="align_left" aria-hidden="true" />
    </bo-toggle-group-item>
    <bo-toggle-group-item value="center" aria-label="Align center">
      <bo-icon icon="align_center" aria-hidden="true" />
    </bo-toggle-group-item>
    <bo-toggle-group-item value="right" aria-label="Align right">
      <bo-icon icon="align_right" aria-hidden="true" />
    </bo-toggle-group-item>
  </bo-toggle-group>
</ExampleFrame>

## Varianten {#variants}

Die Variante `default` hat keinen Rahmen. Die Variante `outline` zeichnet einen Rahmen um jedes Element und einen kleinen Schatten um die Gruppe. In beiden Varianten verwenden die gedrückten Elemente den Akzenthintergrund.

<ExampleFrame :code="variantsExample">
  <div class="grid justify-items-start gap-3">
    <bo-toggle-group default-value="bold" aria-label="Text style">
      <bo-toggle-group-item value="bold">Bold</bo-toggle-group-item>
      <bo-toggle-group-item value="italic">Italic</bo-toggle-group-item>
      <bo-toggle-group-item value="underline">Underline</bo-toggle-group-item>
    </bo-toggle-group>
    <bo-toggle-group variant="outline" default-value="bold" aria-label="Text style (outline)">
      <bo-toggle-group-item value="bold">Bold</bo-toggle-group-item>
      <bo-toggle-group-item value="italic">Italic</bo-toggle-group-item>
      <bo-toggle-group-item value="underline">Underline</bo-toggle-group-item>
    </bo-toggle-group>
  </div>
</ExampleFrame>

## Größen {#sizes}

Die Größe legt die Höhe der Elemente fest: `sm` ist 32 px hoch, `default` 36 px und `lg` 40 px. Jedes Element hat einen horizontalen Innenabstand von 12 px.

<ExampleFrame :code="sizesExample">
  <div class="grid justify-items-start gap-3">
    <bo-toggle-group size="sm" variant="outline" default-value="day" aria-label="Range (small)">
      <bo-toggle-group-item value="day">Day</bo-toggle-group-item>
      <bo-toggle-group-item value="week">Week</bo-toggle-group-item>
      <bo-toggle-group-item value="month">Month</bo-toggle-group-item>
    </bo-toggle-group>
    <bo-toggle-group variant="outline" default-value="day" aria-label="Range">
      <bo-toggle-group-item value="day">Day</bo-toggle-group-item>
      <bo-toggle-group-item value="week">Week</bo-toggle-group-item>
      <bo-toggle-group-item value="month">Month</bo-toggle-group-item>
    </bo-toggle-group>
    <bo-toggle-group size="lg" variant="outline" default-value="day" aria-label="Range (large)">
      <bo-toggle-group-item value="day">Day</bo-toggle-group-item>
      <bo-toggle-group-item value="week">Week</bo-toggle-group-item>
      <bo-toggle-group-item value="month">Month</bo-toggle-group-item>
    </bo-toggle-group>
  </div>
</ExampleFrame>

## Vertikale Ausrichtung {#vertical-orientation}

In einer vertikalen Gruppe hat jedes Element die Breite des breitesten Elements, und der Inhalt ist am Anfang ausgerichtet. Die Pfeiltasten folgen der Ausrichtung.

<ExampleFrame :code="verticalExample">
  <bo-toggle-group orientation="vertical" variant="outline" default-value="light" aria-label="Theme">
    <bo-toggle-group-item value="light">Light</bo-toggle-group-item>
    <bo-toggle-group-item value="dark">Dark</bo-toggle-group-item>
    <bo-toggle-group-item value="system">System preference</bo-toggle-group-item>
  </bo-toggle-group>
</ExampleFrame>

## API-Referenz {#api-reference}

### Props von `BoToggleGroup` {#botogglegroup-props}

| Prop                | Typ                          | Standardwert        | Beschreibung                                                                                                                    |
| ------------------- | ---------------------------- | ------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `id` / `dataTestId` | `string`                     | Automatisch erzeugt | Die ID und die Test-ID der Gruppe.                                                                                              |
| `modelValue`        | `string \| string[]`         | -                   | Der ausgewählte Wert oder die ausgewählten Werte. Wenn du die Prop übergibst, verwaltet die übergeordnete Komponente die Werte. |
| `defaultValue`      | `string \| string[]`         | -                   | Die anfängliche Auswahl, wenn du `modelValue` nicht übergibst.                                                                  |
| `multiple`          | `boolean`                    | `false`             | Bei `true` können mehrere Elemente ausgewählt werden.                                                                           |
| `disabled`          | `boolean`                    | `false`             | Bei `true` kann kein Element ausgewählt werden.                                                                                 |
| `variant`           | `BoToggleVariant`            | `default`           | Die Oberfläche der Elemente: `default` oder `outline`.                                                                          |
| `size`              | `BoToggleSize`               | `default`           | Die Größe der Elemente: `sm`, `default` oder `lg`.                                                                              |
| `orientation`       | `'horizontal' \| 'vertical'` | `horizontal`        | Die Richtung der Elemente und der Navigation mit den Pfeiltasten.                                                               |
| `role`              | `string`                     | `group`             | Die ARIA-Rolle der Gruppe.                                                                                                      |
| `ariaLabel`         | `string`                     | -                   | Der zugängliche Name der Gruppe.                                                                                                |
| `ariaLabelledBy`    | `string`                     | -                   | Die ID des Elements, das die Gruppe beschriftet.                                                                                |

### Props von `BoToggleGroupItem` {#botogglegroupitem-props}

| Prop                | Typ       | Standardwert        | Beschreibung                                                                 |
| ------------------- | --------- | ------------------- | ---------------------------------------------------------------------------- |
| `id` / `dataTestId` | `string`  | Automatisch erzeugt | Die ID und die Test-ID des Elements.                                         |
| `value`             | `string`  | Erforderlich        | Der Wert, den das Element darstellt.                                         |
| `disabled`          | `boolean` | `false`             | Bei `true` kann das Element nicht ausgewählt werden.                         |
| `ariaLabel`         | `string`  | -                   | Der zugängliche Name. Setze ihn bei Elementen, die nur ein Symbol enthalten. |

### Events und Slots {#events-and-slots}

| Name                | Beschreibung                                            |
| ------------------- | ------------------------------------------------------- |
| `update:modelValue` | Wird ausgelöst, wenn sich die Auswahl ändert.           |
| `default`           | Die Elemente der Gruppe oder der Inhalt eines Elements. |
