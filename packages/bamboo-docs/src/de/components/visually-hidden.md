---
title: Visually Hidden
description: Inhalte, die für assistive Technologien verfügbar sind, ohne visuell dargestellt zu werden.
category: accessibility
tags: [visually-hidden, accessibility, screen-reader]
outline: deep
---

<script setup lang="ts">
import { BoIcon, BoVisuallyHidden } from '@mrksbnc/bamboo-vue';

const basicExample = `<bo-visually-hidden>Additional context for screen readers.</bo-visually-hidden>`;
const labelExample = `<button type="button" class="inline-flex size-9 cursor-pointer items-center justify-center rounded-md border border-bo-border">
  <bo-visually-hidden>Close dialog</bo-visually-hidden>
  <bo-icon icon="x" aria-hidden="true" />
</button>`;
</script>

# Visually Hidden

Verwende `bo-visually-hidden` für Text, der für assistive Technologien verfügbar bleiben soll, ohne visuell Platz einzunehmen.

## Zusätzlicher Kontext {#additional-context}

<ExampleFrame :code="basicExample"><bo-visually-hidden>Additional context for screen readers.</bo-visually-hidden><span aria-hidden="true">The text is visually hidden.</span></ExampleFrame>

## Steuerelemente nur mit Icon {#icon-only-controls}

<ExampleFrame :code="labelExample"><button type="button" class="inline-flex size-9 cursor-pointer items-center justify-center rounded-md border border-bo-border"><bo-visually-hidden>Close dialog</bo-visually-hidden><bo-icon icon="x" aria-hidden="true" /></button></ExampleFrame>

Verwende visuell ausgeblendeten Text nicht als Ersatz für sichtbare Anweisungen, wenn alle Benutzer die Information benötigen.

## Barrierefreiheit {#accessibility}

- Der Text bleibt im Barrierefreiheitsbaum und in der Lesereihenfolge.
- Kombiniere ihn nicht mit `aria-label` auf demselben Steuerelement. `aria-label` ersetzt den Text.
- Platziere keine fokussierbaren Elemente darin, da der Fokus nicht sichtbar ist.

## API-Referenz {#api-reference}

| Prop / Slot  | Typ                      | Standardwert        | Beschreibung           |
| ------------ | ------------------------ | ------------------- | ---------------------- |
| `id`         | `string`                 | Automatisch erzeugt | Element-ID.            |
| `dataTestId` | `string`                 | Automatisch erzeugt | Test-ID-Attribut.      |
| `role`       | `HTMLAttributes['role']` | -                   | Rolle des Elements.    |
| `default`    | Slot                     | -                   | Ausgeblendeter Inhalt. |
