---
title: Tooltip
description: Ergänze ein interaktives Element um kurzen Kontext.
category: overlay
tags: [tooltip, overlay, help]
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoButton, BoSwitch, BoTooltip } from '@mrksbnc/bamboo-vue';

const tipVisible = ref(false);

const basicExample = `<bo-tooltip content="More information">
  <bo-button>Hover or focus</bo-button>
</bo-tooltip>`;
const placementExample = `<div class="flex flex-wrap gap-2">
  <bo-tooltip content="Shown above" placement="top">
    <bo-button kind="outline">Top</bo-button>
  </bo-tooltip>
  <bo-tooltip content="Shown on the right" placement="right">
    <bo-button kind="outline">Right</bo-button>
  </bo-tooltip>
  <bo-tooltip content="Shown below" placement="bottom">
    <bo-button kind="outline">Bottom</bo-button>
  </bo-tooltip>
  <bo-tooltip content="Shown on the left" placement="left">
    <bo-button kind="outline">Left</bo-button>
  </bo-tooltip>
</div>`;
const arrowExample = `<div class="flex flex-wrap gap-2">
  <bo-tooltip content="No arrow" :arrow="false">
    <bo-button kind="outline">Without arrow</bo-button>
  </bo-tooltip>
  <bo-tooltip content="16px from the trigger" :offset="16">
    <bo-button kind="outline">Larger offset</bo-button>
  </bo-tooltip>
</div>`;
const contentExample = `<bo-tooltip>
  <bo-button kind="outline">Save</bo-button>
  <template #content>
    <span class="flex items-center gap-2">
      Save changes
      <span class="opacity-70">Ctrl+S</span>
    </span>
  </template>
</bo-tooltip>`;
const triggerExample = `<div class="flex flex-wrap gap-2">
  <bo-tooltip content="Opens on click" trigger="click">
    <bo-button kind="outline">Click</bo-button>
  </bo-tooltip>
  <bo-tooltip content="Opens on focus" trigger="focus">
    <bo-button kind="outline">Focus</bo-button>
  </bo-tooltip>
  <bo-tooltip content="Opens without a delay" :show-delay="0" :hide-delay="0">
    <bo-button kind="outline">Instant</bo-button>
  </bo-tooltip>
</div>`;
const manualExample = `<div class="flex items-center gap-6">
  <bo-tooltip content="Controlled by the switch" trigger="manual" :visible="tipVisible">
    <bo-button kind="outline">Manual</bo-button>
  </bo-tooltip>
  <bo-switch v-model="tipVisible" label="Show the tooltip" />
</div>`;
</script>

# Tooltip

Verwende `bo-tooltip` für kurzen, nicht interaktiven Kontext, der an ein Steuerelement gebunden ist.

## Grundlegende Verwendung {#basic-usage}

Umschließe den Auslöser mit `bo-tooltip` und setze `content`. Der Tooltip öffnet sich 100 ms, nachdem der Zeiger den Auslöser erreicht oder der Auslöser den Fokus erhält.

<ExampleFrame :code="basicExample">
  <bo-tooltip content="More information">
    <bo-button>Hover or focus</bo-button>
  </bo-tooltip>
</ExampleFrame>

## Platzierung {#placement}

Verwende eine der Platzierungen aus Seite und Ausrichtung. Die Standardplatzierung ist `top`. An der oberen und der unteren Seite folgen `start` und `end` der Textrichtung, sodass sie bei Text von rechts nach links gespiegelt werden.

<ExampleFrame :code="placementExample">
  <div class="flex flex-wrap gap-2">
    <bo-tooltip content="Shown above" placement="top">
      <bo-button kind="outline">Top</bo-button>
    </bo-tooltip>
    <bo-tooltip content="Shown on the right" placement="right">
      <bo-button kind="outline">Right</bo-button>
    </bo-tooltip>
    <bo-tooltip content="Shown below" placement="bottom">
      <bo-button kind="outline">Bottom</bo-button>
    </bo-tooltip>
    <bo-tooltip content="Shown on the left" placement="left">
      <bo-button kind="outline">Left</bo-button>
    </bo-tooltip>
  </div>
</ExampleFrame>

## Pfeil und Abstand {#arrow-and-offset}

Der Pfeil zeigt auf den Auslöser. Setze `:arrow="false"`, um ihn auszublenden. `offset` legt den Abstand zwischen Auslöser und Tooltip in Pixeln fest. Der Standardwert ist 10.

<ExampleFrame :code="arrowExample">
  <div class="flex flex-wrap gap-2">
    <bo-tooltip content="No arrow" :arrow="false">
      <bo-button kind="outline">Without arrow</bo-button>
    </bo-tooltip>
    <bo-tooltip content="16px from the trigger" :offset="16">
      <bo-button kind="outline">Larger offset</bo-button>
    </bo-tooltip>
  </div>
</ExampleFrame>

## Formatierter Inhalt {#rich-content}

Verwende den Slot `content` für formatierten Text, zum Beispiel eine Aktion mit ihrem Tastenkürzel. Halte den Inhalt kurz und nicht interaktiv, denn der Tooltip schließt sich, sobald der Fokus seinen Auslöser verlässt.

<ExampleFrame :code="contentExample">
  <bo-tooltip>
    <bo-button kind="outline">Save</bo-button>
    <template #content>
      <span class="flex items-center gap-2">
        Save changes
        <span class="opacity-70">Ctrl+S</span>
      </span>
    </template>
  </bo-tooltip>
</ExampleFrame>

## Auslöser und Verzögerungen {#triggers-and-delays}

Der Standardauslöser ist `hover`. Er öffnet den Tooltip auch bei Fokus. `focus` öffnet ihn nur bei Fokus, und `click` schaltet ihn bei jedem Klick um. `show-delay` und `hide-delay` werden in Millisekunden gemessen. Beide haben den Standardwert 100.

<ExampleFrame :code="triggerExample">
  <div class="flex flex-wrap gap-2">
    <bo-tooltip content="Opens on click" trigger="click">
      <bo-button kind="outline">Click</bo-button>
    </bo-tooltip>
    <bo-tooltip content="Opens on focus" trigger="focus">
      <bo-button kind="outline">Focus</bo-button>
    </bo-tooltip>
    <bo-tooltip content="Opens without a delay" :show-delay="0" :hide-delay="0">
      <bo-button kind="outline">Instant</bo-button>
    </bo-tooltip>
  </div>
</ExampleFrame>

## Manueller Auslöser {#manual-trigger}

Setze `trigger="manual"` und binde `visible`, um den Tooltip über deinen eigenen Zustand zu öffnen und zu schließen, zum Beispiel um beim Onboarding auf ein Steuerelement hinzuweisen. Zeiger, Fokus, Klick und <kbd>Escape</kbd> ändern einen manuellen Tooltip nicht.

<ExampleFrame :code="manualExample">
  <div class="flex items-center gap-6">
    <bo-tooltip content="Controlled by the switch" trigger="manual" :visible="tipVisible">
      <bo-button kind="outline">Manual</bo-button>
    </bo-tooltip>
    <bo-switch v-model="tipVisible" label="Show the tooltip" />
  </div>
</ExampleFrame>

## Barrierefreiheit {#accessibility}

- Ein Tooltip mit dem Standardauslöser öffnet sich beim Darüberfahren und beim Tastaturfokus. Platziere darin keine wesentlichen Informationen.
- Der Tooltip bleibt geöffnet, solange sich der Zeiger darüber befindet, und <kbd>Escape</kbd> schließt ihn.
- Solange er geöffnet ist, fügt der Tooltip seine ID zum `aria-describedby` seines Auslösers hinzu. IDs, die du selbst setzt, bleiben erhalten.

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
| `offset`                  | `number`                            | `10`                | Abstand zum Auslöser.                                    |
| `arrow`                   | `boolean`                           | `true`              | Zeigt den Pfeil an.                                      |
| `role`                    | `HTMLAttributes['role']`            | `tooltip`           | Semantik des Tooltips.                                   |
| `show` / `hide`           | Event                               | -                   | Wird ausgelöst, wenn sich die Sichtbarkeit ändert.       |
| `default`                 | Slot                                | -                   | Interaktiver Inhalt des Auslösers.                       |
| `content`                 | Slot                                | -                   | Formatierter Inhalt neben der String-Prop.               |
