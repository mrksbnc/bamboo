---
title: Visually Hidden
description: Inhalte, die für assistive Technologien verfügbar sind, ohne visuell dargestellt zu werden.
category: accessibility
tags: [visually-hidden, accessibility, screen-reader]
outline: deep
---

<script setup lang="ts">
import { ref } from 'vue';
import { BoButton, BoIcon, BoVisuallyHidden } from '@mrksbnc/bamboo-vue';

const invoices = ['INV001', 'INV002', 'INV003'];
const added = ref(0);

const contextExample = `<ul class="grid w-full max-w-xs gap-2">
  <li v-for="invoice in invoices" :key="invoice" class="flex items-center justify-between gap-4">
    <span class="text-sm">{{ invoice }}</span>
    <bo-button kind="outline" size="sm">
      Download
      <bo-visually-hidden>{{ invoice }}</bo-visually-hidden>
    </bo-button>
  </li>
</ul>`;
const labelExample = `<button type="button" class="inline-flex size-9 cursor-pointer items-center justify-center rounded-md border border-bo-border">
  <bo-visually-hidden>Close dialog</bo-visually-hidden>
  <bo-icon icon="x" aria-hidden="true" />
</button>`;
const statusExample = `<div class="flex items-center gap-3">
  <bo-button kind="outline" @click="added++">Add to cart</bo-button>
  <span class="min-w-6 text-sm tabular-nums" aria-hidden="true">{{ added }}</span>
  <bo-visually-hidden role="status">{{ added }} items in the cart</bo-visually-hidden>
</div>`;
</script>

# Visually Hidden

Verwende `bo-visually-hidden` für Text, der für assistive Technologien verfügbar bleiben soll, ohne visuell Platz einzunehmen.

## Zusätzlicher Kontext {#additional-context}

Füge ausgeblendeten Text hinzu, wenn eine sichtbare Beschriftung nur in ihrer Umgebung verständlich ist. Jede Schaltfläche in dieser Liste zeigt Download, und Screenreader lesen Download INV001, Download INV002 und so weiter vor.

<ExampleFrame :code="contextExample">
  <ul class="grid w-full max-w-xs gap-2">
    <li v-for="invoice in invoices" :key="invoice" class="flex items-center justify-between gap-4">
      <span class="text-sm">{{ invoice }}</span>
      <bo-button kind="outline" size="sm">
        Download
        <bo-visually-hidden>{{ invoice }}</bo-visually-hidden>
      </bo-button>
    </li>
  </ul>
</ExampleFrame>

## Steuerelemente nur mit Icon {#icon-only-controls}

Eine Schaltfläche, die nur ein Icon zeigt, braucht trotzdem einen Namen. Schreibe den Namen in `bo-visually-hidden` und blende das Icon mit `aria-hidden="true"` aus.

<ExampleFrame :code="labelExample">
  <button type="button" class="inline-flex size-9 cursor-pointer items-center justify-center rounded-md border border-bo-border">
    <bo-visually-hidden>Close dialog</bo-visually-hidden>
    <bo-icon icon="x" aria-hidden="true" />
  </button>
</ExampleFrame>

Verwende visuell ausgeblendeten Text nicht als Ersatz für sichtbare Anweisungen, wenn alle Benutzer die Information benötigen.

## Statusmeldungen {#status-messages}

Ergänze eine sichtbare Änderung um eine ausgeblendete Statusmeldung. In diesem Beispiel ist die Zahl neben der Schaltfläche für assistive Technologien ausgeblendet, und der ausgeblendete Text mit `role="status"` meldet nach jedem Klick die neue Anzahl. Rendere das Statuselement, bevor sich sein Text ändert, damit Screenreader die Aktualisierung bemerken.

<ExampleFrame :code="statusExample">
  <div class="flex items-center gap-3">
    <bo-button kind="outline" @click="added++">Add to cart</bo-button>
    <span class="min-w-6 text-sm tabular-nums" aria-hidden="true">{{ added }}</span>
    <bo-visually-hidden role="status">{{ added }} items in the cart</bo-visually-hidden>
  </div>
</ExampleFrame>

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
