---
title: PIN Input
description: Rövid PIN-kód vagy más kód megadása külön cellákban.
category: form
tags: [pin-input, pin, verification]
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoPinInput } from '@mrksbnc/bamboo-vue';

const pin = ref('');
const completed = ref('');
const masked = ref('');
const example = `<div class="grid gap-2">
  <bo-pin-input v-model="pin" label="Verification code" @complete="completed = $event" />
  <span class="text-sm text-bo-muted-foreground">
    {{ completed ? \`Completed: \${completed}\` : 'Waiting for code' }}
  </span>
</div>`;
const maskedExample = `<bo-pin-input v-model="masked" type="password" :length="4" label="Card PIN" placeholder="○" />`;
const errorExample = `<bo-pin-input model-value="48" :length="4" label="Code" error="The code is incorrect." />`;
</script>

# PIN Input

A `bo-pin-input` komponenst rövid numerikus vagy alfanumerikus kódokhoz használja. Karakterenként egy cellát renderel, mindegyiket saját keretben, és támogatja a gépelést, a nyílbillentyűs navigációt, a Backspace billentyűt és a beillesztést. Alapértelmezés szerint 6 látható cellája van, ugyanannyi, mint a `bo-input-otp` komponensnek.

## Használat {#usage}

Amikor az utolsó cella is kitöltődik, a komponens a teljes értékkel kibocsátja a `complete` eseményt, akár használ `v-model` kötést, akár nem.

<ExampleFrame :code="example">
  <div class="grid gap-2">
    <bo-pin-input v-model="pin" label="Verification code" @complete="completed = $event" />
    <span class="text-sm text-bo-muted-foreground">{{ completed ? `Completed: ${completed}` : 'Waiting for code' }}</span>
  </div>
</ExampleFrame>

## Maszkolt PIN-kód {#masked-pin}

A karakterek alapértelmezés szerint láthatók. A maszkolásukhoz állítsa be a `type="password"` értéket, az üres cellák jelöléséhez pedig használja a `placeholder` propot.

<ExampleFrame :code="maskedExample">
  <div class="grid gap-2">
    <bo-pin-input v-model="masked" type="password" :length="4" label="Card PIN" placeholder="○" />
  </div>
</ExampleFrame>

## Hibák {#errors}

Ha beállítja az `error` propot, minden cella érvénytelen állapotú keretet és `aria-invalid="true"` attribútumot kap.

<ExampleFrame :code="errorExample">
  <div class="grid gap-2">
    <bo-pin-input model-value="48" :length="4" label="Code" error="The code is incorrect." />
  </div>
</ExampleFrame>

## Használat űrlapmezővel {#use-with-a-form-field}

Az első cella kapja az `id` értéket, a többi cella pedig a `<id>-2`, `<id>-3` stb. azonosítót. Ha egy `bo-form-field` slotjából adja át az `id` értéket, a mező címkéje az első cellára mutat. Csak az első cella küldi be a `name` értéket.

## API {#api}

### Propok {#props}

| Prop                                               | Típus                         | Alapértelmezett         | Leírás                                                                                                          |
| -------------------------------------------------- | ----------------------------- | ----------------------- | --------------------------------------------------------------------------------------------------------------- |
| `id` / `dataTestId`                                | `string`                      | Automatikusan generált  | Az első cella azonosítója és a gyökérelem teszt azonosítója.                                                    |
| `modelValue`                                       | `string`                      | `''`                    | A `v-model` kötéssel összekapcsolt érték.                                                                       |
| `length`                                           | `number`                      | `6`                     | A cellák száma.                                                                                                 |
| `type`                                             | `text \| password`            | `'text'`                | Az egyes cellák beviteli típusa. A `password` maszkolja a karaktereket.                                         |
| `pattern` / `inputMode`                            | `string` / natív beviteli mód | `'[0-9]'` / `'numeric'` | A minta, amelynek minden karakternek meg kell felelnie, valamint a virtuális billentyűzetre vonatkozó javaslat. |
| `placeholder`                                      | `string`                      | -                       | Az üres cellákban megjelenő helykitöltő szöveg.                                                                 |
| `name`                                             | `string`                      | -                       | Az első cella neve az űrlapban.                                                                                 |
| `label`                                            | `string`                      | -                       | A látható címke.                                                                                                |
| `description` / `hint`                             | `string`                      | -                       | A cellák alatt megjelenő kiegészítő szöveg.                                                                     |
| `error`                                            | `string`                      | -                       | A hibaüzenet. Ha beállítja, a cellák érvénytelenek lesznek.                                                     |
| `required` / `disabled` / `readOnly`               | `boolean`                     | `false`                 | Ha `true`, a cellák kötelezők, letiltottak vagy csak olvashatók.                                                |
| `autofocus`                                        | `boolean`                     | `false`                 | Ha `true`, az első cella csatoláskor fókuszba kerül.                                                            |
| `role`                                             | `string`                      | `'group'`               | A cellákat körülvevő elem ARIA-szerepköre.                                                                      |
| `ariaLabel` / `ariaLabelledBy` / `ariaDescribedBy` | `string`                      | -                       | Az akadálymentes név és leírás.                                                                                 |
| `ariaInvalid`                                      | `boolean \| string`           | -                       | Az érvénytelen állapot. Ha értéke `true` vagy `'true'`, a cellák érvénytelen állapotú keretet kapnak.           |

### Események és metódusok {#events-and-methods}

| Név                 | Fajta                     | Leírás                                                 |
| ------------------- | ------------------------- | ------------------------------------------------------ |
| `update:modelValue` | esemény                   | Az érték megváltozott.                                 |
| `complete`          | `(value: string)` esemény | Minden cellában van karakter.                          |
| `focus` / `blur`    | esemény                   | Egy cella fókuszba került, vagy elvesztette a fókuszt. |
| `focus`             | elérhető metódus          | Az első cellára helyezi a fókuszt.                     |
