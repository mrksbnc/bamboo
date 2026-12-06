---
title: Scroll Area
description: Túlcsorduló tartalom korlátozása egy görgethető területen belül.
category: layout
tags: [scroll-area, scrolling, layout]
---

<script setup lang="ts">
import { BoScrollArea } from '@mrksbnc/bamboo-vue';

const items = Array.from({ length: 18 }, (_, index) => `Notification ${index + 1}`);
const weeks = Array.from({ length: 12 }, (_, index) => `Week ${index + 1}`);

const basicExample = `<bo-scroll-area :max-height="160" class="max-w-sm rounded-md border border-bo-border" aria-label="Notifications">
  <div class="grid gap-2 p-3">
    <p v-for="item in items" :key="item">{{ item }}</p>
  </div>
</bo-scroll-area>`;
const horizontalExample = `<bo-scroll-area class="w-full max-w-md rounded-md border border-bo-border" aria-label="Weekly reports">
  <div class="flex w-max gap-3 p-3">
    <div v-for="week in weeks" :key="week" class="flex h-20 w-32 shrink-0 items-center justify-center rounded-md bg-bo-muted text-sm">
      {{ week }}
    </div>
  </div>
</bo-scroll-area>`;
const maskedExample = `<bo-scroll-area :max-height="160" masked class="max-w-sm rounded-md border border-bo-border" aria-label="Recent activity">
  <div class="grid gap-2 p-3 pb-6">
    <p v-for="item in items" :key="item">{{ item }}</p>
  </div>
</bo-scroll-area>`;
</script>

# Scroll Area

A `bo-scroll-area` komponenst akkor használd, ha a tartalomnak egyéni görgetősávokkal ellátott, korlátozott méretű nézetablakra van szükséged.

## Alapvető használat {#basic-usage}

Add meg a `max-height` értékét pixelben. A terület ezt a magasságot veszi fel, és görgetősáv jelenik meg, ha a tartalom magasabb. A `max-height` nélkül a terület a szülőelem magasságához igazodik.

<ExampleFrame :code="basicExample">
  <bo-scroll-area :max-height="160" class="max-w-sm rounded-md border border-bo-border" aria-label="Notifications">
    <div class="grid gap-2 p-3">
      <p v-for="item in items" :key="item">{{ item }}</p>
    </div>
  </bo-scroll-area>
</ExampleFrame>

## Vízszintes tartalom {#horizontal-content}

A nézetablak mindkét irányban görgethető. Ha a tartalom szélesebb a területnél, alul vízszintes görgetősáv jelenik meg. Adj szélességet a tartalomnak, például `w-max`, hogy ne törjön új sorba.

<ExampleFrame :code="horizontalExample">
  <bo-scroll-area class="w-full max-w-md rounded-md border border-bo-border" aria-label="Weekly reports">
    <div class="flex w-max gap-3 p-3">
      <div v-for="week in weeks" :key="week" class="flex h-20 w-32 shrink-0 items-center justify-center rounded-md bg-bo-muted text-sm">
        {{ week }}
      </div>
    </div>
  </bo-scroll-area>
</ExampleFrame>

## Elhalványuló szél {#faded-edge}

A `masked` beállításával a tartalom alsó 24 px-e elhalványul, ami jelzi, hogy a lista folytatódik. Az elhalványítás csak a tartalomra vonatkozik, így a görgetősávok teljesen láthatók maradnak. Adj legalább 24 px alsó belső margót a tartalomnak, hogy az utolsó elem a lista végén is olvasható legyen.

<ExampleFrame :code="maskedExample">
  <bo-scroll-area :max-height="160" masked class="max-w-sm rounded-md border border-bo-border" aria-label="Recent activity">
    <div class="grid gap-2 p-3 pb-6">
      <p v-for="item in items" :key="item">{{ item }}</p>
    </div>
  </bo-scroll-area>
</ExampleFrame>

## Akadálymentesség {#accessibility}

- A nézetablak fókuszálható, így billentyűzettel is görgethető.
- A terület elnevezéséhez állítsd be az `aria-label` attribútumot. Ez a `role="region"` értéket is beállítja.
- A görgetősávok csak mutatóeszközökhöz készültek. A billentyűzetes görgetés a natív nézetablakot használja.

## API-referencia {#api-reference}

| Prop / slot         | Típus     | Alapértelmezett        | Leírás                                                    |
| ------------------- | --------- | ---------------------- | --------------------------------------------------------- |
| `id` / `dataTestId` | `string`  | Automatikusan generált | A gyökérelem attribútumai.                                |
| `maxHeight`         | `number`  | -                      | A nézetablak maximális magassága pixelben.                |
| `masked`            | `boolean` | `false`                | A maszkolt stílust alkalmazza.                            |
| `ariaLabel`         | `string`  | -                      | Akadálymentes címkét és régió szerepkört ad a területnek. |
| `default`           | slot      | -                      | A görgethető tartalom.                                    |
