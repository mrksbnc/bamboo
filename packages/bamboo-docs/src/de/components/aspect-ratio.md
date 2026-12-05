---
title: Aspect Ratio
description: Ein Layout-Container, der ein festgelegtes Verhältnis von Breite zu Höhe beibehält.
category: layout
tags:
  - aspect-ratio
  - layout
  - responsive
outline: deep
---

<script setup lang="ts">
import { BoAspectRatio } from '@mrksbnc/bamboo-vue';

const basicExample = `<bo-aspect-ratio :ratio="16 / 9">
  <div class="flex h-full items-center justify-center bg-bo-muted">
    16:9 content
  </div>
</bo-aspect-ratio>`;
const squareExample = `<bo-aspect-ratio :ratio="1">
  <img class="h-full w-full object-cover" src="/assets/logo.webp" alt="Bamboo mark" />
</bo-aspect-ratio>`;
</script>

# Aspect Ratio

`bo-aspect-ratio` reserviert Platz für seinen Default-Slot, indem die Komponente das entsprechende Seitenverhältnis anwendet, bevor der Inhalt gerendert wird.

## Grundlegende Verwendung {#basic-usage}

Übergeben Sie ein numerisches `ratio`, zum Beispiel `16 / 9` oder `1`, und platzieren Sie den Inhalt im Default-Slot. Das Standardverhältnis ist ungefähr `16:9`.

<ExampleFrame :code="basicExample">
  <div class="w-full max-w-lg">
    <bo-aspect-ratio :ratio="16 / 9">
      <div class="flex h-full items-center justify-center bg-bo-muted">
        16:9 content
      </div>
    </bo-aspect-ratio>
  </div>
</ExampleFrame>

<ExampleFrame :code="squareExample">
  <div class="w-full max-w-sm">
    <bo-aspect-ratio :ratio="1">
      <img class="h-full w-full rounded-md object-cover" src="/assets/logo.webp" alt="Bamboo mark" />
    </bo-aspect-ratio>
  </div>
</ExampleFrame>

## Barrierefreiheit {#accessibility}

Der Wrapper fügt selbst keinen zugänglichen Namen hinzu. Verwenden Sie `role`, wenn der Container einen bedeutungstragenden Bereich darstellt, und beschriften Sie diesen Bereich über den umgebenden Inhalt oder über passende ARIA-Attribute am enthaltenen Inhalt.

## API-Referenz {#api-reference}

### Props {#props}

| Prop         | Typ                      | Standardwert        | Beschreibung                          |
| ------------ | ------------------------ | ------------------- | ------------------------------------- |
| `id`         | `string`                 | Automatisch erzeugt | Die ID des äußeren Wrappers.          |
| `dataTestId` | `string`                 | Automatisch erzeugt | Die Test-ID des äußeren Wrappers.     |
| `ratio`      | `number`                 | `1.777778`          | Breite geteilt durch Höhe.            |
| `role`       | `HTMLAttributes['role']` | -                   | Optionale ARIA-Rolle für den Wrapper. |

### Slots {#slots}

| Name      | Beschreibung                                          |
| --------- | ----------------------------------------------------- |
| `default` | Inhalt, der durch das Seitenverhältnis begrenzt wird. |
