---
title: Scroll Area
description: Túlcsorduló tartalom korlátozása egy görgethető területen belül.
category: layout
tags: [scroll-area, scrolling, layout]
---

<script setup lang="ts">
import { BoScrollArea } from '@mrksbnc/bamboo-vue';

const items = Array.from({ length: 18 }, (_, index) => `Notification ${index + 1}`);
const basicExample = `<bo-scroll-area :max-height="160" class="max-w-sm rounded-md border border-bo-border" aria-label="Notifications">
  <div class="grid gap-2 p-3">
    <p v-for="item in items" :key="item">{{ item }}</p>
  </div>
</bo-scroll-area>`;
const horizontalExample = `<bo-scroll-area :max-height="120" masked class="w-full max-w-md rounded-md border border-bo-border" aria-label="Wide content">
  <div class="min-w-[36rem] p-3">Content wider than the viewport.</div>
</bo-scroll-area>`;
</script>

# Scroll Area

A `bo-scroll-area` komponenst akkor használja, ha a tartalomnak egyéni görgetősávokkal ellátott, korlátozott méretű nézetablakra van szüksége.

## Alapvető használat {#basic-usage}

<ExampleFrame :code="basicExample">
  <bo-scroll-area :max-height="160" class="max-w-sm rounded-md border border-bo-border" aria-label="Notifications">
    <div class="grid gap-2 p-3">
      <p v-for="item in items" :key="item">{{ item }}</p>
    </div>
  </bo-scroll-area>
</ExampleFrame>

## Vízszintes tartalom {#horizontal-content}

A maszkolt stílushoz állítsa be a `masked` propot. A nézetablak a függőleges és a vízszintes túlcsordulást is támogatja.

<ExampleFrame :code="horizontalExample">
  <bo-scroll-area :max-height="120" masked class="w-full max-w-md rounded-md border border-bo-border" aria-label="Wide content">
    <div class="min-w-[36rem] p-3">Content wider than the viewport.</div>
  </bo-scroll-area>
</ExampleFrame>

## Akadálymentesség {#accessibility}

- A nézetablak fókuszálható, így billentyűzettel is görgethető.
- A terület elnevezéséhez állítsa be az `aria-label` attribútumot. Ez a `role="region"` értéket is beállítja.
- A görgetősávok csak mutatóeszközökhöz készültek. A billentyűzetes görgetés a natív nézetablakot használja.

## API-referencia {#api-reference}

| Prop / slot         | Típus     | Alapértelmezett        | Leírás                                                    |
| ------------------- | --------- | ---------------------- | --------------------------------------------------------- |
| `id` / `dataTestId` | `string`  | Automatikusan generált | A gyökérelem attribútumai.                                |
| `maxHeight`         | `number`  | -                      | A nézetablak maximális magassága pixelben.                |
| `masked`            | `boolean` | `false`                | A maszkolt stílust alkalmazza.                            |
| `ariaLabel`         | `string`  | -                      | Akadálymentes címkét és régió szerepkört ad a területnek. |
| `default`           | slot      | -                      | A görgethető tartalom.                                    |
