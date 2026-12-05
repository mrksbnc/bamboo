---
title: Empty
description: Annak jelzése, hogy egy gyűjteményben még nincs tartalom.
category: feedback
tags: [empty, placeholder, state]
---

<script setup lang="ts">
import { BoButton, BoEmpty, BoIcon } from '@mrksbnc/bamboo-vue';

const basicExample = `<bo-empty title="No projects yet" description="Create a project to get started.">
  <template #media><bo-icon icon="folder" size="lg" /></template>
  <template #action><bo-button>Create project</bo-button></template>
</bo-empty>`;
const iconExample = `<bo-empty
  media-variant="icon"
  title="No projects yet"
  description="Create a project to get started."
>
  <template #media><bo-icon icon="folder" aria-hidden="true" /></template>
</bo-empty>`;
const customExample = `<bo-empty>
  <template #default>
    <strong>Nothing matches this filter.</strong>
    <p>Try a broader search.</p>
  </template>
  <template #action><bo-button kind="outline">Clear filters</bo-button></template>
</bo-empty>`;
</script>

# Empty

A `bo-empty` komponenst olyan gyűjteményhez, kereséshez vagy nézethez használja, amelyben jelenleg nincs tartalom.

## Alapvető használat {#basic-usage}

<ExampleFrame :code="basicExample">
  <bo-empty title="No projects yet" description="Create a project to get started.">
    <template #media><bo-icon icon="folder" size="lg" /></template>
    <template #action><bo-button>Create project</bo-button></template>
  </bo-empty>
</ExampleFrame>

## Ikoncsempe {#icon-tile}

Állítsa a `mediaVariant` propot `icon` értékre, hogy az ikon egy kis, halvány csempén jelenjen meg.

<ExampleFrame :code="iconExample">
  <bo-empty
    media-variant="icon"
    title="No projects yet"
    description="Create a project to get started."
  >
    <template #media><bo-icon icon="folder" aria-hidden="true" /></template>
  </bo-empty>
</ExampleFrame>

## Egyéni tartalom {#custom-content}

Az alapértelmezett slot lecseréli a generált címet és leírást.

<ExampleFrame :code="customExample">
  <bo-empty>
    <template #default>
      <strong>Nothing matches this filter.</strong>
      <p>Try a broader search.</p>
    </template>
    <template #action><bo-button kind="outline">Clear filters</bo-button></template>
  </bo-empty>
</ExampleFrame>

## Akadálymentesség {#accessibility}

- A cím szövegként jelenik meg, nem címsorként. Ha az oldal szerkezetében címsorra van szükség, használja az alapértelmezett slotot.
- Ha az üres állapot egy keresés után a találatok helyén jelenik meg, állítsa be a `role="status"` értéket, hogy a kisegítő technológiák bejelentsék.
- A `media` slotban lévő dekoratív ikont rejtse el az `aria-hidden="true"` attribútummal.

## API-referencia {#api-reference}

| Prop / slot             | Típus                 | Alapértelmezett        | Leírás                                 |
| ----------------------- | --------------------- | ---------------------- | -------------------------------------- |
| `id` / `dataTestId`     | `string`              | Automatikusan generált | A gyökérelem attribútumai.             |
| `title` / `description` | `string`              | -                      | A generált cím és a kiegészítő szöveg. |
| `mediaVariant`          | `'default' \| 'icon'` | `default`              | A média megjelenése.                   |
| `role` / `ariaLabel`    | `string`              | -                      | A gyökérelem szemantikája.             |
| `media`                 | slot                  | -                      | Ikon, kép vagy más vizuális elem.      |
| `default`               | slot                  | -                      | Lecseréli a generált szöveget.         |
| `action`                | slot                  | -                      | Elsődleges vagy másodlagos műveletek.  |
