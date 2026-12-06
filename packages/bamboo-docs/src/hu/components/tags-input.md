---
title: Tags Input
description: Több szöveges címke megadása és eltávolítása.
category: form
tags: [tags-input, input, form]
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoTagsInput } from '@mrksbnc/bamboo-vue';

const tags = ref(['Vue']);
const keywords = ref(['design', 'docs']);
const example = `<div class="grid w-full max-w-md gap-2">
  <bo-tags-input
    v-model="tags"
    label="Technologies"
    placeholder="Add a tag"
    hint="Press Enter or type a comma."
  />
  <span class="text-sm text-bo-muted-foreground">{{ tags.join(', ') }}</span>
</div>`;
const limitsExample = `<div class="w-full max-w-md">
  <bo-tags-input
    v-model="keywords"
    label="Keywords"
    placeholder="Add a keyword"
    hint="Up to 3 keywords, separated by semicolons."
    :max-tags="3"
    :delimiters="[';']"
  />
</div>`;
</script>

# Tags Input

A `bo-tags-input` komponenst akkor használd, ha a felhasználók rövid szöveges értékek listáját adják meg. Az Enter vagy egy elválasztó karakter címkeként hozzáadja a begépelt szöveget, üres beviteli mezőben pedig a Backspace eltávolítja az utolsó címkét.

## Használat {#usage}

<ExampleFrame align="start" :code="example">
  <div class="grid w-full max-w-md gap-2">
    <bo-tags-input
      v-model="tags"
      label="Technologies"
      placeholder="Add a tag"
      hint="Press Enter or type a comma."
    />
    <span class="text-sm text-bo-muted-foreground">{{ tags.join(', ') }}</span>
  </div>
</ExampleFrame>

## Korlátok és elválasztó karakterek {#limits-and-delimiters}

A címkék számát a `max-tags` attribútummal korlátozhatod, a címkét hozzáadó karaktereket pedig a `delimiters` proppal módosíthatod. Ha a felhasználó több, elválasztó karakterrel tagolt értéket illeszt be, a komponens a korlátig minden értéket hozzáad, a bele nem férő szöveg pedig a beviteli mezőben marad.

<ExampleFrame :code="limitsExample">
  <div class="w-full max-w-md">
    <bo-tags-input
      v-model="keywords"
      label="Keywords"
      placeholder="Add a keyword"
      hint="Up to 3 keywords, separated by semicolons."
      :max-tags="3"
      :delimiters="[';']"
    />
  </div>
</ExampleFrame>

## Akadálymentesség {#accessibility}

- A címkék és a beviteli mező egy `role="group"` elemben helyezkednek el, amelynek nevét a mezőcímke adja, vagy ha nincs mezőcímke, az `aria-label`.
- A beviteli mező egyszerű szövegmező. Ez kapja az `id` értéket, így a `bo-form-field` címkéje erre mutat.
- Minden címkéhez tartozik egy eltávolító gomb, amelynek neve `Remove <tag>`, például „Remove Vue”.

## API {#api}

### Propok {#props}

| Prop                                               | Típus               | Alapértelmezett        | Leírás                                                                                              |
| -------------------------------------------------- | ------------------- | ---------------------- | --------------------------------------------------------------------------------------------------- |
| `id` / `dataTestId`                                | `string`            | Automatikusan generált | A szövegbeviteli mező azonosítója és a gyökérelem teszt azonosítója.                                |
| `modelValue`                                       | `string[]`          | `[]`                   | A `v-model` kötéssel összekapcsolt címkék.                                                          |
| `placeholder`                                      | `string`            | -                      | A szövegbeviteli mező helykitöltő szövege.                                                          |
| `delimiters`                                       | `string[]`          | `[',']`                | A begépelt szöveget címkeként hozzáadó karakterek.                                                  |
| `maxTags`                                          | `number`            | -                      | A címkék maximális száma.                                                                           |
| `allowDuplicates`                                  | `boolean`           | `false`                | Ha `true`, ugyanaz a szöveg többször is hozzáadható.                                                |
| `inputMode`                                        | natív beviteli mód  | `'text'`               | A virtuális billentyűzetre vonatkozó javaslat.                                                      |
| `name`                                             | `string`            | -                      | A mező neve az űrlapban. A komponens a címkéket az első elválasztó karakterrel összefűzve küldi be. |
| `label`                                            | `string`            | -                      | A látható mezőcímke.                                                                                |
| `description` / `hint`                             | `string`            | -                      | A mező alatt megjelenő kiegészítő szöveg.                                                           |
| `error`                                            | `string`            | -                      | A hibaüzenet. Ha beállítod, a mező érvénytelen lesz, és az üzenet a többi szöveg helyére kerül.     |
| `required`                                         | `boolean`           | `false`                | Ha `true`, a mezőhöz legalább egy címke szükséges, és a mezőcímke mellett jelölés jelenik meg.      |
| `disabled` / `readOnly`                            | `boolean`           | `false`                | Ha `true`, a felhasználó nem adhat hozzá és nem távolíthat el címkéket.                             |
| `autofocus`                                        | `boolean`           | `false`                | Ha `true`, a szövegbeviteli mező csatoláskor fókuszba kerül.                                        |
| `role`                                             | `string`            | -                      | A szövegbeviteli mező ARIA-szerepköre. Egyszerű szövegmezőhöz ne állítsd be.                        |
| `ariaLabel` / `ariaLabelledBy` / `ariaDescribedBy` | `string`            | -                      | Az akadálymentes név és leírás.                                                                     |
| `ariaInvalid`                                      | `boolean \| string` | -                      | Az érvénytelen állapot. Ha értéke `true` vagy `'true'`, a mező érvénytelen állapotú keretet kap.    |

### Események és metódusok {#events-and-methods}

| Név                              | Fajta              | Leírás                                                                        |
| -------------------------------- | ------------------ | ----------------------------------------------------------------------------- |
| `update:modelValue`              | esemény            | A címkék megváltoztak.                                                        |
| `focus` / `blur`                 | esemény            | A szövegbeviteli mező kibocsátotta az eseményt.                               |
| `focus` / `addTag` / `removeTag` | elérhető metódusok | Fókuszba helyezi a beviteli mezőt, illetve hozzáad vagy eltávolít egy címkét. |
