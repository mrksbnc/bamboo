---
title: Skeleton
description: Animált helykitöltő a még betöltődő tartalomhoz.
category: feedback
tags:
  - skeleton
  - loading
  - a11y
outline: deep
---

<script setup lang="ts">
import { BoSkeleton } from '@mrksbnc/bamboo-vue';

const basicExample = `<div class="grid gap-3">
  <bo-skeleton variant="text" width="12rem" height="1rem" />
  <bo-skeleton variant="rect" width="100%" height="5rem" />
</div>`;
const shapesExample = `<div class="grid w-full max-w-sm gap-3">
  <bo-skeleton variant="text" />
  <bo-skeleton variant="circle" />
  <bo-skeleton variant="rect" />
</div>`;
const sizeExample = `<div class="flex items-center gap-4">
  <bo-skeleton variant="circle" width="3rem" height="3rem" />
  <div class="grid gap-2">
    <bo-skeleton variant="text" width="10rem" />
    <bo-skeleton variant="text" width="6rem" height="0.75rem" />
  </div>
</div>`;
const animationExample = `<div class="grid w-full max-w-sm gap-3">
  <bo-skeleton variant="rect" height="3rem" />
  <bo-skeleton variant="rect" height="3rem" :animated="false" />
</div>`;
</script>

# Skeleton

A `bo-skeleton` szöveg, kör és téglalap alakú betöltési helykitöltő. A kisegítő technológiák elől rejtve marad, amíg nem állítasz be `aria-label` attribútumot. Az `aria-label` hatására `aria-busy="true"` attribútumú `status` régióvá válik.

## Helykitöltő tartalom {#placeholder-content}

<ExampleFrame :code="basicExample">
  <div class="grid gap-3"><bo-skeleton variant="text" width="12rem" height="1rem" /><bo-skeleton variant="rect" width="100%" height="5rem" /></div>
</ExampleFrame>

## Alakzatok {#shapes}

Az alakzatot a `variant` proppal választhatod ki. `width` és `height` nélkül a `text` skeleton 16 px magas vonal, a `circle` skeleton 40 px átmérőjű kör, a `rect` skeleton pedig 40 px magas téglalap. A `text` és a `rect` alakzat kitölti a tárolója szélességét, és lekerekített sarkai vannak.

<ExampleFrame :code="shapesExample">
  <div class="grid w-full max-w-sm gap-3">
    <bo-skeleton variant="text" />
    <bo-skeleton variant="circle" />
    <bo-skeleton variant="rect" />
  </div>
</ExampleFrame>

## Méret {#size}

A `width` és a `height` propot igazítsd a skeletont felváltó tartalomhoz, hogy az elrendezés ne mozduljon el betöltéskor. Mindkettő bármilyen CSS-hosszúságot elfogad, például `10rem` vagy `100%`.

<ExampleFrame :code="sizeExample">
  <div class="flex items-center gap-4">
    <bo-skeleton variant="circle" width="3rem" height="3rem" />
    <div class="grid gap-2">
      <bo-skeleton variant="text" width="10rem" />
      <bo-skeleton variant="text" width="6rem" height="0.75rem" />
    </div>
  </div>
</ExampleFrame>

## Animáció {#animation}

A skeleton alapértelmezés szerint pulzál. Statikus helykitöltőhöz állítsd be a `:animated="false"` értéket, például egy hosszú listában, ahol sok pulzáló sor elvonja a figyelmet.

<ExampleFrame :code="animationExample">
  <div class="grid w-full max-w-sm gap-3">
    <bo-skeleton variant="rect" height="3rem" />
    <bo-skeleton variant="rect" height="3rem" :animated="false" />
  </div>
</ExampleFrame>

## Akadálymentesség {#accessibility}

- A skeleton alapértelmezés szerint rejtve marad a kisegítő technológiák elől. Ha a csoport egyik skeletonján beállítod az `aria-label` attribútumot, az az elem `status` régióvá válik, és bejelenti a címkét.
- Ha a felhasználóknak tudniuk kell, hogy a tartalom megérkezett, jelentsd be a betöltött tartalmat egy saját élő régióban.

## API-referencia {#api-reference}

| Prop                | Típus                          | Alapértelmezett        | Leírás                                                             |
| ------------------- | ------------------------------ | ---------------------- | ------------------------------------------------------------------ |
| `id` / `dataTestId` | `string`                       | Automatikusan generált | Az elem azonosítója és teszt azonosítója.                          |
| `variant`           | `'text' \| 'circle' \| 'rect'` | `rect`                 | A helykitöltő alakja.                                              |
| `width` / `height`  | `string`                       | -                      | CSS-méretek.                                                       |
| `animated`          | `boolean`                      | `true`                 | Bekapcsolja a pulzáló animációt.                                   |
| `ariaLabel`         | `string`                       | -                      | Akadálymentes betöltési címke. A skeletont `status` régióvá teszi. |
| `role`              | `HTMLAttributes['role']`       | -                      | Az elem szerepköre.                                                |
