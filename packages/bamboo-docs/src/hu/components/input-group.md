---
title: Input Group
description: Ikonok, szöveg és gombok hozzáadása beviteli mezőhöz vagy szövegmezőhöz.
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

A `bo-input-group` komponenssel ikonokat, szöveget és gombokat adhat egy `bo-input` vagy egy `bo-textarea` elemhez. A csoport rajzolja meg a szegélyt és a fókuszkeretet, így a vezérlő és a kiegészítő elemei egyetlen mezőnek látszanak.

## Alapvető használat {#basic-usage}

Helyezzen a csoportba egy vezérlőt és tetszőleges számú `bo-input-group-addon` elemet.

<ExampleFrame :code="basicExample">
  <bo-input-group class="max-w-sm">
    <bo-input v-model="query" full-width placeholder="Search..." aria-label="Search" />
    <bo-input-group-addon><bo-icon icon="search" /></bo-input-group-addon>
    <bo-input-group-addon align="inline-end">12 results</bo-input-group-addon>
  </bo-input-group>
</ExampleFrame>

## Gombok {#buttons}

A kiegészítő elemben `xs` méretű gombot használjon.

<ExampleFrame :code="buttonExample">
  <bo-input-group class="max-w-sm">
    <bo-input-group-addon>https://</bo-input-group-addon>
    <bo-input v-model="website" full-width placeholder="example.com" aria-label="Website" />
    <bo-input-group-addon align="inline-end">
      <bo-button size="xs" kind="ghost" variant="secondary">Copy</bo-button>
    </bo-input-group-addon>
  </bo-input-group>
</ExampleFrame>

## Kiegészítő elemek felül és alul {#addons-above-and-below}

Az `align` prop `block-start` vagy `block-end` értékre állításával a kiegészítő elemet a vezérlő fölé vagy alá helyezheti.

<ExampleFrame :code="textareaExample">
  <bo-input-group class="max-w-sm">
    <bo-textarea v-model="message" placeholder="Write a message" aria-label="Message" />
    <bo-input-group-addon align="block-end">
      <span>{{ 120 - message.length }} characters left</span>
      <bo-button class="ms-auto" size="xs">Send</bo-button>
    </bo-input-group-addon>
  </bo-input-group>
</ExampleFrame>

## Akadálymentesség {#accessibility}

- Adjon nevet a vezérlőnek az `aria-label` attribútummal, vagy helyezze a csoportot egy [`bo-field`](./field) elembe. A vezérlő `label`, `description` és `error` propja nem fér el a csoporton belül.
- A kiegészítő elemre kattintva a vezérlő fókuszba kerül. A kiegészítő elemben lévő gombra vagy hivatkozásra kattintva nem.
- A kiegészítő elemek helyét a CSS `order` tulajdonsága határozza meg. Az olvasási sorrend megőrzéséhez a gombokat tartalmazó kiegészítő elemet a sablonban a vezérlő után helyezze el.
- Az érvénytelen és a letiltott állapot a vezérlőtől származik. A csoport ezeket követi.

## API-referencia {#api-reference}

### `bo-input-group` propok {#bo-input-group-props}

| Prop             | Típus                               | Alapértelmezett        | Leírás                                |
| ---------------- | ----------------------------------- | ---------------------- | ------------------------------------- |
| `id`             | `string`                            | Automatikusan generált | Az elem azonosítója.                  |
| `dataTestId`     | `string`                            | Automatikusan generált | Teszt azonosító attribútum.           |
| `ariaLabel`      | `HTMLAttributes['aria-label']`      | -                      | Akadálymentes név.                    |
| `ariaLabelledBy` | `HTMLAttributes['aria-labelledby']` | -                      | A csoportot címkéző elem azonosítója. |

### `bo-input-group-addon` propok {#bo-input-group-addon-props}

| Prop         | Típus                                                            | Alapértelmezett        | Leírás                      |
| ------------ | ---------------------------------------------------------------- | ---------------------- | --------------------------- |
| `id`         | `string`                                                         | Automatikusan generált | Az elem azonosítója.        |
| `dataTestId` | `string`                                                         | Automatikusan generált | Teszt azonosító attribútum. |
| `align`      | `'inline-start' \| 'inline-end' \| 'block-start' \| 'block-end'` | `inline-start`         | A kiegészítő elem helye.    |
