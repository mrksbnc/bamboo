---
title: Resizable
description: Ein Layout aus zwei Panels mit einem Griff zur Größenänderung per Tastatur und Zeiger.
category: layout
tags:
  - resizable
  - layout
  - panels
  - a11y
outline: deep
---

<script setup lang="ts">
import { BoResizable, BoResizableHandle, BoResizablePanel } from '@mrksbnc/bamboo-vue';

const horizontalExample = `<bo-resizable class="min-h-40 w-full rounded-lg border border-bo-border">
  <bo-resizable-panel :default-size="35" :min-size="20">
    <div class="p-4">Navigation</div>
  </bo-resizable-panel>
  <bo-resizable-handle />
  <bo-resizable-panel :default-size="65" :min-size="30">
    <div class="p-4">Main content</div>
  </bo-resizable-panel>
</bo-resizable>`;
const verticalExample = `<bo-resizable direction="vertical" class="min-h-64 w-full rounded-lg border border-bo-border">
  <bo-resizable-panel :default-size="60"><div class="p-4">Preview</div></bo-resizable-panel>
  <bo-resizable-handle />
  <bo-resizable-panel :default-size="40"><div class="p-4">Details</div></bo-resizable-panel>
</bo-resizable>`;
const gripExample = `<bo-resizable class="min-h-40 w-full rounded-lg border border-bo-border">
  <bo-resizable-panel :default-size="50">
    <div class="p-4">Left</div>
  </bo-resizable-panel>
  <bo-resizable-handle with-handle aria-label="Resize the panels" />
  <bo-resizable-panel :default-size="50">
    <div class="p-4">Right</div>
  </bo-resizable-panel>
</bo-resizable>`;
</script>

# Resizable

`bo-resizable` ordnet Panels an, mit einem Griff zwischen je zwei benachbarten Panels. Ziehen Sie den Griff, oder setzen Sie den Fokus darauf und verwenden Sie die Pfeiltasten, Pos1 und Ende. Panel-Größen sind Prozentwerte.

## Horizontale Panels {#horizontal-panels}

<ExampleFrame :code="horizontalExample">
  <bo-resizable class="min-h-40 w-full rounded-lg border border-bo-border"><bo-resizable-panel :default-size="35" :min-size="20"><div class="p-4">Navigation</div></bo-resizable-panel><bo-resizable-handle /><bo-resizable-panel :default-size="65" :min-size="30"><div class="p-4">Main content</div></bo-resizable-panel></bo-resizable>
</ExampleFrame>

## Vertikale Panels {#vertical-panels}

<ExampleFrame :code="verticalExample">
  <bo-resizable direction="vertical" class="min-h-64 w-full rounded-lg border border-bo-border"><bo-resizable-panel :default-size="60"><div class="p-4">Preview</div></bo-resizable-panel><bo-resizable-handle /><bo-resizable-panel :default-size="40"><div class="p-4">Details</div></bo-resizable-panel></bo-resizable>
</ExampleFrame>

## Griffmarkierung {#grip}

Setzen Sie `withHandle`, um eine Griffmarkierung auf dem Griff anzuzeigen.

<ExampleFrame :code="gripExample">
  <bo-resizable class="min-h-40 w-full rounded-lg border border-bo-border">
    <bo-resizable-panel :default-size="50">
      <div class="p-4">Left</div>
    </bo-resizable-panel>
    <bo-resizable-handle with-handle aria-label="Resize the panels" />
    <bo-resizable-panel :default-size="50">
      <div class="p-4">Right</div>
    </bo-resizable-panel>
  </bo-resizable>
</ExampleFrame>

## Barrierefreiheit {#accessibility}

- Der Griff hat `role="separator"` und ist fokussierbar. Geben Sie ihm mit `aria-label` einen Namen.
- Die Pfeiltasten ändern die Größe um einen festen Schritt, und <kbd>Home</kbd> und <kbd>End</kbd> springen zu den Grenzen. In einem Layout von rechts nach links sind die linke und die rechte Pfeiltaste vertauscht.
- Ein Griff ändert die Größe des Panels davor und des Panels danach. Die übrigen Panels behalten ihre Größe.

## API-Referenz {#api-reference}

| Komponente / Prop   | Typ                          | Standardwert | Beschreibung                                           |
| ------------------- | ---------------------------- | ------------ | ------------------------------------------------------ |
| `BoResizable`       | Komponente                   | -            | Panel-Gruppe und Kontext für die Richtung.             |
| `direction`         | `'horizontal' \| 'vertical'` | `horizontal` | Hauptachse für die Panels und die Bewegung des Griffs. |
| `role`              | `HTMLAttributes['role']`     | `group`      | Rolle der Gruppe.                                      |
| `BoResizablePanel`  | Komponente                   | -            | Panel mit Größenangabe in Prozent.                     |
| `defaultSize`       | `number`                     | `50`         | Anfangsgröße in Prozent.                               |
| `minSize`           | `number`                     | `10`         | Mindestgröße in Prozent.                               |
| `BoResizableHandle` | Komponente                   | -            | Trennender Griff zwischen Panels.                      |
| `withHandle`        | `boolean`                    | `false`      | Bei `true` zeigt der Griff eine Griffmarkierung.       |

Ein Griff hält beide Panels mindestens auf ihrer `minSize` und meldet die Größe des Panels davor sowie die Grenzen als Separator-Werte.
