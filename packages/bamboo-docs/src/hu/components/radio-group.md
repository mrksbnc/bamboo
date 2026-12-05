---
title: Radio Group
description: Pontosan egy lehetőség kiválasztása egy rövid listából.
category: form
tags: [radio-group, radio, form]
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoRadioGroup, BoRadioGroupItem } from '@mrksbnc/bamboo-vue';

const plan = ref('standard');
const theme = ref('light');

const basicExample = `<bo-radio-group v-model="plan" aria-label="Plan">
  <bo-radio-group-item value="standard" label="Standard" description="For personal projects." />
  <bo-radio-group-item value="team" label="Team" description="For small teams." />
  <bo-radio-group-item value="enterprise" label="Enterprise" disabled />
</bo-radio-group>`;

const horizontalExample = `<bo-radio-group v-model="theme" orientation="horizontal" aria-label="Theme">
  <bo-radio-group-item value="light" label="Light" />
  <bo-radio-group-item value="dark" label="Dark" />
  <bo-radio-group-item value="system" label="System" />
</bo-radio-group>`;
</script>

# Radio Group

A `bo-radio-group` egyetlen kiválasztott értéket tárol a `bo-radio-group-item` gyermekelemei számára. Minden elem egy natív választógomb címkével és opcionális leírással.

## Használat {#usage}

Kösse a kiválasztott értéket a csoport `v-model` direktívájával, és adjon minden elemnek egy `value` értéket. Ha beállítja a `description` propot, a leírás a címke alatt jelenik meg, és a beviteli mezőhöz kapcsolódik.

<ExampleFrame :code="basicExample">
  <bo-radio-group v-model="plan" aria-label="Plan">
    <bo-radio-group-item value="standard" label="Standard" description="For personal projects." />
    <bo-radio-group-item value="team" label="Team" description="For small teams." />
    <bo-radio-group-item value="enterprise" label="Enterprise" disabled />
  </bo-radio-group>
</ExampleFrame>

## Tájolás és állapotok {#orientation-and-states}

Az `orientation="horizontal"` beállításával az elemeket egy sorba rendezheti. Ha a csoporton beállítja a `disabled` propot, minden elem letiltott lesz; egyetlen elemet is letilthat.

<ExampleFrame :code="horizontalExample">
  <bo-radio-group v-model="theme" orientation="horizontal" aria-label="Theme">
    <bo-radio-group-item value="light" label="Light" />
    <bo-radio-group-item value="dark" label="Dark" />
    <bo-radio-group-item value="system" label="System" />
  </bo-radio-group>
</ExampleFrame>

## Akadálymentesség {#accessibility}

- A csoport szerepköre `radiogroup`. Nevezze el az `aria-label` vagy az `aria-labelledby` attribútummal.
- Az elemeknek közös a `name` értékük, így a Tab billentyű egyszer lép be a csoportba, a nyílbillentyűk pedig a kijelölést mozgatják.
- Ha egy elemnek nincs látható címkéje, állítsa be rajta az `aria-label` attribútumot.

## API-referencia {#api-reference}

### BoRadioGroup propok {#boradiogroup-props}

| Prop              | Típus                        | Alapértelmezett        | Leírás                                                       |
| ----------------- | ---------------------------- | ---------------------- | ------------------------------------------------------------ |
| `id`              | `string`                     | Automatikusan generált | A csoport azonosítója.                                       |
| `dataTestId`      | `string`                     | Automatikusan generált | A csoport teszt azonosítója.                                 |
| `modelValue`      | `string \| number`           | -                      | A kiválasztott érték. Kösse a `v-model` direktívával.        |
| `orientation`     | `'horizontal' \| 'vertical'` | `'vertical'`           | Az elemek iránya.                                            |
| `disabled`        | `boolean`                    | `false`                | Ha `true`, minden elem letiltott.                            |
| `required`        | `boolean`                    | `false`                | Ha `true`, a csoport jelzi, hogy kötelező választani belőle. |
| `name`            | `string`                     | A csoport azonosítója  | A választógombok közös neve.                                 |
| `role`            | `string`                     | `radiogroup`           | A csoport ARIA-szerepköre.                                   |
| `ariaLabel`       | `string`                     | -                      | A csoport akadálymentes neve.                                |
| `ariaLabelledBy`  | `string`                     | -                      | A csoportot címkéző elemek azonosítói.                       |
| `ariaDescribedBy` | `string`                     | -                      | A csoportot leíró elemek azonosítói.                         |
| `ariaInvalid`     | `boolean \| string`          | -                      | Érvénytelennek jelöli a csoportot.                           |

### BoRadioGroupItem propok {#boradiogroupitem-props}

| Prop              | Típus              | Alapértelmezett        | Leírás                                                                 |
| ----------------- | ------------------ | ---------------------- | ---------------------------------------------------------------------- |
| `id`              | `string`           | Automatikusan generált | A választógomb azonosítója.                                            |
| `dataTestId`      | `string`           | Automatikusan generált | A választógomb teszt azonosítója.                                      |
| `value`           | `string \| number` | Kötelező               | Az az érték, amelyet a csoport az elem kiválasztásakor felvesz.        |
| `label`           | `string`           | -                      | A látható címke.                                                       |
| `description`     | `string`           | -                      | A címke alatti kiegészítő szöveg. A beviteli mező leírásaként szolgál. |
| `disabled`        | `boolean`          | `false`                | Ha `true`, az elem nem választható ki.                                 |
| `role`            | `string`           | -                      | A választógomb ARIA-szerepköre.                                        |
| `ariaLabel`       | `string`           | -                      | Az elem akadálymentes neve. Akkor használja, ha nincs látható címke.   |
| `ariaDescribedBy` | `string`           | -                      | Az elemet leíró további elemek azonosítói.                             |

### Események {#events}

| Esemény             | Átadott érték      | Leírás                                             |
| ------------------- | ------------------ | -------------------------------------------------- |
| `update:modelValue` | `string \| number` | A csoport a kijelölés megváltozásakor bocsátja ki. |

### Slotok {#slots}

| Komponens          | Slot      | Leírás                                       |
| ------------------ | --------- | -------------------------------------------- |
| `BoRadioGroup`     | `default` | A `bo-radio-group-item` komponensek.         |
| `BoRadioGroupItem` | `default` | A címke és a leírás alatti további tartalom. |
