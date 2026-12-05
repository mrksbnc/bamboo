---
title: Skeleton
description: Ein animierter Platzhalter für Inhalt, der noch geladen wird.
category: feedback
tags:
  - skeleton
  - loading
  - a11y
outline: deep
---

<script setup lang="ts">
import { BoSkeleton } from '@mrksbnc/bamboo-vue';

const basicExample = `<div class="grid gap-3">
  <bo-skeleton variant="text" width="12rem" height="1rem" />
  <bo-skeleton variant="rect" width="100%" height="5rem" />
</div>`;
const shapesExample = `<div class="flex items-center gap-4">
  <bo-skeleton variant="circle" width="3rem" height="3rem" />
  <bo-skeleton variant="rect" width="8rem" height="3rem" :animated="false" />
</div>`;
</script>

# Skeleton

`bo-skeleton` ist ein Ladeplatzhalter mit den Formen Text, Kreis und Rechteck. Für assistive Technologien ist sie ausgeblendet, solange Sie kein `aria-label` setzen. Mit `aria-label` wird sie zu einer `status`-Region mit `aria-busy="true"`.

## Platzhalterinhalt {#placeholder-content}

<ExampleFrame :code="basicExample">
  <div class="grid gap-3"><bo-skeleton variant="text" width="12rem" height="1rem" /><bo-skeleton variant="rect" width="100%" height="5rem" /></div>
</ExampleFrame>

## Formen und Animation {#shapes-and-animation}

Setzen Sie `:animated="false"`, wenn ein statischer Platzhalter vorzuziehen ist. `width` und `height` akzeptieren jeden CSS-Größenstring.

<ExampleFrame :code="shapesExample">
  <div class="flex items-center gap-4"><bo-skeleton variant="circle" width="3rem" height="3rem" /><bo-skeleton variant="rect" width="8rem" height="3rem" :animated="false" /></div>
</ExampleFrame>

## Barrierefreiheit {#accessibility}

- Ein Skeleton ist standardmäßig vor assistiven Technologien verborgen. Setzen Sie `aria-label` für ein Skeleton der Gruppe, um es zu einer `status`-Region zu machen, die die Beschriftung ankündigt.
- Kündigen Sie den geladenen Inhalt in Ihrer eigenen Live-Region an, wenn Benutzer wissen müssen, dass er da ist.

## API-Referenz {#api-reference}

| Prop                | Typ                            | Standardwert        | Beschreibung                                                               |
| ------------------- | ------------------------------ | ------------------- | -------------------------------------------------------------------------- |
| `id` / `dataTestId` | `string`                       | Automatisch erzeugt | Element-ID und Test-ID.                                                    |
| `variant`           | `'text' \| 'circle' \| 'rect'` | `rect`              | Form des Platzhalters.                                                     |
| `width` / `height`  | `string`                       | -                   | CSS-Abmessungen.                                                           |
| `animated`          | `boolean`                      | `true`              | Aktiviert die Pulsanimation.                                               |
| `ariaLabel`         | `string`                       | -                   | Zugängliche Ladebeschriftung. Macht das Skeleton zu einer `status`-Region. |
| `role`              | `HTMLAttributes['role']`       | -                   | Rolle des Elements.                                                        |
