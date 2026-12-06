---
title: Button Group
description: Összetartozó gombok csoportosítása közös stílussal és kijelöléssel.
category: form
tags:
  - button-group
  - buttons
  - selection
  - toolbar
outline: deep
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoButton, BoButtonGroup, BoButtonGroupItem, BoIcon } from '@mrksbnc/bamboo-vue';

const alignment = ref<string | number>('left');
const filters = ref<(string | number)[]>(['open']);
const view = ref<string | number>('list');
const status = ref<string | number>('published');

const basicExample = `<bo-button-group>
  <bo-button kind="outline" variant="secondary">Archive</bo-button>
  <bo-button kind="outline" variant="secondary">Report</bo-button>
  <bo-button
    kind="outline"
    variant="secondary"
    prefix-icon="chevron_down"
    aria-label="More actions"
  />
</bo-button-group>`;

const singleExample = `<div class="grid gap-2">
  <bo-button-group v-model="alignment">
    <bo-button-group-item value="left">Left</bo-button-group-item>
    <bo-button-group-item value="center">Center</bo-button-group-item>
    <bo-button-group-item value="right">Right</bo-button-group-item>
  </bo-button-group>
  <span class="text-sm text-bo-muted-foreground">Selected: {{ alignment }}</span>
</div>`;

const multipleExample = `<div class="grid gap-2">
  <bo-button-group v-model="filters" multiple>
    <bo-button-group-item value="open">Open</bo-button-group-item>
    <bo-button-group-item value="assigned">Assigned</bo-button-group-item>
    <bo-button-group-item value="review">Review</bo-button-group-item>
  </bo-button-group>
  <span class="text-sm text-bo-muted-foreground">
    {{ filters.length ? filters.join(', ') : 'Nothing selected' }}
  </span>
</div>`;

const layoutExample = `<div class="grid w-full max-w-sm gap-4">
  <bo-button-group :attached="false">
    <bo-button-group-item value="list">List</bo-button-group-item>
    <bo-button-group-item value="board">Board</bo-button-group-item>
  </bo-button-group>
  <bo-button-group orientation="vertical" full-width>
    <bo-button-group-item value="overview">Overview</bo-button-group-item>
    <bo-button-group-item value="activity">Activity</bo-button-group-item>
  </bo-button-group>
</div>`;

const variantsExample = `<div class="flex flex-wrap gap-3">
  <bo-button-group v-model="status" variant="primary">
    <bo-button-group-item value="draft">Draft</bo-button-group-item>
    <bo-button-group-item value="published">Published</bo-button-group-item>
  </bo-button-group>
  <bo-button-group v-model="status" variant="secondary">
    <bo-button-group-item value="draft">Draft</bo-button-group-item>
    <bo-button-group-item value="published">Published</bo-button-group-item>
  </bo-button-group>
</div>`;

const sizesExample = `<div class="grid gap-3">
  <bo-button-group size="sm">
    <bo-button-group-item value="sm">Small</bo-button-group-item>
    <bo-button-group-item value="sm-2">Small</bo-button-group-item>
  </bo-button-group>
  <bo-button-group size="default">
    <bo-button-group-item value="default">Default</bo-button-group-item>
    <bo-button-group-item value="default-2">Default</bo-button-group-item>
  </bo-button-group>
  <bo-button-group size="lg">
    <bo-button-group-item value="lg">Large</bo-button-group-item>
    <bo-button-group-item value="lg-2">Large</bo-button-group-item>
  </bo-button-group>
</div>`;

const itemExample = `<div class="flex flex-wrap items-center gap-3">
  <bo-button-group v-model="view">
    <bo-button-group-item value="list" aria-label="List view">
      <bo-icon icon="list" aria-hidden="true" />
    </bo-button-group-item>
    <bo-button-group-item value="board" aria-label="Board view">
      <bo-icon icon="grid" aria-hidden="true" />
    </bo-button-group-item>
    <bo-button-group-item value="disabled" disabled>Unavailable</bo-button-group-item>
  </bo-button-group>
  <span class="w-12 text-sm text-bo-muted-foreground">{{ view }}</span>
</div>`;
</script>

# Button Group

A `bo-button-group` komponenssel összetartozó gombokat egyesíthetsz egyetlen vezérlővé, például eszköztárrá vagy osztott gombbá, vagy `bo-button-group-item` gyermekelemekből kompakt kiválasztó vezérlőt hozhatsz létre.

## Alapvető használat {#basic-usage}

Helyezz `bo-button` gyermekelemeket egy csoportba az összekapcsolásukhoz: közös szegélyük lesz, és csak a külső sarkaik lekerekítettek. A gombok a csoport `size` és `variant` értékét használják, hacsak nem állítasz be rajtuk sajátot.

<ExampleFrame :code="basicExample">
  <bo-button-group>
    <bo-button kind="outline" variant="secondary">Archive</bo-button>
    <bo-button kind="outline" variant="secondary">Report</bo-button>
    <bo-button kind="outline" variant="secondary" prefix-icon="chevron_down" aria-label="More actions" />
  </bo-button-group>
</ExampleFrame>

## Egyszeres kijelölés {#single-selection}

Kiválasztó vezérlőhöz használj `bo-button-group-item` gyermekelemeket és `v-model` direktívát. Alapértelmezés szerint a `v-model` egyetlen kiválasztott karakterláncot vagy számot tartalmaz. Ha ismét kiválasztod az aktuális elemet, a kijelölés törlődik, kivéve, ha beállítottad a `required` propot.

<ExampleFrame :code="singleExample">
  <div class="grid gap-2">
    <bo-button-group v-model="alignment">
      <bo-button-group-item value="left">Left</bo-button-group-item>
      <bo-button-group-item value="center">Center</bo-button-group-item>
      <bo-button-group-item value="right">Right</bo-button-group-item>
    </bo-button-group>
    <span class="text-sm text-bo-muted-foreground">Selected: {{ alignment }}</span>
  </div>
</ExampleFrame>

## Többszörös kijelölés {#multiple-selection}

Ha beállítod a `multiple` propot, a `v-model` egy tömböt tartalmaz. Ha legalább egy elemnek kijelölve kell maradnia, állítsd be a `required` propot.

<ExampleFrame :code="multipleExample">
  <div class="grid gap-2">
    <bo-button-group v-model="filters" multiple>
      <bo-button-group-item value="open">Open</bo-button-group-item>
      <bo-button-group-item value="assigned">Assigned</bo-button-group-item>
      <bo-button-group-item value="review">Review</bo-button-group-item>
    </bo-button-group>
    <span class="text-sm text-bo-muted-foreground">{{ filters.length ? filters.join(', ') : 'Nothing selected' }}</span>
  </div>
</ExampleFrame>

## Elrendezés és összekapcsolás {#layout-and-attachment}

Az összekapcsolt csoportok elemeinek közös a szegélye, és csak a külső sarkok lekerekítettek. Különálló, térközzel elválasztott gombokhoz állítsd be a `:attached="false"` értéket. Egymás alá rendezett vezérlőkhöz használd az `orientation="vertical"` és a `fullWidth` beállítást.

<ExampleFrame :code="layoutExample">
  <div class="grid w-full max-w-sm gap-4">
    <bo-button-group :attached="false">
      <bo-button-group-item value="list">List</bo-button-group-item>
      <bo-button-group-item value="board">Board</bo-button-group-item>
    </bo-button-group>
    <bo-button-group orientation="vertical" full-width>
      <bo-button-group-item value="overview">Overview</bo-button-group-item>
      <bo-button-group-item value="activity">Activity</bo-button-group-item>
    </bo-button-group>
  </div>
</ExampleFrame>

## Változatok {#variants}

Az elemek semleges, körvonalas gombokként jelennek meg. A `variant` a kijelölt elem színét határozza meg. Az alapértelmezett érték a `secondary`, amely semleges kitöltés. Egy elem saját `variant` értéket is beállíthat.

<ExampleFrame :code="variantsExample">
  <div class="flex flex-wrap gap-3">
    <bo-button-group v-model="status" variant="primary">
      <bo-button-group-item value="draft">Draft</bo-button-group-item>
      <bo-button-group-item value="published">Published</bo-button-group-item>
    </bo-button-group>
    <bo-button-group v-model="status" variant="secondary">
      <bo-button-group-item value="draft">Draft</bo-button-group-item>
      <bo-button-group-item value="published">Published</bo-button-group-item>
    </bo-button-group>
  </div>
</ExampleFrame>

## Méretek {#sizes}

Minden elem a csoport méretét használja, hacsak nem állít be saját `size` értéket. A méretek megegyeznek a [Button](./button) méreteivel.

<ExampleFrame :code="sizesExample">
  <div class="grid gap-3">
    <bo-button-group size="sm">
      <bo-button-group-item value="sm">Small</bo-button-group-item>
      <bo-button-group-item value="sm-2">Small</bo-button-group-item>
    </bo-button-group>
    <bo-button-group size="default">
      <bo-button-group-item value="default">Default</bo-button-group-item>
      <bo-button-group-item value="default-2">Default</bo-button-group-item>
    </bo-button-group>
    <bo-button-group size="lg">
      <bo-button-group-item value="lg">Large</bo-button-group-item>
      <bo-button-group-item value="lg-2">Large</bo-button-group-item>
    </bo-button-group>
  </div>
</ExampleFrame>

## Ikonok és letiltott elemek {#icons-and-disabled-items}

A csak ikont tartalmazó elem négyzet alakú. Adj neki akadálymentes nevet az `ariaLabel` proppal. A letiltott elemek nem kerülhetnek fókuszba, és nem módosíthatják a modellt.

<ExampleFrame :code="itemExample">
  <div class="flex flex-wrap items-center gap-3">
    <bo-button-group v-model="view">
      <bo-button-group-item value="list" aria-label="List view">
        <bo-icon icon="list" aria-hidden="true" />
      </bo-button-group-item>
      <bo-button-group-item value="board" aria-label="Board view">
        <bo-icon icon="grid" aria-hidden="true" />
      </bo-button-group-item>
      <bo-button-group-item value="disabled" disabled>Unavailable</bo-button-group-item>
    </bo-button-group>
    <span class="w-12 text-sm text-bo-muted-foreground">{{ view }}</span>
  </div>
</ExampleFrame>

## API-referencia {#api-reference}

### `BoButtonGroup` propok {#bobuttongroup-props}

| Prop                | Típus                                      | Alapértelmezett        | Leírás                                                                                                 |
| ------------------- | ------------------------------------------ | ---------------------- | ------------------------------------------------------------------------------------------------------ |
| `id` / `dataTestId` | `string`                                   | Automatikusan generált | A csoport azonosítója és teszt azonosítója.                                                            |
| `modelValue`        | `string \| number \| (string \| number)[]` | -                      | A kiválasztott érték, vagy ha a `multiple` értéke `true`, a kiválasztott értékek.                      |
| `orientation`       | `'horizontal' \| 'vertical'`               | `horizontal`           | Az elemek iránya.                                                                                      |
| `size`              | `BoButtonSize`                             | `default`              | Az elemek és a saját méretet nem beállító `bo-button` gyermekelemek mérete.                            |
| `variant`           | `BoButtonVariant`                          | `secondary`            | A kijelölt elemek színe, valamint a saját változatot nem beállító `bo-button` gyermekelemek változata. |
| `fullWidth`         | `boolean`                                  | `false`                | Ha `true`, a csoport és az elemei kitöltik a teljes szélességet.                                       |
| `attached`          | `boolean`                                  | `true`                 | Ha `true`, az elemeknek közös a szegélye, és csak a külső sarkok lekerekítettek.                       |
| `multiple`          | `boolean`                                  | `false`                | Ha `true`, több elem is kijelölhető.                                                                   |
| `required`          | `boolean`                                  | `false`                | Ha `true`, az utolsó kijelölt elem kijelölése nem törölhető.                                           |
| `role`              | `string`                                   | `group`                | A csoport ARIA-szerepköre.                                                                             |

### `BoButtonGroupItem` propok {#bobuttongroupitem-props}

| Prop                | Típus              | Alapértelmezett        | Leírás                                                             |
| ------------------- | ------------------ | ---------------------- | ------------------------------------------------------------------ |
| `id` / `dataTestId` | `string`           | Automatikusan generált | Az elem azonosítója és teszt azonosítója.                          |
| `value`             | `string \| number` | Kötelező               | Az elem által képviselt érték.                                     |
| `disabled`          | `boolean`          | `false`                | Ha `true`, az elem nem kerülhet fókuszba, és nem jelölhető ki.     |
| `variant`           | `BoButtonVariant`  | Örökölt                | Az elem színe kijelölt állapotban.                                 |
| `size`              | `BoButtonSize`     | Örökölt                | Az elem mérete.                                                    |
| `ariaLabel`         | `string`           | -                      | Az akadálymentes név. Állítsd be a csak ikont tartalmazó elemeken. |

### Események és slotok {#events-and-slots}

| Név                 | Leírás                                                    |
| ------------------- | --------------------------------------------------------- |
| `update:modelValue` | A komponens a kijelölés megváltozásakor bocsátja ki.      |
| `default`           | A csoport elemei vagy gombjai, illetve egy elem tartalma. |
