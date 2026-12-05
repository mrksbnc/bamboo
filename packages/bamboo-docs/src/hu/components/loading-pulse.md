---
title: Loading Pulse
description: Animált pontokkal jelzi a folyamatban lévő műveletet.
category: feedback
tags: [loading, pulse, feedback]
---

<script setup lang="ts">
import { BoLoadingPulse } from '@mrksbnc/bamboo-vue';

const basicExample = `<bo-loading-pulse />`;
const textExample = `<bo-loading-pulse loader-text="Loading..." />`;
const sizesExample = `<div class="flex items-center gap-3">
  <bo-loading-pulse size="sm" />
  <bo-loading-pulse size="default" />
  <bo-loading-pulse size="lg" />
</div>`;
</script>

# Loading Pulse

A `bo-loading-pulse` komponenst egyszerű, könnyű várakozásjelzőként használhatja.

## Alapvető használat {#basic-usage}

<ExampleFrame :code="basicExample">
  <bo-loading-pulse />
</ExampleFrame>

## Szöveg és méretek {#text-and-sizes}

<ExampleFrame :code="textExample">
  <bo-loading-pulse loader-text="Loading..." />
</ExampleFrame>

<ExampleFrame :code="sizesExample">
  <div class="flex items-center gap-3">
    <bo-loading-pulse size="sm" />
    <bo-loading-pulse size="default" />
    <bo-loading-pulse size="lg" />
  </div>
</ExampleFrame>

## Akadálymentesség {#accessibility}

- A betöltésjelző egy `status` régió. Ha nincs látható szöveg, állítsa be az `aria-label` attribútumot.
- Az `aria-busy="true"` attribútumot a betöltődő területen állítsa be, ne csak a betöltésjelzőn.

## API-referencia {#api-reference}

| Prop                                           | Típus                                                                           | Alapértelmezett                     | Leírás                                   |
| ---------------------------------------------- | ------------------------------------------------------------------------------- | ----------------------------------- | ---------------------------------------- |
| `id` / `dataTestId`                            | `string`                                                                        | Automatikusan generált              | A gyökérelem attribútumai.               |
| `size`                                         | `xs \| sm \| default \| lg \| xl`                                               | `default`                           | A pontok mérete.                         |
| `variant`                                      | `primary \| secondary \| success \| warning \| destructive \| white \| current` | `primary`                           | Színváltozat.                            |
| `loaderText`                                   | `string`                                                                        | -                                   | Az indikátorral együtt megjelenő szöveg. |
| `textPosition`                                 | `top \| bottom \| before \| after`                                              | `after`                             | A szöveg helyzete.                       |
| `customColor`                                  | `string`                                                                        | -                                   | A színt felülíró CSS-szín.               |
| `role` / `ariaLive` / `ariaLabel` / `ariaBusy` | natív akadálymentességi típusok                                                 | `status` / `polite` / `Loading` / - | Az élő régió szemantikája.               |
