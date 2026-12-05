---
title: Hover Card
description: Zeigen Sie eine Vorschau an, wenn jemand auf einen Auslöser zeigt oder ihn fokussiert.
category: overlay
tags:
  - hover card
  - overlay
  - preview
outline: deep
---

<script setup lang="ts">
import { BoButton, BoHoverCard, BoHoverCardContent, BoHoverCardTrigger } from '@mrksbnc/bamboo-vue';
import { ref } from 'vue';

const open = ref(false);

const basicExample = `<bo-hover-card>
  <bo-hover-card-trigger>
    <bo-button kind="link">@bamboo</bo-button>
  </bo-hover-card-trigger>
  <bo-hover-card-content>
    <p class="font-semibold">Bamboo</p>
    <p class="text-sm">A typed component library for Vue.</p>
  </bo-hover-card-content>
</bo-hover-card>`;

const placementExample = `<bo-hover-card placement="top">
  <bo-hover-card-trigger>
    <bo-button kind="outline" variant="secondary">Top</bo-button>
  </bo-hover-card-trigger>
  <bo-hover-card-content>Shown above the trigger.</bo-hover-card-content>
</bo-hover-card>

<bo-hover-card placement="right" :offset="12">
  <bo-hover-card-trigger>
    <bo-button kind="outline" variant="secondary">Right</bo-button>
  </bo-hover-card-trigger>
  <bo-hover-card-content>Shown 12 px from the trigger.</bo-hover-card-content>
</bo-hover-card>`;

const delayExample = `<bo-hover-card :open-delay="100" :close-delay="100">
  <bo-hover-card-trigger>
    <bo-button kind="outline" variant="secondary">Open quickly</bo-button>
  </bo-hover-card-trigger>
  <bo-hover-card-content>Opens after 100 ms.</bo-hover-card-content>
</bo-hover-card>`;

const controlledExample = `<bo-hover-card v-model:open="open">
  <bo-hover-card-trigger>
    <bo-button kind="outline" variant="secondary">{{ open ? 'Open' : 'Closed' }}</bo-button>
  </bo-hover-card-trigger>
  <bo-hover-card-content>The label follows the open state.</bo-hover-card-content>
</bo-hover-card>`;
</script>

# Hover Card

Verwenden Sie `bo-hover-card`, um eine Vorschau dessen anzuzeigen, was sich hinter einem Link verbirgt, zum Beispiel ein Profil oder eine Datei. Der Inhalt öffnet sich nach einer Verzögerung, wenn jemand auf den Auslöser zeigt oder den Fokus darauf setzt.

Platzieren Sie in einer Hover Card keine Informationen oder Aktionen, die nicht auch an anderer Stelle verfügbar sind. Benutzer von Touch-Geräten sehen sie möglicherweise nie. Für Inhalt, der sich per Klick öffnet, verwenden Sie [Popover](./popover). Für eine kurze Textbeschriftung verwenden Sie [Tooltip](./tooltip).

## Grundlegende Verwendung {#basic-usage}

Umschließen Sie den Auslöser und den Inhalt mit `bo-hover-card`. Platzieren Sie im Auslöser ein fokussierbares Element, etwa einen Link oder einen Button.

<ExampleFrame :code="basicExample">
  <bo-hover-card>
    <bo-hover-card-trigger>
      <bo-button kind="link">@bamboo</bo-button>
    </bo-hover-card-trigger>
    <bo-hover-card-content>
      <p class="font-semibold">Bamboo</p>
      <p class="text-sm">A typed component library for Vue.</p>
    </bo-hover-card-content>
  </bo-hover-card>
</ExampleFrame>

## Platzierung {#placement}

Legen Sie mit `placement` die Seite fest und mit `offset` den Abstand in Pixeln. Der Inhalt bewegt sich mit dem Auslöser, wenn die Seite gescrollt oder ihre Größe geändert wird. Er wechselt nicht auf eine andere Seite, wenn nicht genug Platz vorhanden ist.

<ExampleFrame :code="placementExample">
  <div class="flex flex-wrap gap-3">
    <bo-hover-card placement="top">
      <bo-hover-card-trigger>
        <bo-button kind="outline" variant="secondary">Top</bo-button>
      </bo-hover-card-trigger>
      <bo-hover-card-content>Shown above the trigger.</bo-hover-card-content>
    </bo-hover-card>
    <bo-hover-card placement="right" :offset="12">
      <bo-hover-card-trigger>
        <bo-button kind="outline" variant="secondary">Right</bo-button>
      </bo-hover-card-trigger>
      <bo-hover-card-content>Shown 12 px from the trigger.</bo-hover-card-content>
    </bo-hover-card>
  </div>
</ExampleFrame>

## Verzögerungen {#delays}

`openDelay` und `closeDelay` werden in Millisekunden angegeben. Die Schließverzögerung gibt Benutzern Zeit, den Zeiger vom Auslöser zum Inhalt zu bewegen.

<ExampleFrame :code="delayExample">
  <bo-hover-card :open-delay="100" :close-delay="100">
    <bo-hover-card-trigger>
      <bo-button kind="outline" variant="secondary">Open quickly</bo-button>
    </bo-hover-card-trigger>
    <bo-hover-card-content>Opens after 100 ms.</bo-hover-card-content>
  </bo-hover-card>
</ExampleFrame>

## Den geöffneten Zustand steuern {#control-the-open-state}

Binden Sie `v-model:open`, um den geöffneten Zustand zu lesen oder zu ändern.

<ExampleFrame :code="controlledExample">
  <bo-hover-card v-model:open="open">
    <bo-hover-card-trigger>
      <bo-button kind="outline" variant="secondary">{{ open ? 'Open' : 'Closed' }}</bo-button>
    </bo-hover-card-trigger>
    <bo-hover-card-content>The label follows the open state.</bo-hover-card-content>
  </bo-hover-card>
</ExampleFrame>

## Barrierefreiheit {#accessibility}

- Wenn der Auslöser den Fokus erhält, öffnet sich der Inhalt, und wenn der Fokus ihn verlässt, schließt er sich. <kbd>Escape</kbd> schließt ihn sofort.
- Der Fokus wechselt nicht in den Inhalt. Platzieren Sie darin keine Links und Buttons.
- Der Inhalt hat standardmäßig `role="dialog"` und keinen zugänglichen Namen. Setzen Sie eine andere `role` für `bo-hover-card-content`, wenn eine andere Rolle Ihren Inhalt besser beschreibt.

## API-Referenz {#api-reference}

### Props von BoHoverCard {#bohovercard-props}

| Prop         | Typ                  | Standardwert | Beschreibung                                     |
| ------------ | -------------------- | ------------ | ------------------------------------------------ |
| `open`       | `boolean`            | `false`      | Sichtbarkeit, wird von `v-model:open` verwendet. |
| `placement`  | `BoPopoverPlacement` | `bottom`     | Eine von zwölf Positionen relativ zum Auslöser.  |
| `offset`     | `number`             | `4`          | Abstand zum Auslöser in Pixeln.                  |
| `openDelay`  | `number`             | `700`        | Millisekunden, bevor sich der Inhalt öffnet.     |
| `closeDelay` | `number`             | `300`        | Millisekunden, bevor sich der Inhalt schließt.   |

### Props von BoHoverCardContent {#bohovercardcontent-props}

| Prop         | Typ                      | Standardwert        | Beschreibung                                     |
| ------------ | ------------------------ | ------------------- | ------------------------------------------------ |
| `id`         | `string`                 | Automatisch erzeugt | ID des Inhalts.                                  |
| `dataTestId` | `string`                 | Automatisch erzeugt | Test-ID-Attribut.                                |
| `placement`  | `BoPopoverPlacement`     | Geerbt              | Überschreibt die Platzierung des Wurzelelements. |
| `offset`     | `number`                 | Geerbt              | Überschreibt den Abstand des Wurzelelements.     |
| `role`       | `HTMLAttributes['role']` | `dialog`            | Rolle der Inhaltsfläche.                         |

### Events {#events}

| Event         | Payload   | Beschreibung                                                |
| ------------- | --------- | ----------------------------------------------------------- |
| `update:open` | `boolean` | Wird vom Wurzelelement beim Öffnen und Schließen ausgelöst. |

### Slots {#slots}

| Komponente           | Slot      | Beschreibung                 |
| -------------------- | --------- | ---------------------------- |
| `BoHoverCard`        | `default` | Der Auslöser und der Inhalt. |
| `BoHoverCardTrigger` | `default` | Ein fokussierbares Element.  |
| `BoHoverCardContent` | `default` | Der Vorschauinhalt.          |
