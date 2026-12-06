---
title: Aspect Ratio
description: Elrendezési tároló, amely megőrzi a megadott szélesség–magasság arányt.
category: layout
tags:
  - aspect-ratio
  - layout
  - responsive
outline: deep
---

<script setup lang="ts">
import { BoAspectRatio } from '@mrksbnc/bamboo-vue';

const basicExample = `<div class="w-full max-w-lg">
  <bo-aspect-ratio :ratio="16 / 9">
    <div class="flex h-full items-center justify-center rounded-md bg-bo-muted text-sm">16:9</div>
  </bo-aspect-ratio>
</div>`;
const ratiosExample = `<div class="grid w-full max-w-lg grid-cols-3 items-start gap-4">
  <bo-aspect-ratio :ratio="16 / 9">
    <div class="flex h-full items-center justify-center rounded-md bg-bo-muted text-sm">16:9</div>
  </bo-aspect-ratio>
  <bo-aspect-ratio :ratio="4 / 3">
    <div class="flex h-full items-center justify-center rounded-md bg-bo-muted text-sm">4:3</div>
  </bo-aspect-ratio>
  <bo-aspect-ratio :ratio="1">
    <div class="flex h-full items-center justify-center rounded-md bg-bo-muted text-sm">1:1</div>
  </bo-aspect-ratio>
</div>`;
const imageExample = `<div class="w-full max-w-48">
  <bo-aspect-ratio :ratio="1">
    <img class="h-full w-full rounded-md bg-bo-muted object-cover" src="/assets/logo.webp" alt="Bamboo mark" />
  </bo-aspect-ratio>
</div>`;
</script>

# Aspect Ratio

A `bo-aspect-ratio` a megfelelő képarány alkalmazásával már a tartalom megjelenítése előtt helyet foglal az alapértelmezett slotja számára.

## Alapvető használat {#basic-usage}

Adj meg egy numerikus `ratio` értéket, például `16 / 9` vagy `1`, és helyezd a tartalmat az alapértelmezett slotba. Az alapértelmezett arány körülbelül `16:9`.

<ExampleFrame :code="basicExample">
  <div class="w-full max-w-lg">
    <bo-aspect-ratio :ratio="16 / 9">
      <div class="flex h-full items-center justify-center rounded-md bg-bo-muted text-sm">16:9</div>
    </bo-aspect-ratio>
  </div>
</ExampleFrame>

## Gyakori arányok {#common-ratios}

Az arány a szélesség és a magasság hányadosa. Írd osztásként, például `16 / 9` videóhoz, `4 / 3` fényképhez vagy `1` négyzethez. A szélességet a tároló adja meg, a magasság pedig az arányból következik.

<ExampleFrame :code="ratiosExample">
  <div class="grid w-full max-w-lg grid-cols-3 items-start gap-4">
    <bo-aspect-ratio :ratio="16 / 9">
      <div class="flex h-full items-center justify-center rounded-md bg-bo-muted text-sm">16:9</div>
    </bo-aspect-ratio>
    <bo-aspect-ratio :ratio="4 / 3">
      <div class="flex h-full items-center justify-center rounded-md bg-bo-muted text-sm">4:3</div>
    </bo-aspect-ratio>
    <bo-aspect-ratio :ratio="1">
      <div class="flex h-full items-center justify-center rounded-md bg-bo-muted text-sm">1:1</div>
    </bo-aspect-ratio>
  </div>
</ExampleFrame>

## Képek {#images}

Helyezz a slotba egy képet a `h-full w-full object-cover` osztályokkal. A hely már a kép betöltése előtt foglalt, így az alatta lévő tartalom nem mozdul el. Az `object-cover` úgy vágja le a képet, hogy kitöltse az arányt.

<ExampleFrame :code="imageExample">
  <div class="w-full max-w-48">
    <bo-aspect-ratio :ratio="1">
      <img class="h-full w-full rounded-md bg-bo-muted object-cover" src="/assets/logo.webp" alt="Bamboo mark" />
    </bo-aspect-ratio>
  </div>
</ExampleFrame>

## Akadálymentesség {#accessibility}

A burkoló elem önmagában nem ad hozzá akadálymentes nevet. Ha az aránytartó tároló jelentéssel bíró régiót képvisel, használd a `role` propot, és a régiót a környező tartalommal vagy a benne lévő tartalom megfelelő ARIA-attribútumaival nevezd meg.

## API-referencia {#api-reference}

### Propok {#props}

| Prop         | Típus                    | Alapértelmezett        | Leírás                                     |
| ------------ | ------------------------ | ---------------------- | ------------------------------------------ |
| `id`         | `string`                 | Automatikusan generált | A külső burkoló elem azonosítója.          |
| `dataTestId` | `string`                 | Automatikusan generált | A külső burkoló elem teszt azonosítója.    |
| `ratio`      | `number`                 | `1.777778`             | A szélesség és a magasság hányadosa.       |
| `role`       | `HTMLAttributes['role']` | -                      | A burkoló elem opcionális ARIA-szerepköre. |

### Slotok {#slots}

| Név       | Leírás                               |
| --------- | ------------------------------------ |
| `default` | Az arány által korlátozott tartalom. |
