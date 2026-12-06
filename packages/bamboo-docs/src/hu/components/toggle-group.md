---
title: Toggle Group
description: Egymáshoz kapcsolódó, lenyomott állapotú vezérlők összehangolása.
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

A `bo-toggle-group` komponenst akkor használd, ha egymáshoz kapcsolódó váltógombok egyetlen kijelölésen osztoznak. Minden lehetőséghez használj egy `bo-toggle-group-item` elemet. Az elemek összekapcsolódnak: közös szegélyük van, és csak a külső sarkaik lekerekítettek.

## Használat {#usage}

A kijelölt értéket a `v-model` direktívával kötheted. Ha átadod a `modelValue` értékét, akár `v-model`, akár egyirányú `:model-value` kötéssel, a kijelölés a szülőkomponenshez tartozik. Ellenkező esetben a kezdeti kijelölést a `defaultValue` proppal állíthatod be.

<ExampleFrame :code="singleExample">
  <div class="grid w-48 justify-items-start gap-2">
    <bo-toggle-group v-model="format" variant="outline" aria-label="View format">
      <bo-toggle-group-item value="list">List</bo-toggle-group-item>
      <bo-toggle-group-item value="grid">Grid</bo-toggle-group-item>
    </bo-toggle-group>
    <span class="min-h-5 text-sm text-bo-muted-foreground">{{ format || 'No format selected' }}</span>
  </div>
</ExampleFrame>

## Többszörös kijelölés {#multiple-selection}

Ha beállítod a `multiple` propot, a `v-model` egy `string[]` tömböt tartalmaz.

<ExampleFrame :code="multipleExample">
  <div class="grid w-48 justify-items-start gap-2">
    <bo-toggle-group v-model="filters" multiple aria-label="Filters">
      <bo-toggle-group-item value="open">Open</bo-toggle-group-item>
      <bo-toggle-group-item value="assigned">Assigned</bo-toggle-group-item>
    </bo-toggle-group>
    <span class="min-h-5 text-sm text-bo-muted-foreground">{{ filters.join(', ') }}</span>
  </div>
</ExampleFrame>

## Ikonelemek {#icon-items}

Egy elem tartalmazhat csak ikont is. Mindegyiknek adj akadálymentes nevet az `ariaLabel` proppal.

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

## Változatok {#variants}

A `default` változatnak nincs szegélye. Az `outline` változat minden elem köré szegélyt, a csoport köré pedig enyhe árnyékot rajzol. A lenyomott elemek mindkét változatban a kiemelő háttérszínt használják.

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

## Méretek {#sizes}

A méret az elemek magasságát adja meg: az `sm` 32 px, a `default` 36 px, az `lg` pedig 40 px magas. Minden elem vízszintes belső margója 12 px.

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

## Függőleges tájolás {#vertical-orientation}

Függőleges csoportban minden elem a legszélesebb elem szélességét veszi fel, a tartalom pedig a kezdőoldalhoz igazodik. A nyílbillentyűk a tájolást követik.

<ExampleFrame :code="verticalExample">
  <bo-toggle-group orientation="vertical" variant="outline" default-value="light" aria-label="Theme">
    <bo-toggle-group-item value="light">Light</bo-toggle-group-item>
    <bo-toggle-group-item value="dark">Dark</bo-toggle-group-item>
    <bo-toggle-group-item value="system">System preference</bo-toggle-group-item>
  </bo-toggle-group>
</ExampleFrame>

## API-referencia {#api-reference}

### `BoToggleGroup` propok {#botogglegroup-props}

| Prop                | Típus                        | Alapértelmezett        | Leírás                                                                   |
| ------------------- | ---------------------------- | ---------------------- | ------------------------------------------------------------------------ |
| `id` / `dataTestId` | `string`                     | Automatikusan generált | A csoport azonosítója és teszt azonosítója.                              |
| `modelValue`        | `string \| string[]`         | -                      | A kijelölt érték vagy értékek. Ha átadod, a szülőkomponenshez tartoznak. |
| `defaultValue`      | `string \| string[]`         | -                      | A kezdeti kijelölés, ha nem adod át a `modelValue` értékét.              |
| `multiple`          | `boolean`                    | `false`                | Ha `true`, több elem is kijelölhető.                                     |
| `disabled`          | `boolean`                    | `false`                | Ha `true`, egyik elem sem jelölhető ki.                                  |
| `variant`           | `BoToggleVariant`            | `default`              | Az elemek felülete: `default` vagy `outline`.                            |
| `size`              | `BoToggleSize`               | `default`              | Az elemek mérete: `sm`, `default` vagy `lg`.                             |
| `orientation`       | `'horizontal' \| 'vertical'` | `horizontal`           | Az elemek és a nyílbillentyűs navigáció iránya.                          |
| `role`              | `string`                     | `group`                | A csoport ARIA-szerepköre.                                               |
| `ariaLabel`         | `string`                     | -                      | A csoport akadálymentes neve.                                            |
| `ariaLabelledBy`    | `string`                     | -                      | A csoportot megnevező elem azonosítója.                                  |

### `BoToggleGroupItem` propok {#botogglegroupitem-props}

| Prop                | Típus     | Alapértelmezett        | Leírás                                                             |
| ------------------- | --------- | ---------------------- | ------------------------------------------------------------------ |
| `id` / `dataTestId` | `string`  | Automatikusan generált | Az elem azonosítója és teszt azonosítója.                          |
| `value`             | `string`  | Kötelező               | Az érték, amelyet az elem képvisel.                                |
| `disabled`          | `boolean` | `false`                | Ha `true`, az elem nem jelölhető ki.                               |
| `ariaLabel`         | `string`  | -                      | Az akadálymentes név. A csak ikont tartalmazó elemeken állítsd be. |

### Események és slotok {#events-and-slots}

| Név                 | Leírás                                   |
| ------------------- | ---------------------------------------- |
| `update:modelValue` | A kijelölés megváltozásakor bocsátja ki. |
| `default`           | A csoport elemei vagy egy elem tartalma. |
