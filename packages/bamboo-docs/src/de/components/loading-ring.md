---
title: Loading Ring
description: Zeigen Sie einen stabilen Ladeindikator aus sich schneidenden Ringen an.
category: feedback
tags: [loading, ring, progress]
---

<script setup lang="ts">
import { BoLoadingRing } from '@mrksbnc/bamboo-vue';

const basicExample = `<bo-loading-ring />`;
const textExample = `<bo-loading-ring size="lg" variant="primary" loader-text="Loading..." text-position="after" />`;
</script>

# Loading Ring

Verwenden Sie `bo-loading-ring`, wenn ein Ladeindikator räumlicher wirken soll als ein einzelner rotierender Strich. Die Komponente verwendet zwei sich schneidende SVG-Ringe und bleibt zentriert, ohne das Wackeln, das Box-Shadows von Pseudoelementen verursachen.

## Grundlegende Verwendung {#basic-usage}

<ExampleFrame :code="basicExample">
  <bo-loading-ring />
</ExampleFrame>

## Größen, Farben und Text {#sizes-colors-and-text}

<ExampleFrame :code="textExample">
  <div class="flex flex-wrap items-center gap-6">
    <bo-loading-ring size="sm" />
    <bo-loading-ring size="default" variant="secondary" />
    <bo-loading-ring size="lg" variant="primary" loader-text="Loading..." />
  </div>
</ExampleFrame>

## Barrierefreiheit {#accessibility}

- Der Ladeindikator ist eine `status`-Region. Setzen Sie `aria-label`, wenn kein sichtbarer Text vorhanden ist.
- Setzen Sie `aria-busy="true"` auf den Bereich, der geladen wird, nicht nur auf den Ladeindikator.

## API-Referenz {#api-reference}

`bo-loading-ring` akzeptiert dieselben Ladeindikator-Props wie `bo-loading-spinner`, darunter `size`, `variant`, `loaderText`, `textPosition`, `customColor`, `ariaLabel`, `ariaLive` und `ariaBusy`. Die Komponente akzeptiert außerdem `customContainerCssClass` und `customRingClass` und stellt einen Standard-Slot für ersetzenden Textinhalt bereit.
