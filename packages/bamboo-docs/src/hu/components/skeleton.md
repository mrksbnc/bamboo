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
const shapesExample = `<div class="flex items-center gap-4">
  <bo-skeleton variant="circle" width="3rem" height="3rem" />
  <bo-skeleton variant="rect" width="8rem" height="3rem" :animated="false" />
</div>`;
</script>

# Skeleton

A `bo-skeleton` szöveg, kör és téglalap alakú betöltési helykitöltő. A kisegítő technológiák elől rejtve marad, amíg nem állítasz be `aria-label` attribútumot. Az `aria-label` hatására `aria-busy="true"` attribútumú `status` régióvá válik.

## Helykitöltő tartalom {#placeholder-content}

<ExampleFrame :code="basicExample">
  <div class="grid gap-3"><bo-skeleton variant="text" width="12rem" height="1rem" /><bo-skeleton variant="rect" width="100%" height="5rem" /></div>
</ExampleFrame>

## Alakzatok és animáció {#shapes-and-animation}

Ha statikus helykitöltőre van szükség, állítsd be a `:animated="false"` értéket. A `width` és a `height` prop bármilyen CSS-méretet megadó karakterláncot elfogad.

<ExampleFrame :code="shapesExample">
  <div class="flex items-center gap-4"><bo-skeleton variant="circle" width="3rem" height="3rem" /><bo-skeleton variant="rect" width="8rem" height="3rem" :animated="false" /></div>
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
