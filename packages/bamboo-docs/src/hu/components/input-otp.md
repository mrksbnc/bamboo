---
title: Input OTP
description: Egyszer használatos jelszó megadása külön mezőkben.
category: form
tags: [input-otp, otp, verification]
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoInputOtp } from '@mrksbnc/bamboo-vue';

const code = ref('');
const completed = ref('');
const recovery = ref('');
const grouped = ref('');
const example = `<div class="grid gap-2">
  <bo-input-otp
    v-model="code"
    label="Verification code"
    hint="Enter the code sent to your email."
    @complete="completed = $event"
  />
  <span class="text-sm text-bo-muted-foreground">
    {{ completed ? \`Completed: \${completed}\` : 'Waiting for code' }}
  </span>
</div>`;
const groupExample = `<bo-input-otp v-model="grouped" :group-size="3" label="Sign-in code" />`;
const passwordExample = `<bo-input-otp
  v-model="recovery"
  type="password"
  :length="4"
  label="Recovery code"
  error="The code is incorrect."
/>`;
</script>

# Input OTP

A `bo-input-otp` komponenst rövid ellenőrző kódokhoz használd. Karakterenként egy külön mezőt jelenít meg, és támogatja a gépelést, a nyílbillentyűs navigációt, a Backspace billentyűt, a beillesztést és az egyszeri kódok automatikus kitöltését.

## Használat {#usage}

Amikor az utolsó cella is kitöltődik, a komponens a teljes kóddal kibocsátja a `complete` eseményt, akár használod a `v-model` direktívát, akár nem.

<ExampleFrame :code="example">
  <div class="grid gap-2">
    <bo-input-otp
      v-model="code"
      label="Verification code"
      hint="Enter the code sent to your email."
      @complete="completed = $event"
    />
    <span class="text-sm text-bo-muted-foreground">{{ completed ? `Completed: ${completed}` : 'Waiting for code' }}</span>
  </div>
</ExampleFrame>

## Csoportok {#groups}

Ha beállítod a `group-size` propot, a cellák csoportokra oszlanak, köztük elválasztóval.

<ExampleFrame :code="groupExample">
  <bo-input-otp v-model="grouped" :group-size="3" label="Sign-in code" />
</ExampleFrame>

## Jelszó mód és hibák {#password-mode-and-errors}

A karakterek elrejtéséhez állítsd be a `type="password"` attribútumot. Ha beállítod az `error` propot, minden cella érvénytelen szegéllyel és `aria-invalid="true"` attribútummal jelenik meg.

<ExampleFrame :code="passwordExample">
  <bo-input-otp v-model="recovery" type="password" :length="4" label="Recovery code" error="The code is incorrect." />
</ExampleFrame>

## Használat űrlapmezővel {#use-with-a-form-field}

Az első cella kapja az `id` értéket, a többi cella pedig az `<id>-2`, `<id>-3` stb. azonosítót. Ha az `id` értékét egy `bo-form-field` slotjából adod át, a mező címkéje az első cellára mutat.

## API {#api}

### Propok {#props}

| Prop                                               | Típus                         | Alapértelmezett         | Leírás                                                                                                      |
| -------------------------------------------------- | ----------------------------- | ----------------------- | ----------------------------------------------------------------------------------------------------------- |
| `id` / `dataTestId`                                | `string`                      | Automatikusan generált  | Az első cella azonosítója és a gyökérelem teszt azonosítója.                                                |
| `modelValue`                                       | `string`                      | `''`                    | A `v-model` direktívával kötött kód.                                                                        |
| `length`                                           | `number`                      | `6`                     | A cellák száma.                                                                                             |
| `groupSize`                                        | `number`                      | -                       | A cellák száma csoportonként. Ha nem állítod be, a cellák egyetlen csoportot alkotnak.                      |
| `type`                                             | `text \| password`            | `'text'`                | Az egyes cellák beviteli típusa. A `password` elrejti a karaktereket.                                       |
| `pattern` / `inputMode`                            | `string` / natív beviteli mód | `'[0-9]'` / `'numeric'` | A minta, amelynek minden karakternek meg kell felelnie, valamint a virtuális billentyűzetre vonatkozó tipp. |
| `name`                                             | `string`                      | -                       | A teljes kódot tartalmazó rejtett beviteli mező űrlapbeli neve.                                             |
| `autocomplete`                                     | `string`                      | `'one-time-code'`       | Az első cella automatikus kitöltésre vonatkozó tippje.                                                      |
| `placeholder`                                      | `string`                      | -                       | Az egyes üres cellákban megjelenő karakter, például `○`.                                                    |
| `label`                                            | `string`                      | -                       | A látható címke.                                                                                            |
| `description` / `hint`                             | `string`                      | -                       | A cellák alatti kiegészítő szöveg.                                                                          |
| `error`                                            | `string`                      | -                       | A hibaüzenet. Ha beállítod, a cellák érvénytelenek.                                                         |
| `required` / `disabled` / `readOnly`               | `boolean`                     | `false`                 | Ha `true`, a cellák kötelezők, letiltottak vagy csak olvashatók.                                            |
| `autofocus`                                        | `boolean`                     | `false`                 | Ha `true`, az első cella a csatoláskor fókuszba kerül.                                                      |
| `role`                                             | `string`                      | `'group'`               | A cellákat körülvevő elem ARIA-szerepköre.                                                                  |
| `ariaLabel` / `ariaLabelledBy` / `ariaDescribedBy` | `string`                      | -                       | Az akadálymentes név és leírás.                                                                             |
| `ariaInvalid`                                      | `boolean \| string`           | -                       | Az érvénytelen állapot. Ha értéke `true` vagy `'true'`, a cellák érvénytelen szegéllyel jelennek meg.       |

### Események és metódusok {#events-and-methods}

| Név                 | Fajta                     | Leírás                                                 |
| ------------------- | ------------------------- | ------------------------------------------------------ |
| `update:modelValue` | esemény                   | A kód megváltozott.                                    |
| `complete`          | `(value: string)` esemény | Minden cellában van karakter.                          |
| `focus` / `blur`    | esemény                   | Egy cella fókuszba került, vagy elvesztette a fókuszt. |
| `focus`             | elérhető metódus          | Az első cellára helyezi a fókuszt.                     |
