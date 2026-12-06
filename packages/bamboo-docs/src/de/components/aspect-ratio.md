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

const basicExample = `<div class="w-full max-w-lg">
  <bo-aspect-ratio :ratio="16 / 9">
    <div class="flex h-full items-center justify-center rounded-md bg-bo-muted text-sm">16:9</div>
  </bo-aspect-ratio>
</div>`;
const ratiosExample = `<div class="grid w-full max-w-lg grid-cols-3 items-start gap-4">
  <bo-aspect-ratio :ratio="16 / 9">
    <div class="flex h-full items-center justify-center rounded-md bg-bo-muted text-sm">16:9</div>
  </bo-aspect-ratio>
  <bo-aspect-ratio :ratio="4 / 3">
    <div class="flex h-full items-center justify-center rounded-md bg-bo-muted text-sm">4:3</div>
  </bo-aspect-ratio>
  <bo-aspect-ratio :ratio="1">
    <div class="flex h-full items-center justify-center rounded-md bg-bo-muted text-sm">1:1</div>
  </bo-aspect-ratio>
</div>`;
const imageExample = `<div class="w-full max-w-48">
  <bo-aspect-ratio :ratio="1">
    <img class="h-full w-full rounded-md bg-bo-muted object-cover" src="/assets/logo.webp" alt="Bamboo mark" />
  </bo-aspect-ratio>
</div>`;
</script>

# Aspect Ratio

`bo-aspect-ratio` reserviert Platz für seinen Default-Slot, indem die Komponente das entsprechende Seitenverhältnis anwendet, bevor der Inhalt gerendert wird.

## Grundlegende Verwendung {#basic-usage}

Übergib ein numerisches `ratio`, zum Beispiel `16 / 9` oder `1`, und platziere den Inhalt im Default-Slot. Das Standardverhältnis ist ungefähr `16:9`.

<ExampleFrame :code="basicExample">
  <div class="w-full max-w-lg">
    <bo-aspect-ratio :ratio="16 / 9">
      <div class="flex h-full items-center justify-center rounded-md bg-bo-muted text-sm">16:9</div>
    </bo-aspect-ratio>
  </div>
</ExampleFrame>

## Gängige Verhältnisse {#common-ratios}

Das Verhältnis ist die Breite geteilt durch die Höhe. Schreibe es als Division, zum Beispiel `16 / 9` für Videos, `4 / 3` für Fotos oder `1` für ein Quadrat. Die Breite kommt vom Container, und die Höhe ergibt sich aus dem Verhältnis.

<ExampleFrame :code="ratiosExample">
  <div class="grid w-full max-w-lg grid-cols-3 items-start gap-4">
    <bo-aspect-ratio :ratio="16 / 9">
      <div class="flex h-full items-center justify-center rounded-md bg-bo-muted text-sm">16:9</div>
    </bo-aspect-ratio>
    <bo-aspect-ratio :ratio="4 / 3">
      <div class="flex h-full items-center justify-center rounded-md bg-bo-muted text-sm">4:3</div>
    </bo-aspect-ratio>
    <bo-aspect-ratio :ratio="1">
      <div class="flex h-full items-center justify-center rounded-md bg-bo-muted text-sm">1:1</div>
    </bo-aspect-ratio>
  </div>
</ExampleFrame>

## Bilder {#images}

Platziere ein Bild mit `h-full w-full object-cover` im Slot. Der Platz ist reserviert, bevor das Bild lädt, sodass sich der Inhalt darunter nicht verschiebt. `object-cover` schneidet das Bild zu, damit es das Verhältnis ausfüllt.

<ExampleFrame :code="imageExample">
  <div class="w-full max-w-48">
    <bo-aspect-ratio :ratio="1">
      <img class="h-full w-full rounded-md bg-bo-muted object-cover" src="/assets/logo.webp" alt="Bamboo mark" />
    </bo-aspect-ratio>
  </div>
</ExampleFrame>

## Barrierefreiheit {#accessibility}

Der Wrapper fügt selbst keinen zugänglichen Namen hinzu. Verwende `role`, wenn der Container einen bedeutungstragenden Bereich darstellt, und beschrifte diesen Bereich über den umgebenden Inhalt oder über passende ARIA-Attribute am enthaltenen Inhalt.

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
