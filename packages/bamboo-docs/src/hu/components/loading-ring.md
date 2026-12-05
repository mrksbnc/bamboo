---
title: Loading Ring
description: Stabil, egymást metsző gyűrűkből álló betöltésjelző megjelenítése.
category: feedback
tags: [loading, ring, progress]
---

<script setup lang="ts">
import { BoLoadingRing } from '@mrksbnc/bamboo-vue';

const basicExample = `<bo-loading-ring />`;
const textExample = `<bo-loading-ring size="lg" variant="primary" loader-text="Loading..." text-position="after" />`;
</script>

# Loading Ring

A `bo-loading-ring` komponenst akkor használja, ha a betöltésjelzőnek térhatásúbbnak kell lennie egyetlen forgó vonalnál. Két egymást metsző SVG-gyűrűből áll, és középen marad, a pszeudoelemek árnyékai (box shadow) okozta imbolygás nélkül.

## Alapvető használat {#basic-usage}

<ExampleFrame :code="basicExample">
  <bo-loading-ring />
</ExampleFrame>

## Méretek, színek és szöveg {#sizes-colors-and-text}

<ExampleFrame :code="textExample">
  <div class="flex flex-wrap items-center gap-6">
    <bo-loading-ring size="sm" />
    <bo-loading-ring size="default" variant="secondary" />
    <bo-loading-ring size="lg" variant="primary" loader-text="Loading..." />
  </div>
</ExampleFrame>

## Akadálymentesség {#accessibility}

- A betöltésjelző egy `status` régió. Ha nincs látható szöveg, állítsa be az `aria-label` attribútumot.
- Az `aria-busy="true"` attribútumot a betöltődő területen állítsa be, ne csak a betöltésjelzőn.

## API-referencia {#api-reference}

A `bo-loading-ring` ugyanazokat a betöltésjelző-propokat fogadja, mint a `bo-loading-spinner`, többek között a `size`, `variant`, `loaderText`, `textPosition`, `customColor`, `ariaLabel`, `ariaLive` és `ariaBusy` propot. Emellett a `customContainerCssClass` és a `customRingClass` propot is fogadja, és egy alapértelmezett slotot biztosít a szöveges tartalom lecseréléséhez.
