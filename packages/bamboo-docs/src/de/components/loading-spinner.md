---
title: Loading Spinner
description: Zeigen Sie laufende Vorgänge mit einem rotierenden Spinner an.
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

Verwenden Sie `bo-loading-spinner` als kompakten, rotierenden Indikator für laufende Vorgänge.

## Grundlegende Verwendung {#basic-usage}

<ExampleFrame :code="basicExample">
  <bo-loading-spinner />
</ExampleFrame>

## Text und Größen {#text-and-sizes}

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

## Barrierefreiheit {#accessibility}

- Der Loader ist eine `status`-Region. Setzen Sie `aria-label`, wenn kein sichtbarer Text vorhanden ist.
- Setzen Sie `aria-busy="true"` auf den Bereich, der geladen wird, nicht nur auf den Loader.

## API-Referenz {#api-reference}

| Prop                                           | Typ                                                                             | Standardwert                        | Beschreibung                                         |
| ---------------------------------------------- | ------------------------------------------------------------------------------- | ----------------------------------- | ---------------------------------------------------- |
| `id` / `dataTestId`                            | `string`                                                                        | Automatisch erzeugt                 | Attribute des Wurzelelements.                        |
| `size`                                         | `xs \| sm \| default \| lg \| xl`                                               | `default`                           | Größe des Spinners.                                  |
| `variant`                                      | `primary \| secondary \| success \| warning \| destructive \| white \| current` | `primary`                           | Farbvariante.                                        |
| `loaderText`                                   | `string`                                                                        | -                                   | Text, der zusammen mit dem Indikator angezeigt wird. |
| `textPosition`                                 | `top \| bottom \| before \| after`                                              | `after`                             | Position des Texts.                                  |
| `customColor`                                  | `string`                                                                        | -                                   | Überschreibt die Farbe mit einer CSS-Farbe.          |
| `role` / `ariaLive` / `ariaLabel` / `ariaBusy` | native Barrierefreiheitstypen                                                   | `status` / `polite` / `Loading` / - | Semantik der Live-Region.                            |
