---
title: Scroll Area
description: Begrenze überlaufende Inhalte auf einen scrollbaren Bereich.
category: layout
tags: [scroll-area, scrolling, layout]
---

<script setup lang="ts">
import { BoScrollArea } from '@mrksbnc/bamboo-vue';

const items = Array.from({ length: 18 }, (_, index) => `Notification ${index + 1}`);
const weeks = Array.from({ length: 12 }, (_, index) => `Week ${index + 1}`);

const basicExample = `<bo-scroll-area :max-height="160" class="max-w-sm rounded-md border border-bo-border" aria-label="Notifications">
  <div class="grid gap-2 p-3">
    <p v-for="item in items" :key="item">{{ item }}</p>
  </div>
</bo-scroll-area>`;
const horizontalExample = `<bo-scroll-area class="w-full max-w-md rounded-md border border-bo-border" aria-label="Weekly reports">
  <div class="flex w-max gap-3 p-3">
    <div v-for="week in weeks" :key="week" class="flex h-20 w-32 shrink-0 items-center justify-center rounded-md bg-bo-muted text-sm">
      {{ week }}
    </div>
  </div>
</bo-scroll-area>`;
const maskedExample = `<bo-scroll-area :max-height="160" masked class="max-w-sm rounded-md border border-bo-border" aria-label="Recent activity">
  <div class="grid gap-2 p-3 pb-6">
    <p v-for="item in items" :key="item">{{ item }}</p>
  </div>
</bo-scroll-area>`;
</script>

# Scroll Area

Verwende `bo-scroll-area`, wenn Inhalte einen begrenzten Viewport mit benutzerdefinierten Scrollleisten benötigen.

## Grundlegende Verwendung {#basic-usage}

Setze `max-height` in Pixeln. Der Bereich übernimmt diese Höhe, und eine Scrollleiste erscheint, wenn der Inhalt höher ist. Ohne `max-height` richtet sich der Bereich nach der Höhe seines Elternelements.

<ExampleFrame :code="basicExample">
  <bo-scroll-area :max-height="160" class="max-w-sm rounded-md border border-bo-border" aria-label="Notifications">
    <div class="grid gap-2 p-3">
      <p v-for="item in items" :key="item">{{ item }}</p>
    </div>
  </bo-scroll-area>
</ExampleFrame>

## Horizontaler Inhalt {#horizontal-content}

Der Viewport scrollt in beide Richtungen. Wenn der Inhalt breiter als der Bereich ist, erscheint unten eine horizontale Scrollleiste. Gib dem Inhalt eine Breite, zum Beispiel `w-max`, damit er nicht umbricht.

<ExampleFrame :code="horizontalExample">
  <bo-scroll-area class="w-full max-w-md rounded-md border border-bo-border" aria-label="Weekly reports">
    <div class="flex w-max gap-3 p-3">
      <div v-for="week in weeks" :key="week" class="flex h-20 w-32 shrink-0 items-center justify-center rounded-md bg-bo-muted text-sm">
        {{ week }}
      </div>
    </div>
  </bo-scroll-area>
</ExampleFrame>

## Ausgeblendeter Rand {#faded-edge}

Setze `masked`, um die unteren 24 px des Inhalts auszublenden. Das deutet an, dass die Liste weitergeht. Die Ausblendung betrifft nur den Inhalt, sodass die Scrollleisten vollständig sichtbar bleiben. Füge unten einen Innenabstand von mindestens 24 px hinzu, damit das letzte Element am Ende der Liste lesbar ist.

<ExampleFrame :code="maskedExample">
  <bo-scroll-area :max-height="160" masked class="max-w-sm rounded-md border border-bo-border" aria-label="Recent activity">
    <div class="grid gap-2 p-3 pb-6">
      <p v-for="item in items" :key="item">{{ item }}</p>
    </div>
  </bo-scroll-area>
</ExampleFrame>

## Barrierefreiheit {#accessibility}

- Der Viewport ist fokussierbar, sodass Benutzer ihn mit der Tastatur scrollen können.
- Setze `aria-label`, um dem Bereich einen Namen zu geben. Dadurch wird auch `role="region"` gesetzt.
- Die Scrollleisten sind nur für Zeigergeräte gedacht. Beim Scrollen mit der Tastatur wird der native Viewport verwendet.

## API-Referenz {#api-reference}

| Prop / Slot         | Typ       | Standardwert        | Beschreibung                                                      |
| ------------------- | --------- | ------------------- | ----------------------------------------------------------------- |
| `id` / `dataTestId` | `string`  | Automatisch erzeugt | Attribute des Wurzelelements.                                     |
| `maxHeight`         | `number`  | -                   | Maximale Höhe des Viewports in Pixeln.                            |
| `masked`            | `boolean` | `false`             | Wendet den maskierten Stil an.                                    |
| `ariaLabel`         | `string`  | -                   | Gibt dem Bereich einen zugänglichen Namen und die Rolle „region“. |
| `default`           | Slot      | -                   | Scrollbarer Inhalt.                                               |
