---
title: Resizable
description: Kétpaneles elrendezés billentyűzettel és mutatóval is kezelhető átméretező fogantyúval.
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

A `bo-resizable` paneleket rendez el, és minden két szomszédos panel közé egy fogantyút helyez. Húzza el a fogantyút, vagy vigye rá a fókuszt, és használja a nyílbillentyűket, illetve a Home és az End billentyűt. A panelek mérete százalékban értendő.

## Vízszintes panelek {#horizontal-panels}

<ExampleFrame :code="horizontalExample">
  <bo-resizable class="min-h-40 w-full rounded-lg border border-bo-border"><bo-resizable-panel :default-size="35" :min-size="20"><div class="p-4">Navigation</div></bo-resizable-panel><bo-resizable-handle /><bo-resizable-panel :default-size="65" :min-size="30"><div class="p-4">Main content</div></bo-resizable-panel></bo-resizable>
</ExampleFrame>

## Függőleges panelek {#vertical-panels}

<ExampleFrame :code="verticalExample">
  <bo-resizable direction="vertical" class="min-h-64 w-full rounded-lg border border-bo-border"><bo-resizable-panel :default-size="60"><div class="p-4">Preview</div></bo-resizable-panel><bo-resizable-handle /><bo-resizable-panel :default-size="40"><div class="p-4">Details</div></bo-resizable-panel></bo-resizable>
</ExampleFrame>

## Fogórész {#grip}

A `withHandle` prop beállításával fogórészt jeleníthet meg a fogantyún.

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

## Akadálymentesség {#accessibility}

- A fogantyú `role="separator"` attribútummal rendelkezik, és fókuszálható. Adjon neki nevet az `aria-label` attribútummal.
- A nyílbillentyűk rögzített lépésközzel méreteznek át, a <kbd>Home</kbd> és az <kbd>End</kbd> billentyű pedig a határértékekre ugrik. Jobbról balra író elrendezésben a bal és a jobb nyílbillentyű szerepe felcserélődik.
- Egy fogantyú az előtte és az utána lévő panelt méretezi át. A többi panel megtartja a méretét.

## API-referencia {#api-reference}

| Komponens / prop    | Típus                        | Alapértelmezett | Leírás                                          |
| ------------------- | ---------------------------- | --------------- | ----------------------------------------------- |
| `BoResizable`       | komponens                    | -               | Panelcsoport és iránykontextus.                 |
| `direction`         | `'horizontal' \| 'vertical'` | `horizontal`    | A panelek és a fogantyú mozgásának fő tengelye. |
| `role`              | `HTMLAttributes['role']`     | `group`         | A csoport szerepköre.                           |
| `BoResizablePanel`  | komponens                    | -               | Százalékos méretezésű panel.                    |
| `defaultSize`       | `number`                     | `50`            | Kezdeti méret százalékban.                      |
| `minSize`           | `number`                     | `10`            | Minimális méret százalékban.                    |
| `BoResizableHandle` | komponens                    | -               | Elválasztó fogantyú a panelek között.           |
| `withHandle`        | `boolean`                    | `false`         | Ha `true`, a fogantyún fogórész jelenik meg.    |

A fogantyú mindkét panel méretét legalább a saját `minSize` értékükön tartja, és az előtte lévő panel méretét, valamint a határértékeket az elválasztó értékeiként adja meg.
