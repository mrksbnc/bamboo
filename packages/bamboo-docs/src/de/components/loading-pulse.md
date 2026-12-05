---
title: Loading Pulse
description: Zeigen Sie mit animierten Punkten an, dass ein Vorgang läuft.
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

Verwenden Sie `bo-loading-pulse` für eine schlanke Anzeige laufender Vorgänge.

## Grundlegende Verwendung {#basic-usage}

<ExampleFrame :code="basicExample">
  <bo-loading-pulse />
</ExampleFrame>

## Text und Größen {#text-and-sizes}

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

## Barrierefreiheit {#accessibility}

- Der Loader ist eine `status`-Region. Setzen Sie `aria-label`, wenn kein sichtbarer Text vorhanden ist.
- Setzen Sie `aria-busy="true"` für den Bereich, der geladen wird, nicht nur für den Loader.

## API-Referenz {#api-reference}

| Prop                                           | Typ                                                                             | Standardwert                        | Beschreibung                                |
| ---------------------------------------------- | ------------------------------------------------------------------------------- | ----------------------------------- | ------------------------------------------- |
| `id` / `dataTestId`                            | `string`                                                                        | Automatisch erzeugt                 | Attribute des Wurzelelements.               |
| `size`                                         | `xs \| sm \| default \| lg \| xl`                                               | `default`                           | Größe der Punkte.                           |
| `variant`                                      | `primary \| secondary \| success \| warning \| destructive \| white \| current` | `primary`                           | Farbvariante.                               |
| `loaderText`                                   | `string`                                                                        | -                                   | Text, der mit der Anzeige dargestellt wird. |
| `textPosition`                                 | `top \| bottom \| before \| after`                                              | `after`                             | Position des Texts.                         |
| `customColor`                                  | `string`                                                                        | -                                   | Überschreibt die Farbe per CSS.             |
| `role` / `ariaLive` / `ariaLabel` / `ariaBusy` | native Barrierefreiheitstypen                                                   | `status` / `polite` / `Loading` / - | Semantik der Live-Region.                   |
