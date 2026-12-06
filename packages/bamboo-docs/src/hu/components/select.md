---
title: Select
description: Egy érték kiválasztása a lehetőségek listájából.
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

const openExample = `<bo-select v-model="fruit" v-model:open="open" class="w-45" :options="fruits" aria-label="Fruit" />
<bo-button kind="outline" @click="open = !open">Toggle list</bo-button>`;

const statesExample = `<bo-select v-model="empty" :options="fruits" label="Fruit" required error="Choose a fruit." />
<bo-select v-model="fruit" :options="fruits" label="Fruit" hint="You can change this later." />
<bo-select v-model="fruit" :options="fruits" label="Fruit" disabled />`;

const sizesExample = `<bo-select v-model="fruit" :options="fruits" size="sm" aria-label="Small" />
<bo-select v-model="fruit" :options="fruits" aria-label="Default" />
<bo-select v-model="fruit" :options="fruits" size="lg" aria-label="Large" />`;
</script>

# Select

A `bo-select` egy beviteli mezőhöz hasonló kiváltó elemet jelenít meg. Ha megnyitod, megjeleníti a lehetőségeket, és közülük egy értéket választhatsz. Akkor használd, ha több lehetőség van, mint amennyi egy választógomb-csoportban elfér.

## Használat {#usage}

A lehetőségeket tömbként add át az `options` propban, a kiválasztott értéket pedig a `v-model` direktívával kösd. Amíg nincs kiválasztott érték, a kiváltó elem a `placeholder` szövegét jeleníti meg.

<ExampleFrame :code="basicExample">
  <bo-select v-model="fruit" :options="fruits" label="Fruit" />
</ExampleFrame>

## Lehetőségek az alapértelmezett slotban {#options-in-the-default-slot}

Ha nem állítod be az `options` propot, a komponens az alapértelmezett slotjában lévő `bo-select-option` komponenseket rendereli. A kiváltó elem a kiválasztott lehetőség címkéjét akkor is megjeleníti, amikor a lista zárva van.

<ExampleFrame :code="slotExample">
  <bo-select v-model="plan" label="Plan" placeholder="Choose a plan">
    <bo-select-option value="free" label="Free" />
    <bo-select-option value="pro" label="Pro" description="Unlimited projects" />
    <bo-select-option value="team" label="Team" description="Shared workspaces" disabled />
  </bo-select>
</ExampleFrame>

## Nyitott állapot {#open-state}

A `v-model:open` kötésével saját kódból nyithatod meg vagy zárhatod be a listát, illetve reagálhatsz a megnyitására. Ha nem kötöd, a komponens maga kezeli a nyitott állapotot.

<ExampleFrame :code="openExample">
  <div class="flex h-56 items-start gap-3">
    <bo-select v-model="fruit" v-model:open="open" class="w-45" :options="fruits" aria-label="Fruit" />
    <bo-button kind="outline" @click="open = !open">Toggle list</bo-button>
  </div>
</ExampleFrame>

## Validáció és állapotok {#validation-and-states}

Ha beállítod az `error` propot, a kiváltó elem hibát jelző szegélyt és `aria-invalid="true"` attribútumot kap, az üzenet pedig felváltja a `hint` szövegét. Ha beállítod a `required` propot, a címke a kötelező mező jelölését mutatja. Ha beállítod a `disabled` propot, a komponens nem kerülhet fókuszba, és nem nyitható meg.

<ExampleFrame :code="statesExample">
  <div class="flex flex-wrap items-start gap-6">
    <bo-select v-model="empty" :options="fruits" label="Fruit" required error="Choose a fruit." />
    <bo-select v-model="fruit" :options="fruits" label="Fruit" hint="You can change this later." />
    <bo-select v-model="fruit" :options="fruits" label="Fruit" disabled />
  </div>
</ExampleFrame>

## Méretek {#sizes}

A kiváltó elem alapértelmezés szerint 2,25rem magas, akárcsak egy beviteli mező. Állítsd a `size` propot `sm` értékre a 2rem-es, vagy `lg` értékre a 2,5rem-es magassághoz. Ha beállítod a `full-width` propot, a kiváltó elem kitölti a tárolóját.

<ExampleFrame :code="sizesExample">
  <div class="flex flex-wrap items-center gap-3">
    <bo-select v-model="fruit" :options="fruits" size="sm" aria-label="Small" />
    <bo-select v-model="fruit" :options="fruits" aria-label="Default" />
    <bo-select v-model="fruit" :options="fruits" size="lg" aria-label="Large" />
  </div>
</ExampleFrame>

## Akadálymentesség {#accessibility}

- A kiváltó elem egy `combobox` szerepkörű gomb. Beállítja az `aria-expanded` és az `aria-controls` attribútumot, nyitott lista esetén pedig az `aria-activedescendant` attribútumot a kiemelt lehetőségre.
- A lista `listbox` szerepkörű, és minden lehetőség `option` szerepkörű, `aria-selected` attribútummal.
- A fókusz a kiváltó elemen marad. A lista megnyitásához nyomd meg az Enter, a Szóköz, a Le nyíl vagy a Fel nyíl billentyűt. A Fel és a Le nyíllal mozoghatsz, a Home és az End billentyűvel az első vagy az utolsó lehetőségre ugorhatsz, az Enter vagy a Szóköz billentyűvel választhatsz, az Esc vagy a Tab billentyűvel pedig bezárhatod a listát.
- Ha nincs látható `label`, állítsd be az `aria-label` vagy az `aria-labelledby` attribútumot.
- Ha beállítod a `name` propot, egy rejtett beviteli mező az űrlappal együtt elküldi a kiválasztott értéket.

## API-referencia {#api-reference}

### BoSelect propok {#boselect-props}

| Prop              | Típus                       | Alapértelmezett        | Leírás                                                                                           |
| ----------------- | --------------------------- | ---------------------- | ------------------------------------------------------------------------------------------------ |
| `id`              | `string`                    | Automatikusan generált | A kiváltó elem azonosítója, hogy egy `label` hivatkozhasson rá.                                  |
| `dataTestId`      | `string`                    | Automatikusan generált | A gyökérelem teszt azonosítója.                                                                  |
| `modelValue`      | `string \| number`          | -                      | A kiválasztott érték. Kösd a `v-model` direktívával.                                             |
| `open`            | `boolean`                   | `false`                | Ha `true`, a lista nyitva van. Kösd a `v-model:open` direktívával.                               |
| `options`         | `BoSelectOptionItem[]`      | -                      | A lehetőségek. Ha nem állítod be, a komponens az alapértelmezett slotját rendereli.              |
| `placeholder`     | `string`                    | `'Select an option'`   | A kiváltó elemen megjelenő szöveg, amíg nincs kiválasztott érték.                                |
| `label`           | `string`                    | -                      | A kiváltó elem fölötti látható címke.                                                            |
| `description`     | `string`                    | -                      | A címke és a kiváltó elem közötti kiegészítő szöveg.                                             |
| `hint`            | `string`                    | -                      | A kiváltó elem alatti segítő szöveg. Rejtve marad, amíg az `error` be van állítva.               |
| `error`           | `string`                    | -                      | A kiváltó elem alatti hibaüzenet. Ha be van állítva, a komponens érvénytelenként van megjelölve. |
| `required`        | `boolean`                   | `false`                | Ha `true`, a mező kötelező, és a címke a kötelező mező jelölését mutatja.                        |
| `disabled`        | `boolean`                   | `false`                | Ha `true`, a komponens nem kerülhet fókuszba, és nem nyitható meg.                               |
| `name`            | `string`                    | -                      | A kiválasztott értéket elküldő rejtett beviteli mező neve.                                       |
| `size`            | `'sm' \| 'default' \| 'lg'` | `'default'`            | A kiváltó elem magassága.                                                                        |
| `fullWidth`       | `boolean`                   | `false`                | Ha `true`, a kiváltó elem kitölti a tárolója teljes szélességét.                                 |
| `role`            | `string`                    | `'combobox'`           | A kiváltó elem ARIA-szerepköre.                                                                  |
| `ariaLabel`       | `string`                    | -                      | A komponens akadálymentes neve. Akkor használd, ha nincs látható címke.                          |
| `ariaLabelledBy`  | `string`                    | -                      | A komponenst megnevező elemek azonosítói.                                                        |
| `ariaDescribedBy` | `string`                    | -                      | A komponenst leíró további elemek azonosítói.                                                    |
| `ariaInvalid`     | `boolean \| string`         | -                      | Hibaüzenet nélkül jelöli meg érvénytelenként a komponenst.                                       |

### BoSelectOption propok {#boselectoption-props}

A `BoSelectOptionItem` típus, amely az `options` egyes bejegyzéseinek típusa, ugyanezekkel a mezőkkel rendelkezik.

| Prop          | Típus              | Alapértelmezett        | Leírás                                                                           |
| ------------- | ------------------ | ---------------------- | -------------------------------------------------------------------------------- |
| `value`       | `string \| number` | Kötelező               | Az az érték, amelyet a modell a lehetőség kiválasztásakor felvesz.               |
| `label`       | `string`           | Kötelező               | A látható szöveg. A kiváltó elem megjeleníti, amíg a lehetőség ki van választva. |
| `description` | `string`           | -                      | A címke alatti kiegészítő szöveg.                                                |
| `disabled`    | `boolean`          | `false`                | Ha `true`, a lehetőség nem emelhető ki, és nem választható ki.                   |
| `id`          | `string`           | Automatikusan generált | A lehetőség elemének azonosítója.                                                |
| `dataTestId`  | `string`           | Automatikusan generált | A lehetőség elemének teszt azonosítója.                                          |

### Események {#events}

| Esemény             | Átadott érték      | Leírás                                                                |
| ------------------- | ------------------ | --------------------------------------------------------------------- |
| `update:modelValue` | `string \| number` | A komponens akkor bocsátja ki, amikor kiválaszt egy lehetőséget.      |
| `update:open`       | `boolean`          | A komponens akkor bocsátja ki, amikor a lista megnyílik vagy bezárul. |

### Slotok {#slots}

| Név       | Leírás                                                                                          |
| --------- | ----------------------------------------------------------------------------------------------- |
| `default` | A `bo-select-option` komponensek. Akkor használja a komponens, ha az `options` nincs beállítva. |
