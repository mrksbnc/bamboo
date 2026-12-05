---
title: Separator
description: Eine visuelle oder semantische Trennlinie zwischen Inhaltsgruppen.
category: layout
tags:
  - separator
  - layout
  - a11y
outline: deep
---

<script setup lang="ts">
import { BoSeparator } from '@mrksbnc/bamboo-vue';

const basicExample = `<div class="grid gap-3"><span>Section one</span><bo-separator /><span>Section two</span></div>`;
const labeledExample = `<div class="flex items-center gap-4">
  <span>Navigation</span>
  <bo-separator orientation="vertical" label="or" />
  <span>Settings</span>
</div>`;
</script>

# Separator

`bo-separator` markiert eine Grenze zwischen Inhalten. Die Komponente ist standardmäßig dekorativ und daher für assistive Technologien ausgeblendet, sofern Sie nicht `:decorative="false"` setzen.

## Horizontale Trennlinie {#horizontal-separator}

<ExampleFrame :code="basicExample">
  <div class="grid gap-3"><span>Section one</span><bo-separator /><span>Section two</span></div>
</ExampleFrame>

## Ausrichtung und Beschriftung {#orientation-and-label}

`orientation` akzeptiert `horizontal` und `vertical`. Ein `label` platziert sichtbaren Text in der Mitte der Trennlinie.

<ExampleFrame :code="labeledExample">
  <div class="flex items-center gap-4"><span>Navigation</span><bo-separator orientation="vertical" label="or" /><span>Settings</span></div>
</ExampleFrame>

## Barrierefreiheit {#accessibility}

- Eine dekorative Trennlinie hat `role="none"`. Setzen Sie `:decorative="false"`, wenn die Grenze eine Bedeutung hat. Dadurch werden `role="separator"` und `aria-orientation` gesetzt.
- Das `label` ist auch der zugängliche Name einer nicht dekorativen Trennlinie. Setzen Sie `aria-label`, um ihn zu überschreiben.

## API-Referenz {#api-reference}

| Prop          | Typ                          | Standardwert        | Beschreibung                                           |
| ------------- | ---------------------------- | ------------------- | ------------------------------------------------------ |
| `id`          | `string`                     | Automatisch erzeugt | Element-ID.                                            |
| `dataTestId`  | `string`                     | Automatisch erzeugt | Test-ID.                                               |
| `orientation` | `'horizontal' \| 'vertical'` | `horizontal`        | Richtung der Trennlinie.                               |
| `decorative`  | `boolean`                    | `true`              | Blendet die Trennlinie für assistive Technologien aus. |
| `label`       | `string`                     | -                   | Sichtbare, zentrierte Beschriftung.                    |
| `role`        | `HTMLAttributes['role']`     | -                   | Optionale ARIA-Rolle.                                  |
| `ariaLabel`   | `string`                     | -                   | Zugängliche Beschriftung.                              |
