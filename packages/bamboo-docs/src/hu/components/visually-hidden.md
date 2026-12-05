---
title: Visually Hidden
description: A kisegítő technológiák számára elérhető tartalom vizuális megjelenítés nélkül.
category: accessibility
tags: [visually-hidden, accessibility, screen-reader]
outline: deep
---

<script setup lang="ts">
import { BoIcon, BoVisuallyHidden } from '@mrksbnc/bamboo-vue';

const basicExample = `<bo-visually-hidden>Additional context for screen readers.</bo-visually-hidden>`;
const labelExample = `<button type="button" class="inline-flex size-9 items-center justify-center rounded-md border border-bo-border">
  <bo-visually-hidden>Close dialog</bo-visually-hidden>
  <bo-icon icon="x" aria-hidden="true" />
</button>`;
</script>

# Visually Hidden

A `bo-visually-hidden` komponenst olyan szöveghez használja, amelynek elérhetőnek kell maradnia a kisegítő technológiák számára, de nem foglalhat helyet a képernyőn.

## Kiegészítő kontextus {#additional-context}

<ExampleFrame :code="basicExample"><bo-visually-hidden>Additional context for screen readers.</bo-visually-hidden><span aria-hidden="true">The text is visually hidden.</span></ExampleFrame>

## Csak ikont tartalmazó vezérlők {#icon-only-controls}

<ExampleFrame :code="labelExample"><button type="button" class="inline-flex size-9 items-center justify-center rounded-md border border-bo-border"><bo-visually-hidden>Close dialog</bo-visually-hidden><bo-icon icon="x" aria-hidden="true" /></button></ExampleFrame>

Ne használjon vizuálisan rejtett szöveget a látható útmutatás helyett, ha az információra minden felhasználónak szüksége van.

## Akadálymentesség {#accessibility}

- A szöveg az akadálymentességi fában és az olvasási sorrendben is megmarad.
- Ne kombinálja ugyanazon a vezérlőn az `aria-label` attribútummal. Az `aria-label` lecseréli a szöveget.
- Ne helyezzen bele fókuszálható elemeket, mert a fókusz nem látható.

## API-referencia {#api-reference}

| Prop / slot  | Típus                    | Alapértelmezett        | Leírás                      |
| ------------ | ------------------------ | ---------------------- | --------------------------- |
| `id`         | `string`                 | Automatikusan generált | Az elem azonosítója.        |
| `dataTestId` | `string`                 | Automatikusan generált | Teszt azonosító attribútum. |
| `role`       | `HTMLAttributes['role']` | -                      | Az elem szerepköre.         |
| `default`    | slot                     | -                      | A rejtett tartalom.         |
