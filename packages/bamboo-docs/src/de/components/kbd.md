---
title: Kbd
description: Zeigen Sie eine Taste oder ein Tastenkürzel an.
category: display
tags:
  - kbd
  - keyboard
  - shortcut
outline: deep
---

<script setup lang="ts">
import { BoButton, BoKbd, BoKbdGroup } from '@mrksbnc/bamboo-vue';

const basicExample = `<p>Press <bo-kbd>Esc</bo-kbd> to close the dialog.</p>`;

const groupExample = `<bo-kbd-group>
  <bo-kbd>Ctrl</bo-kbd>
  <bo-kbd>K</bo-kbd>
</bo-kbd-group>`;

const buttonExample = `<bo-button kind="outline">
  Accept <bo-kbd>⏎</bo-kbd>
</bo-button>`;
</script>

# Kbd

Verwenden Sie `bo-kbd`, um die Taste anzuzeigen, die jemand drückt. Die Komponente zeigt die Taste nur an: Das Tastenkürzel verarbeitet Ihre Anwendung.

## Grundlegende Verwendung {#basic-usage}

<ExampleFrame :code="basicExample">
  <p class="text-sm">Press <bo-kbd>Esc</bo-kbd> to close the dialog.</p>
</ExampleFrame>

## Tastenkürzel {#shortcut}

Umschließen Sie die Tasten eines Tastenkürzels mit `bo-kbd-group`.

<ExampleFrame :code="groupExample">
  <bo-kbd-group>
    <bo-kbd>Ctrl</bo-kbd>
    <bo-kbd>K</bo-kbd>
  </bo-kbd-group>
</ExampleFrame>

## In einem Button {#in-a-button}

<ExampleFrame :code="buttonExample">
  <bo-button kind="outline">Accept <bo-kbd>⏎</bo-kbd></bo-button>
</ExampleFrame>

## Barrierefreiheit {#accessibility}

- Beide Komponenten rendern ein `kbd`-Element, sodass die Gruppe ein `kbd`-Element ist, das für jede Taste ein `kbd`-Element enthält.
- Ein Symbol wie `⌘` wird nicht von jedem Screenreader gleich vorgelesen. Fügen Sie den Namen der Taste mit [`bo-visually-hidden`](./visually-hidden) als verborgenen Text hinzu, wenn das Tastenkürzel nicht an anderer Stelle erklärt wird.

## API-Referenz {#api-reference}

### Props {#props}

`bo-kbd` und `bo-kbd-group` haben dieselben Props.

| Prop         | Typ      | Standardwert        | Beschreibung      |
| ------------ | -------- | ------------------- | ----------------- |
| `id`         | `string` | Automatisch erzeugt | Element-ID.       |
| `dataTestId` | `string` | Automatisch erzeugt | Test-ID-Attribut. |

### Slots {#slots}

| Komponente     | Slot      | Beschreibung                                    |
| -------------- | --------- | ----------------------------------------------- |
| `bo-kbd`       | `default` | Der Name, das Symbol oder das Icon einer Taste. |
| `bo-kbd-group` | `default` | Die `bo-kbd`-Elemente eines Tastenkürzels.      |
