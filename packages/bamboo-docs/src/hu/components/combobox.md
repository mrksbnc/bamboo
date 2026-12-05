---
title: Combobox
description: Egy vagy több lehetőség kiválasztása kereshető listából.
category: form
tags:
  - combobox
  - autocomplete
  - select
  - search
outline: deep
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoCombobox, BoField } from '@mrksbnc/bamboo-vue';

const framework = ref<string>();
const picked = ref(['nuxt', 'astro']);
const zone = ref('cet');

const frameworks = [
  { value: 'next', label: 'Next.js' },
  { value: 'svelte', label: 'SvelteKit' },
  { value: 'nuxt', label: 'Nuxt' },
  { value: 'astro', label: 'Astro' },
];

const zones = [
  { value: 'cet', label: 'Budapest', description: 'UTC+1', group: 'Europe', keywords: ['Hungary'] },
  { value: 'gmt', label: 'London', description: 'UTC+0', group: 'Europe' },
  { value: 'est', label: 'New York', description: 'UTC-5', group: 'Americas' },
];

const basicExample = `<bo-combobox
  v-model="framework"
  :options="[
    { value: 'next', label: 'Next.js' },
    { value: 'svelte', label: 'SvelteKit' },
    { value: 'nuxt', label: 'Nuxt' },
    { value: 'astro', label: 'Astro' },
  ]"
  clearable
  aria-label="Framework"
  placeholder="Select framework..."
  search-placeholder="Search framework..."
/>`;

const multipleExample = `<bo-combobox
  v-model="picked"
  :options="frameworks"
  multiple
  aria-label="Frameworks"
/>`;

const groupExample = `<bo-field v-slot="field" label="Time zone">
  <bo-combobox
    v-bind="field"
    v-model="zone"
    :options="[
      {
        value: 'cet',
        label: 'Budapest',
        description: 'UTC+1',
        group: 'Europe',
        keywords: ['Hungary'],
      },
      { value: 'gmt', label: 'London', description: 'UTC+0', group: 'Europe' },
      { value: 'est', label: 'New York', description: 'UTC-5', group: 'Americas' },
    ]"
    full-width
  />
</bo-field>`;
</script>

# Combobox

A `bo-combobox` komponenst olyan listából való választáshoz használja, amely elég hosszú ahhoz, hogy keresni kelljen benne. Rövid listához használja a [`bo-select`](./select) komponenst. Műveletekhez használja a [`bo-command`](./command) komponenst.

## Alapvető használat {#basic-usage}

A `clearable` beállításával lehetővé teheti, hogy a felhasználók visszavonják a választásukat.

<ExampleFrame :code="basicExample">
  <bo-combobox
    v-model="framework"
    :options="frameworks"
    clearable
    aria-label="Framework"
    placeholder="Select framework..."
    search-placeholder="Search framework..."
  />
</ExampleFrame>

## Több érték {#several-values}

A `multiple` beállítása esetén az érték egy lista, és a panel minden választás után nyitva marad.

<ExampleFrame :code="multipleExample">
  <bo-combobox v-model="picked" :options="frameworks" multiple aria-label="Frameworks" />
</ExampleFrame>

## Csoportok egy mezőben {#groups-in-a-field}

Az azonos `group` értékű lehetőségek egy közös címsor alatt jelennek meg. Címke, leírás vagy hibaüzenet hozzáadásához helyezze a comboboxot egy [`bo-field`](./field) elembe.

<ExampleFrame :code="groupExample">
  <bo-field v-slot="field" class="max-w-xs" label="Time zone">
    <bo-combobox v-bind="field" v-model="zone" :options="zones" full-width />
  </bo-field>
</ExampleFrame>

## Keresés a szerveren {#search-on-a-server}

Állítsa be a `:should-filter="false"` értéket, kösse a `v-model:search` direktívát, és minden kérés után cserélje le az `options` értékét a kérés eredményére.

## Akadálymentesség {#accessibility}

- A kiváltó elem szerepköre `combobox`, és egy keresőmezőt és egy listát tartalmazó panelt nyit meg. A fókusz a keresőmezőre kerül, majd a panel bezárásakor visszatér a kiváltó elemre.
- A Fel és a Le nyílbillentyű megnyitja a panelt, és a lehetőségek között mozog, az Enter kiválaszt egy lehetőséget, az Esc pedig bezárja a panelt.
- Adjon nevet a kiváltó elemnek egy címkével vagy az `aria-label` attribútummal.

## API-referencia {#api-reference}

### Propok {#props}

| Prop                | Típus                                      | Alapértelmezett        | Leírás                                                                               |
| ------------------- | ------------------------------------------ | ---------------------- | ------------------------------------------------------------------------------------ |
| `v-model`           | `string \| number \| (string \| number)[]` | `undefined`            | A kiválasztott érték, vagy `multiple` esetén az értékek listája.                     |
| `v-model:open`      | `boolean`                                  | `false`                | Nyitott állapot.                                                                     |
| `v-model:search`    | `string`                                   | `''`                   | A keresett szöveg. A panel megnyitásakor törlődik.                                   |
| `options`           | `BoComboboxOption[]`                       | Kötelező               | A választható lehetőségek.                                                           |
| `multiple`          | `boolean`                                  | `false`                | Több érték kiválasztását teszi lehetővé.                                             |
| `clearable`         | `boolean`                                  | `false`                | Visszavonja a választást, ha a felhasználó ismét kiválasztja ugyanazt a lehetőséget. |
| `filter`            | `BoCommandFilter`                          | Minden szó             | Eldönti, mely lehetőségek egyeznek.                                                  |
| `shouldFilter`      | `boolean`                                  | `true`                 | Elrejti a nem egyező lehetőségeket.                                                  |
| `placeholder`       | `string`                                   | `'Select an option'`   | A kiváltó elem szövege, amíg nincs kiválasztott érték.                               |
| `searchPlaceholder` | `string`                                   | `'Search'`             | A keresőmező helykitöltő szövege és akadálymentes neve.                              |
| `emptyText`         | `string`                                   | `'No results found.'`  | A megjelenő szöveg, ha egyik lehetőség sem egyezik.                                  |
| `size`              | `'sm' \| 'default' \| 'lg'`                | `'default'`            | A kiváltó elem magassága.                                                            |
| `fullWidth`         | `boolean`                                  | `false`                | Kitölti a tároló szélességét.                                                        |
| `disabled`          | `boolean`                                  | `false`                | Megakadályozza a fókuszálást és a megnyitást.                                        |
| `required`          | `boolean`                                  | `false`                | Beállítja az `aria-required` attribútumot.                                           |
| `name`              | `string`                                   | `undefined`            | Az értéket beküldő rejtett beviteli mezők neve.                                      |
| `ariaLabel`         | `string`                                   | `undefined`            | A kiváltó elem akadálymentes neve.                                                   |
| `ariaLabelledBy`    | `string`                                   | `undefined`            | A kiváltó elemet címkéző elemek azonosítói.                                          |
| `ariaDescribedBy`   | `string`                                   | `undefined`            | A kiváltó elemet leíró elemek azonosítói.                                            |
| `ariaInvalid`       | `boolean \| 'true' \| 'false'`             | `undefined`            | Érvénytelen állapot.                                                                 |
| `id`                | `string`                                   | Automatikusan generált | A kiváltó elem azonosítója.                                                          |
| `dataTestId`        | `string`                                   | Automatikusan generált | Teszt azonosító attribútum.                                                          |

### Lehetőség {#option}

| Tulajdonság   | Típus              | Leírás                                                              |
| ------------- | ------------------ | ------------------------------------------------------------------- |
| `value`       | `string \| number` | A lehetőség értéke. Egyedinek kell lennie.                          |
| `label`       | `string`           | Látható szöveg.                                                     |
| `description` | `string`           | A címke alatti kiegészítő szöveg.                                   |
| `keywords`    | `string[]`         | További szavak, amelyek alapján a keresés megtalálja a lehetőséget. |
| `group`       | `string`           | A címsor, amely alatt a lehetőség megjelenik.                       |
| `disabled`    | `boolean`          | Megakadályozza a lehetőség kiválasztását.                           |

### Slotok {#slots}

| Slot     | Leírás                                                                |
| -------- | --------------------------------------------------------------------- |
| `value`  | A kiváltó elem szövege. Megkapja a kiválasztott `options` elemeket.   |
| `option` | Egy lehetőség tartalma. Megkapja az `option` és a `selected` értéket. |
