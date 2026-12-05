---
title: Input Group
description: Ergänzen Sie ein Eingabefeld oder eine Textarea um Icons, Text und Buttons.
category: form
tags:
  - input
  - textarea
  - addon
  - form
outline: deep
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoButton, BoIcon, BoInput, BoInputGroup, BoInputGroupAddon, BoKbd, BoTextarea } from '@mrksbnc/bamboo-vue';

const query = ref('');
const website = ref('');
const message = ref('');

const basicExample = `<bo-input-group>
  <bo-input v-model="query" full-width aria-label="Search" />
  <bo-input-group-addon>
    <bo-icon icon="search" />
  </bo-input-group-addon>
  <bo-input-group-addon align="inline-end">
    12 results
  </bo-input-group-addon>
</bo-input-group>`;

const buttonExample = `<bo-input-group>
  <bo-input-group-addon>https://</bo-input-group-addon>
  <bo-input v-model="website" full-width aria-label="Website" />
  <bo-input-group-addon align="inline-end">
    <bo-button size="xs" kind="ghost" variant="secondary">
      Copy
    </bo-button>
  </bo-input-group-addon>
</bo-input-group>`;

const textareaExample = `<bo-input-group>
  <bo-textarea v-model="message" aria-label="Message" />
  <bo-input-group-addon align="block-end">
    <span>{{ 120 - message.length }} characters left</span>
    <bo-button class="ms-auto" size="xs">Send</bo-button>
  </bo-input-group-addon>
</bo-input-group>`;
</script>

# Input Group

Verwenden Sie `bo-input-group`, um einem `bo-input` oder einer `bo-textarea` Icons, Text und Buttons hinzuzufügen. Die Gruppe zeichnet den Rahmen und den Fokusrahmen, sodass das Steuerelement und seine Addons wie ein einziges Feld aussehen.

## Grundlegende Verwendung {#basic-usage}

Platzieren Sie ein Steuerelement und beliebig viele `bo-input-group-addon`-Elemente in der Gruppe.

<ExampleFrame :code="basicExample">
  <bo-input-group class="max-w-sm">
    <bo-input v-model="query" full-width placeholder="Search..." aria-label="Search" />
    <bo-input-group-addon><bo-icon icon="search" /></bo-input-group-addon>
    <bo-input-group-addon align="inline-end">12 results</bo-input-group-addon>
  </bo-input-group>
</ExampleFrame>

## Buttons {#buttons}

Verwenden Sie in einem Addon einen Button der Größe `xs`.

<ExampleFrame :code="buttonExample">
  <bo-input-group class="max-w-sm">
    <bo-input-group-addon>https://</bo-input-group-addon>
    <bo-input v-model="website" full-width placeholder="example.com" aria-label="Website" />
    <bo-input-group-addon align="inline-end">
      <bo-button size="xs" kind="ghost" variant="secondary">Copy</bo-button>
    </bo-input-group-addon>
  </bo-input-group>
</ExampleFrame>

## Addons oberhalb und unterhalb {#addons-above-and-below}

Setzen Sie `align` auf `block-start` oder `block-end`, um ein Addon oberhalb oder unterhalb des Steuerelements zu platzieren.

<ExampleFrame :code="textareaExample">
  <bo-input-group class="max-w-sm">
    <bo-textarea v-model="message" placeholder="Write a message" aria-label="Message" />
    <bo-input-group-addon align="block-end">
      <span>{{ 120 - message.length }} characters left</span>
      <bo-button class="ms-auto" size="xs">Send</bo-button>
    </bo-input-group-addon>
  </bo-input-group>
</ExampleFrame>

## Barrierefreiheit {#accessibility}

- Geben Sie dem Steuerelement mit `aria-label` einen Namen, oder platzieren Sie die Gruppe in einem [`bo-field`](./field). Die Props `label`, `description` und `error` des Steuerelements passen nicht in die Gruppe.
- Ein Klick auf ein Addon setzt den Fokus auf das Steuerelement. Ein Klick auf einen Button oder einen Link im Addon tut das nicht.
- Addons werden mit CSS `order` verschoben. Um die Lesereihenfolge beizubehalten, platzieren Sie ein Addon mit Buttons in Ihrem Template nach dem Steuerelement.
- Der ungültige und der deaktivierte Zustand stammen vom Steuerelement. Die Gruppe übernimmt sie.

## API-Referenz {#api-reference}

### Props von `bo-input-group` {#bo-input-group-props}

| Prop             | Typ                                 | Standardwert        | Beschreibung                                 |
| ---------------- | ----------------------------------- | ------------------- | -------------------------------------------- |
| `id`             | `string`                            | Automatisch erzeugt | Element-ID.                                  |
| `dataTestId`     | `string`                            | Automatisch erzeugt | Test-ID-Attribut.                            |
| `ariaLabel`      | `HTMLAttributes['aria-label']`      | -                   | Zugänglicher Name.                           |
| `ariaLabelledBy` | `HTMLAttributes['aria-labelledby']` | -                   | ID des Elements, das die Gruppe beschriftet. |

### Props von `bo-input-group-addon` {#bo-input-group-addon-props}

| Prop         | Typ                                                              | Standardwert        | Beschreibung             |
| ------------ | ---------------------------------------------------------------- | ------------------- | ------------------------ |
| `id`         | `string`                                                         | Automatisch erzeugt | Element-ID.              |
| `dataTestId` | `string`                                                         | Automatisch erzeugt | Test-ID-Attribut.        |
| `align`      | `'inline-start' \| 'inline-end' \| 'block-start' \| 'block-end'` | `inline-start`      | Die Position des Addons. |
