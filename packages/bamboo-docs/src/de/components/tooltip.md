---
title: Tooltip
description: Ergänzen Sie ein interaktives Element um kurzen Kontext.
category: overlay
tags: [tooltip, overlay, help]
---

<script setup lang="ts">
import { BoButton, BoTooltip } from '@mrksbnc/bamboo-vue';

const basicExample = `<bo-tooltip content="More information">
  <bo-button>Hover or focus</bo-button>
</bo-tooltip>`;
const placementExample = `<bo-tooltip content="Shown above" placement="top" :arrow="false">
  <bo-button>Top tooltip</bo-button>
</bo-tooltip>`;
const triggerExample = `<bo-tooltip content="Click for details" trigger="click">
  <bo-button>Click</bo-button>
</bo-tooltip>`;
</script>

# Tooltip

Verwenden Sie `bo-tooltip` für kurzen, nicht interaktiven Kontext, der an ein Steuerelement gebunden ist.

## Grundlegende Verwendung {#basic-usage}

<ExampleFrame :code="basicExample">
  <bo-tooltip content="More information">
    <bo-button>Hover or focus</bo-button>
  </bo-tooltip>
</ExampleFrame>

## Platzierung {#placement}

Verwenden Sie eine der Platzierungen aus Seite und Ausrichtung. Die Standardplatzierung ist `top`. An der oberen und der unteren Seite folgen `start` und `end` der Textrichtung, sodass sie bei Text von rechts nach links gespiegelt werden.

<ExampleFrame :code="placementExample">
  <bo-tooltip content="Shown above" placement="top" :arrow="false">
    <bo-button>Top tooltip</bo-button>
  </bo-tooltip>
</ExampleFrame>

## Auslöser und Verzögerungen {#triggers-and-delays}

Der Standardauslöser ist `hover`. Verwenden Sie `focus`, `click` oder `manual` mit `visible`. `show-delay` und `hide-delay` werden in Millisekunden gemessen.

<ExampleFrame :code="triggerExample">
  <div class="flex flex-wrap gap-2">
    <bo-tooltip content="Click for details" trigger="click">
      <bo-button>Click</bo-button>
    </bo-tooltip>
    <bo-tooltip content="No delay" :show-delay="0" :hide-delay="0">
      <bo-button variant="secondary">Instant</bo-button>
    </bo-tooltip>
  </div>
</ExampleFrame>

## Barrierefreiheit {#accessibility}

- Ein Tooltip mit dem Standardauslöser öffnet sich beim Darüberfahren und beim Tastaturfokus. Platzieren Sie darin keine wesentlichen Informationen.
- Der Tooltip bleibt geöffnet, solange sich der Zeiger darüber befindet, und <kbd>Escape</kbd> schließt ihn.
- Solange er geöffnet ist, fügt der Tooltip seine ID zum `aria-describedby` seines Auslösers hinzu. IDs, die Sie selbst setzen, bleiben erhalten.

## API-Referenz {#api-reference}

| Prop / Event / Slot       | Typ                                 | Standardwert        | Beschreibung                                             |
| ------------------------- | ----------------------------------- | ------------------- | -------------------------------------------------------- |
| `id` / `dataTestId`       | `string`                            | Automatisch erzeugt | Attribute des Tooltips.                                  |
| `content`                 | `string`                            | -                   | Inhalt des Tooltips als reiner Text.                     |
| `placement`               | `BoTooltipPlacement`                | `top`               | Position neben dem Auslöser.                             |
| `trigger`                 | `hover \| focus \| click \| manual` | `hover`             | Auslöser für die Sichtbarkeit.                           |
| `visible`                 | `boolean`                           | `false`             | Sichtbarkeit bei einem manuellen Auslöser.               |
| `disabled`                | `boolean`                           | `false`             | Verhindert, dass der Tooltip angezeigt wird.             |
| `showDelay` / `hideDelay` | `number`                            | `100`               | Verzögerungen beim Ein- und Ausblenden in Millisekunden. |
| `offset`                  | `number`                            | `8`                 | Abstand zum Auslöser.                                    |
| `arrow`                   | `boolean`                           | `true`              | Zeigt den Pfeil an.                                      |
| `role`                    | `HTMLAttributes['role']`            | `tooltip`           | Semantik des Tooltips.                                   |
| `show` / `hide`           | Event                               | -                   | Wird ausgelöst, wenn sich die Sichtbarkeit ändert.       |
| `default`                 | Slot                                | -                   | Interaktiver Inhalt des Auslösers.                       |
| `content`                 | Slot                                | -                   | Formatierter Inhalt neben der String-Prop.               |
