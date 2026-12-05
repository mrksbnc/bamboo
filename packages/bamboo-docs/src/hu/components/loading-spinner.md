---
title: Loading Spinner
description: Folyamatban lévő munka jelzése forgó töltésjelzővel.
category: feedback
tags: [loading, spinner, feedback]
---

<script setup lang="ts">
import { BoLoadingSpinner } from '@mrksbnc/bamboo-vue';

const basicExample = `<bo-loading-spinner />`;
const textExample = `<bo-loading-spinner loader-text="Loading..." text-position="after" />`;
const sizesExample = `<div class="flex items-center gap-3">
  <bo-loading-spinner size="sm" />
  <bo-loading-spinner size="default" />
  <bo-loading-spinner size="lg" />
</div>`;
</script>

# Loading Spinner

A `bo-loading-spinner` komponenst kompakt, forgó folyamatjelzőként használja.

## Alapvető használat {#basic-usage}

<ExampleFrame :code="basicExample">
  <bo-loading-spinner />
</ExampleFrame>

## Szöveg és méretek {#text-and-sizes}

<ExampleFrame :code="textExample">
  <bo-loading-spinner loader-text="Loading..." text-position="after" />
</ExampleFrame>

<ExampleFrame :code="sizesExample">
  <div class="flex items-center gap-3">
    <bo-loading-spinner size="sm" />
    <bo-loading-spinner size="default" />
    <bo-loading-spinner size="lg" />
  </div>
</ExampleFrame>

## Akadálymentesség {#accessibility}

- A töltésjelző egy `status` régió. Ha nincs látható szöveg, állítsa be az `aria-label` attribútumot.
- Az `aria-busy="true"` attribútumot a betöltés alatt álló területen állítsa be, ne csak a töltésjelzőn.

## API-referencia {#api-reference}

| Prop                                           | Típus                                                                           | Alapértelmezett                     | Leírás                              |
| ---------------------------------------------- | ------------------------------------------------------------------------------- | ----------------------------------- | ----------------------------------- |
| `id` / `dataTestId`                            | `string`                                                                        | Automatikusan generált              | A gyökérelem attribútumai.          |
| `size`                                         | `xs \| sm \| default \| lg \| xl`                                               | `default`                           | A töltésjelző mérete.               |
| `variant`                                      | `primary \| secondary \| success \| warning \| destructive \| white \| current` | `primary`                           | Színváltozat.                       |
| `loaderText`                                   | `string`                                                                        | -                                   | A jelzővel együtt megjelenő szöveg. |
| `textPosition`                                 | `top \| bottom \| before \| after`                                              | `after`                             | A szöveg helyzete.                  |
| `customColor`                                  | `string`                                                                        | -                                   | A színt felülíró CSS-szín.          |
| `role` / `ariaLive` / `ariaLabel` / `ariaBusy` | natív akadálymentességi típusok                                                 | `status` / `polite` / `Loading` / - | Élő régiós szemantika.              |
