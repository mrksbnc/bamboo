---
title: Scroll Area
description: Begrenzen Sie überlaufende Inhalte auf einen scrollbaren Bereich.
category: layout
tags: [scroll-area, scrolling, layout]
---

<script setup lang="ts">
import { BoScrollArea } from '@mrksbnc/bamboo-vue';

const items = Array.from({ length: 18 }, (_, index) => `Notification ${index + 1}`);
const basicExample = `<bo-scroll-area :max-height="160" class="max-w-sm rounded-md border border-bo-border" aria-label="Notifications">
  <div class="grid gap-2 p-3">
    <p v-for="item in items" :key="item">{{ item }}</p>
  </div>
</bo-scroll-area>`;
const horizontalExample = `<bo-scroll-area :max-height="120" masked class="w-full max-w-md rounded-md border border-bo-border" aria-label="Wide content">
  <div class="min-w-[36rem] p-3">Content wider than the viewport.</div>
</bo-scroll-area>`;
</script>

# Scroll Area

Verwenden Sie `bo-scroll-area`, wenn Inhalte einen begrenzten Viewport mit benutzerdefinierten Scrollleisten benötigen.

## Grundlegende Verwendung {#basic-usage}

<ExampleFrame :code="basicExample">
  <bo-scroll-area :max-height="160" class="max-w-sm rounded-md border border-bo-border" aria-label="Notifications">
    <div class="grid gap-2 p-3">
      <p v-for="item in items" :key="item">{{ item }}</p>
    </div>
  </bo-scroll-area>
</ExampleFrame>

## Horizontaler Inhalt {#horizontal-content}

Setzen Sie `masked` für den maskierten Stil. Der Viewport unterstützt sowohl vertikalen als auch horizontalen Überlauf.

<ExampleFrame :code="horizontalExample">
  <bo-scroll-area :max-height="120" masked class="w-full max-w-md rounded-md border border-bo-border" aria-label="Wide content">
    <div class="min-w-[36rem] p-3">Content wider than the viewport.</div>
  </bo-scroll-area>
</ExampleFrame>

## Barrierefreiheit {#accessibility}

- Der Viewport ist fokussierbar, sodass Benutzer ihn mit der Tastatur scrollen können.
- Setzen Sie `aria-label`, um dem Bereich einen Namen zu geben. Dadurch wird auch `role="region"` gesetzt.
- Die Scrollleisten sind nur für Zeigergeräte gedacht. Beim Scrollen mit der Tastatur wird der native Viewport verwendet.

## API-Referenz {#api-reference}

| Prop / Slot         | Typ       | Standardwert        | Beschreibung                                                      |
| ------------------- | --------- | ------------------- | ----------------------------------------------------------------- |
| `id` / `dataTestId` | `string`  | Automatisch erzeugt | Attribute des Wurzelelements.                                     |
| `maxHeight`         | `number`  | -                   | Maximale Höhe des Viewports in Pixeln.                            |
| `masked`            | `boolean` | `false`             | Wendet den maskierten Stil an.                                    |
| `ariaLabel`         | `string`  | -                   | Gibt dem Bereich einen zugänglichen Namen und die Rolle „region“. |
| `default`           | Slot      | -                   | Scrollbarer Inhalt.                                               |
