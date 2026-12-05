---
title: Popover
description: Positionieren Sie beliebigen Inhalt neben einem Auslöser.
category: overlay
tags:
  - popover
  - overlay
  - positioning
outline: deep
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoPopover, BoPopoverContent, BoPopoverTrigger } from '@mrksbnc/bamboo-vue';

const open = ref(false);
const scrollOpen = ref(false);
const parentOpen = ref(false);
const childOpen = ref(false);

const basicExample = `<bo-popover v-model:open="open">
  <template #trigger>
    <bo-popover-trigger class="h-9 items-center rounded-bo-md border border-bo-border px-4 text-sm font-medium hover:bg-bo-accent">Show details</bo-popover-trigger>
  </template>
  <bo-popover-content>
    <p class="max-w-xs">Content is positioned against the trigger.</p>
  </bo-popover-content>
</bo-popover>`;

const placementExample = `<bo-popover placement="top-start" :offset="12">
  <template #trigger>
    <bo-popover-trigger class="h-9 items-center rounded-bo-md border border-bo-border px-4 text-sm font-medium hover:bg-bo-accent">Top start</bo-popover-trigger>
  </template>
  <bo-popover-content>Additional actions</bo-popover-content>
</bo-popover>`;

const scrollExample = `<div class="h-48 overflow-y-auto">
  <div class="h-96 pt-32">
    <bo-popover v-model:open="scrollOpen">
      <template #trigger>
        <bo-popover-trigger class="h-9 items-center rounded-bo-md border border-bo-border px-4 text-sm font-medium hover:bg-bo-accent">Scroll around this trigger</bo-popover-trigger>
      </template>
      <bo-popover-content>
        <p>The content follows the trigger while its scroll container moves.</p>
      </bo-popover-content>
    </bo-popover>
  </div>
</div>`;

const nestedExample = `<bo-popover v-model:open="parentOpen">
  <template #trigger>
    <bo-popover-trigger class="h-9 items-center rounded-bo-md border border-bo-border px-4 text-sm font-medium hover:bg-bo-accent">Open parent</bo-popover-trigger>
  </template>
  <bo-popover-content>
    <p>Parent content</p>
    <bo-popover v-model:open="childOpen" placement="right-start">
      <template #trigger>
        <bo-popover-trigger class="h-9 items-center rounded-bo-md border border-bo-border px-4 text-sm font-medium hover:bg-bo-accent">Open nested content</bo-popover-trigger>
      </template>
      <bo-popover-content>Nested content</bo-popover-content>
    </bo-popover>
  </bo-popover-content>
</bo-popover>`;
</script>

# Popover

Verwenden Sie `bo-popover` für kurze interaktive Inhalte, die mit einem Auslöser verbunden bleiben sollen. Anders als ein Dialog wird der Popover neben dem Auslöser positioniert und sperrt das Scrollen der Seite nicht. Anders als ein Dropdown kann sein Inhalt ein beliebiges Layout und beliebige Steuerelemente enthalten.

## Grundlegende Verwendung {#basic-usage}

Verwenden Sie `bo-popover-trigger` im Slot `trigger` der Wurzelkomponente und `bo-popover-content` im Standard-Slot. Die Wurzelkomponente verwaltet den Öffnungszustand und den Positionierungskontext. `bo-popover-trigger` rendert eine Schaltfläche ohne eigene Styles. Geben Sie ihr deshalb Klassen oder Inhalte, die zeigen, dass sie anklickbar ist.

<ExampleFrame :code="basicExample">
  <bo-popover v-model:open="open">
    <template #trigger>
      <bo-popover-trigger class="h-9 items-center rounded-bo-md border border-bo-border px-4 text-sm font-medium hover:bg-bo-accent">Show details</bo-popover-trigger>
    </template>
    <bo-popover-content>
      <p class="max-w-xs">Content is positioned against the trigger.</p>
    </bo-popover-content>
  </bo-popover>
</ExampleFrame>

## Auslöser und Inhalt {#trigger-and-content}

`bo-popover-trigger` rendert eine Schaltfläche und schaltet den Zustand der Wurzelkomponente um. `bo-popover-content` teleportiert seine Fläche in `body`, fügt die konfigurierte Rolle hinzu und enthält einen dekorativen Pfeil. Platzieren Sie bei Bedarf Formulare, Links oder andere interaktive Inhalte im Inhalts-Slot.

## Platzierung und Abstand {#placement-and-offset}

Die Wurzelkomponente unterstützt zwölf Platzierungen: `top`, `top-start`, `top-end`, `bottom`, `bottom-start`, `bottom-end`, `left`, `left-start`, `left-end`, `right`, `right-start` und `right-end`. `offset` ist der Abstand zum Auslöser in Pixeln. Der Inhalt kann `placement` oder `offset` für eine einzelne Fläche überschreiben.

An der oberen und unteren Seite folgen `start` und `end` der Textrichtung: Bei Text von rechts nach links richtet `bottom-start` den Inhalt am rechten Rand des Auslösers aus. Die Seiten `left` und `right` behalten in beiden Richtungen ihre physische Seite.

<ExampleFrame :code="placementExample">
  <div class="flex flex-wrap items-center gap-3">
    <bo-popover placement="top-start" :offset="12">
      <template #trigger>
        <bo-popover-trigger class="h-9 items-center rounded-bo-md border border-bo-border px-4 text-sm font-medium hover:bg-bo-accent">Top start</bo-popover-trigger>
      </template>
      <bo-popover-content>Additional actions</bo-popover-content>
    </bo-popover>
    <bo-popover placement="right-end">
      <template #trigger>
        <bo-popover-trigger class="h-9 items-center rounded-bo-md border border-bo-border px-4 text-sm font-medium hover:bg-bo-accent">Right end</bo-popover-trigger>
      </template>
      <bo-popover-content>Aligned to the trigger end.</bo-popover-content>
    </bo-popover>
  </div>
</ExampleFrame>

## Verankerung beim Scrollen {#scroll-anchoring}

Der Popover-Inhalt wird relativ zum Auslöser positioniert und nach dem Öffnen, bei einer Größenänderung und während des Scrollens des Fensters oder eines Vorfahrenelements neu berechnet. So bleibt teleportierter Inhalt an einem sich bewegenden Auslöser verankert.

<ExampleFrame :code="scrollExample">
  <div class="h-48 max-w-md overflow-y-auto rounded-md border border-bo-border p-4">
    <div class="h-96 pt-32">
      <bo-popover v-model:open="scrollOpen">
        <template #trigger>
          <bo-popover-trigger class="h-9 items-center rounded-bo-md border border-bo-border px-4 text-sm font-medium hover:bg-bo-accent">Scroll around this trigger</bo-popover-trigger>
        </template>
        <bo-popover-content>
          <p>The content follows the trigger while its scroll container moves.</p>
        </bo-popover-content>
      </bo-popover>
    </div>
  </div>
</ExampleFrame>

## Verschachtelter Inhalt {#nested-content}

Ein Popover kann einen weiteren Popover enthalten. Geben Sie verschachteltem Inhalt eine explizite Platzierung, wenn die Standardposition die übergeordnete Fläche überdecken würde, und halten Sie verschachtelte Aktionen kurz.

<ExampleFrame :code="nestedExample">
  <bo-popover v-model:open="parentOpen">
    <template #trigger>
      <bo-popover-trigger class="h-9 items-center rounded-bo-md border border-bo-border px-4 text-sm font-medium hover:bg-bo-accent">Open parent</bo-popover-trigger>
    </template>
    <bo-popover-content>
      <p>Parent content</p>
      <bo-popover v-model:open="childOpen" placement="right-start">
        <template #trigger>
          <bo-popover-trigger class="h-9 items-center rounded-bo-md border border-bo-border px-4 text-sm font-medium hover:bg-bo-accent">Open nested content</bo-popover-trigger>
        </template>
        <bo-popover-content>Nested content</bo-popover-content>
      </bo-popover>
    </bo-popover-content>
  </bo-popover>
</ExampleFrame>

## Schließverhalten {#closing-behavior}

Eine Zeigerinteraktion außerhalb und die Esc-Taste schließen den Popover standardmäßig. Setzen Sie `closeOnOutside` oder `closeOnEscape` auf `false`, wenn die umgebende Interaktion erfordert, dass die Fläche geöffnet bleibt. Die Wurzelkomponente löst `update:open` über `v-model:open` aus.

## Hinweise zur Verwendung {#usage-guidance}

- Halten Sie den Popover-Inhalt so kurz, dass er sich überfliegen lässt, ohne den aktuellen Kontext zu verlassen.
- Verwenden Sie einen Dialog für einen blockierenden Ablauf und ein Dropdown für eine Befehlsliste.
- Geben Sie dem Auslöser eine klare Beschriftung, und stellen Sie sicher, dass interaktiver Inhalt per Tastatur erreichbar bleibt.
- Verwenden Sie `role="dialog"` für allgemeine Inhalte, und wählen Sie nur dann eine spezifischere Rolle, wenn die Semantik des Inhalts es erfordert.

## Barrierefreiheit {#accessibility}

- Die <kbd>Escape</kbd>-Taste und eine Zeigerinteraktion außerhalb schließen den Popover.
- Wenn sich der Popover öffnet, wird der Fokus auf das erste fokussierbare Element im Inhalt oder auf den Inhalt selbst verschoben. Wenn er sich schließt, während sich der Fokus darin befindet, kehrt der Fokus zum Auslöser zurück.
- Der Auslöser benennt den Inhalt. Setzen Sie `aria-label` oder `aria-labelledby` auf `bo-popover-content`, um einen anderen Namen zu verwenden.

## API-Referenz {#api-reference}

### Props von `BoPopover` {#bopopover-props}

| Prop             | Typ                      | Standardwert        | Beschreibung                                      |
| ---------------- | ------------------------ | ------------------- | ------------------------------------------------- |
| `id`             | `string`                 | Automatisch erzeugt | Die ID der Popover-Wurzelkomponente.              |
| `dataTestId`     | `string`                 | Automatisch erzeugt | Das Test-ID-Attribut.                             |
| `open`           | `boolean`                | `false`             | Sichtbarkeitszustand für `v-model:open`.          |
| `placement`      | `BoPopoverPlacement`     | `bottom`            | Position relativ zum Auslöser.                    |
| `offset`         | `number`                 | `8`                 | Abstand zum Auslöser in Pixeln.                   |
| `closeOnOutside` | `boolean`                | `true`              | Schließt nach einer Zeigerinteraktion außerhalb.  |
| `closeOnEscape`  | `boolean`                | `true`              | Schließt, wenn die Esc-Taste gedrückt wird.       |
| `role`           | `HTMLAttributes['role']` | `dialog`            | Rolle, die auf die Inhaltsfläche angewendet wird. |

### Events und Slots von `BoPopover` {#bopopover-events-and-slots}

| Name          | Typ       | Beschreibung                                       |
| ------------- | --------- | -------------------------------------------------- |
| `update:open` | `boolean` | Wird ausgelöst, wenn sich die Sichtbarkeit ändert. |
| `trigger`     | Slot      | In der Regel eine `BoPopoverTrigger`-Komponente.   |
| `default`     | Slot      | In der Regel eine `BoPopoverContent`-Komponente.   |

### `BoPopoverTrigger` {#bopopovertrigger}

| Name      | Typ  | Beschreibung                                                          |
| --------- | ---- | --------------------------------------------------------------------- |
| `default` | Slot | Inhalt der Schaltfläche. Alle nativen Attribute werden weitergegeben. |

### Props und Slots von `BoPopoverContent` {#bopopovercontent-props-and-slots}

| Prop         | Typ                      | Standardwert        | Beschreibung                                      |
| ------------ | ------------------------ | ------------------- | ------------------------------------------------- |
| `id`         | `string`                 | Automatisch erzeugt | Inhalts-ID und `aria-controls` des Auslösers.     |
| `dataTestId` | `string`                 | Automatisch erzeugt | Das Test-ID-Attribut.                             |
| `placement`  | `BoPopoverPlacement`     | geerbt              | Überschreibt die Platzierung für den Inhalt.      |
| `offset`     | `number`                 | geerbt              | Überschreibt den Abstand für den Inhalt.          |
| `role`       | `HTMLAttributes['role']` | `dialog`            | Rolle, die auf die Inhaltsfläche angewendet wird. |
| `default`    | Slot                     | -                   | Popover-Inhalt.                                   |
