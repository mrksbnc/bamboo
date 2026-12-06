---
title: Separator
description: Vizuális vagy szemantikai elválasztó tartalomcsoportok között.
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

A `bo-separator` határt jelöl a tartalmak között. Alapértelmezés szerint dekoratív, ezért rejtve marad a kisegítő technológiák elől, hacsak nem állítja be a `:decorative="false"` értéket.

## Vízszintes elválasztó {#horizontal-separator}

<ExampleFrame :code="basicExample">
  <div class="grid gap-3"><span>Section one</span><bo-separator /><span>Section two</span></div>
</ExampleFrame>

## Tájolás és címke {#orientation-and-label}

Az `orientation` a `horizontal` és a `vertical` értéket fogadja el. A `label` látható szöveget helyez el az elválasztó közepén.

<ExampleFrame :code="labeledExample">
  <div class="flex items-center gap-4"><span>Navigation</span><bo-separator orientation="vertical" label="or" /><span>Settings</span></div>
</ExampleFrame>

## Akadálymentesség {#accessibility}

- A dekoratív elválasztó `role="none"` attribútummal rendelkezik. Ha a határnak jelentése van, állítsd be a `:decorative="false"` értéket, amely a `role="separator"` és az `aria-orientation` attribútumot állítja be.
- A nem dekoratív elválasztó akadálymentes neve is a `label`. Felülírásához állítsd be az `aria-label` attribútumot.

## API-referencia {#api-reference}

| Prop          | Típus                        | Alapértelmezett        | Leírás                                               |
| ------------- | ---------------------------- | ---------------------- | ---------------------------------------------------- |
| `id`          | `string`                     | Automatikusan generált | Az elem azonosítója.                                 |
| `dataTestId`  | `string`                     | Automatikusan generált | Teszt azonosító.                                     |
| `orientation` | `'horizontal' \| 'vertical'` | `horizontal`           | Az elválasztó iránya.                                |
| `decorative`  | `boolean`                    | `true`                 | Elrejti az elválasztót a kisegítő technológiák elől. |
| `label`       | `string`                     | -                      | Látható, középre igazított címke.                    |
| `role`        | `HTMLAttributes['role']`     | -                      | Opcionális ARIA-szerepkör.                           |
| `ariaLabel`   | `string`                     | -                      | Akadálymentes címke.                                 |
