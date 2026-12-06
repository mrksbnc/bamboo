---
title: Empty
description: Annak jelzése, hogy egy gyűjteményben még nincs tartalom.
category: feedback
tags: [empty, placeholder, state]
---

<script setup lang="ts">
import { BoButton, BoEmpty, BoIcon } from '@mrksbnc/bamboo-vue';

const basicExample = `<bo-empty title="No projects yet" description="Create a project to get started.">
  <template #media><bo-icon icon="folder" size="lg" aria-hidden="true" /></template>
  <template #action><bo-button>Create project</bo-button></template>
</bo-empty>`;
const iconExample = `<bo-empty
  media-variant="icon"
  title="No projects yet"
  description="Create a project to get started."
>
  <template #media><bo-icon icon="folder" aria-hidden="true" /></template>
</bo-empty>`;
const borderExample = `<bo-empty class="border" title="Drop files here" description="Upload PDF or image files up to 10 MB.">
  <template #media><bo-icon icon="upload" size="lg" aria-hidden="true" /></template>
  <template #action><bo-button kind="outline">Choose files</bo-button></template>
</bo-empty>`;
const actionsExample = `<bo-empty media-variant="icon" title="No invoices" description="Create an invoice or import one from a file.">
  <template #media><bo-icon icon="file_text" aria-hidden="true" /></template>
  <template #action>
    <bo-button>Create invoice</bo-button>
    <bo-button kind="outline">Import</bo-button>
  </template>
</bo-empty>`;
const customExample = `<bo-empty>
  <template #default>
    <p class="font-medium">Nothing matches this filter.</p>
    <p class="text-sm text-bo-muted-foreground">Try a broader search.</p>
  </template>
  <template #action><bo-button kind="outline">Clear filters</bo-button></template>
</bo-empty>`;
</script>

# Empty

A `bo-empty` komponenst olyan gyűjteményhez, kereséshez vagy nézethez használd, amelyben jelenleg nincs tartalom.

## Alapvető használat {#basic-usage}

Állítsd be a `title` és a `description` propot, a `media` slotba tegyél egy ikont, az `action` slotba pedig egy gombot.

<ExampleFrame :code="basicExample">
  <bo-empty title="No projects yet" description="Create a project to get started.">
    <template #media><bo-icon icon="folder" size="lg" aria-hidden="true" /></template>
    <template #action><bo-button>Create project</bo-button></template>
  </bo-empty>
</ExampleFrame>

## Ikoncsempe {#icon-tile}

Állítsd a `mediaVariant` propot `icon` értékre, hogy az ikon egy kis, halvány csempén jelenjen meg.

<ExampleFrame :code="iconExample">
  <bo-empty
    media-variant="icon"
    title="No projects yet"
    description="Create a project to get started."
  >
    <template #media><bo-icon icon="folder" aria-hidden="true" /></template>
  </bo-empty>
</ExampleFrame>

## Szaggatott szegély {#dashed-border}

Az üres állapot szaggatott szegélystílussal rendelkezik, de szegélyvastagság nélkül. A szegély megjelenítéséhez add hozzá a `border` osztályt, például egy fájlfeltöltési terület köré.

<ExampleFrame :code="borderExample">
  <bo-empty class="border" title="Drop files here" description="Upload PDF or image files up to 10 MB.">
    <template #media><bo-icon icon="upload" size="lg" aria-hidden="true" /></template>
    <template #action><bo-button kind="outline">Choose files</bo-button></template>
  </bo-empty>
</ExampleFrame>

## Több művelet {#several-actions}

Az `action` slot egy sorba rendezi a tartalmát, 8 px-es térközzel. Az elsődleges művelet kerüljön az első helyre.

<ExampleFrame :code="actionsExample">
  <bo-empty media-variant="icon" title="No invoices" description="Create an invoice or import one from a file.">
    <template #media><bo-icon icon="file_text" aria-hidden="true" /></template>
    <template #action>
      <bo-button>Create invoice</bo-button>
      <bo-button kind="outline">Import</bo-button>
    </template>
  </bo-empty>
</ExampleFrame>

## Egyéni tartalom {#custom-content}

Az alapértelmezett slot lecseréli a generált címet és leírást.

<ExampleFrame :code="customExample">
  <bo-empty>
    <template #default>
      <p class="font-medium">Nothing matches this filter.</p>
      <p class="text-sm text-bo-muted-foreground">Try a broader search.</p>
    </template>
    <template #action><bo-button kind="outline">Clear filters</bo-button></template>
  </bo-empty>
</ExampleFrame>

## Akadálymentesség {#accessibility}

- A cím szövegként jelenik meg, nem címsorként. Ha az oldal szerkezetében címsorra van szükség, használd az alapértelmezett slotot.
- Ha az üres állapot egy keresés után a találatok helyén jelenik meg, állítsd be a `role="status"` értéket, hogy a kisegítő technológiák bejelentsék.
- A `media` slotban lévő dekoratív ikont rejtsd el az `aria-hidden="true"` attribútummal.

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
